# 类反汇编规范：`FNEActivation`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：14

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `FNEActivation::GetHostID(bool&)` | 143 | Complex |
| `FNEActivation::FNEActivation(char const*, bool, bool)` | 300 | Complex |
| `FNEActivation::FNEActivation(char const*, bool, bool)` | 2 | Trivial/Inline |
| `FNEActivation::~FNEActivation()` | 26 | Medium |
| `FNEActivation::~FNEActivation()` | 1 | Trivial/Inline |
| `FNEActivation::~FNEActivation()` | 5 | Medium |
| `FNEActivation::HasBufferFiles()` | 73 | Complex |
| `FNEActivation::setFNEHostName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 63 | Complex |
| `FNEActivation::RemoveIllegalCharacters(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 50 | Complex |
| `FNEActivation::GetActivatedLicensesOrFeatures(bool, std::__1::vector<FNELicense, std::__1::allocator<FNELicense>>*, char const*, bool)` | 158 | Complex |
| `FNEActivation::GetAvailableFeatures()` | 387 | Complex |
| `FNEActivation::GetActivatedLicenses(std::__1::vector<FNELicense, std::__1::allocator<FNELicense>>*)` | 449 | Complex |
| `FNEActivation::PerformActivation(int&, bool, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int, char const*, int*)` | 312 | Complex |
| `FNEActivation::GetNumberOfAllAvailableFeatures()` | 41 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `FNEActivation::GetActivatedLicenses(std::__1::vector<FNELicense, std::__1::allocator<FNELicense>>*)`

- **符号原名**：`__ZN13FNEActivation20GetActivatedLicensesEPNSt3__16vectorI10FNELicenseNS0_9allocatorIS2_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：449 行

```asm
000000000017a248	stp	x28, x27, [sp, #-0x60]!
000000000017a24c	stp	x26, x25, [sp, #0x10]
000000000017a250	stp	x24, x23, [sp, #0x20]
000000000017a254	stp	x22, x21, [sp, #0x30]
000000000017a258	stp	x20, x19, [sp, #0x40]
000000000017a25c	stp	x29, x30, [sp, #0x50]
000000000017a260	add	x29, sp, #0x50
000000000017a264	sub	sp, sp, #0x450
000000000017a268	str	x1, [sp, #0x58]
000000000017a26c	mov	x21, x0
000000000017a270	mov	x22, #0x0
000000000017a274	adrp	x9, 1280 ; 0x67a000
000000000017a278	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000017a27c	ldr	x9, [x9]
000000000017a280	stur	x9, [x29, #-0x60]
000000000017a284	mov	x9, x8
000000000017a288	str	xzr, [x9, #0x10]!
000000000017a28c	str	x9, [sp, #0x40]
000000000017a290	add	x9, sp, #0x98
000000000017a294	add	x10, x9, #0x18
000000000017a298	stp	x10, x8, [sp, #0x48]
000000000017a29c	adrp	x19, 1361 ; 0x6cb000
000000000017a2a0	add	x19, x19, #0x288
000000000017a2a4	stp	xzr, xzr, [x8]
000000000017a2a8	add	x8, x9, #0x38
000000000017a2ac	str	x8, [sp, #0x38]
000000000017a2b0	adrp	x24, 1178 ; 0x614000
000000000017a2b4	add	x24, x24, #0xcff ; literal pool for: ""
000000000017a2b8	adrp	x25, 1426 ; 0x70c000
000000000017a2bc	add	x25, x25, #0xa28
000000000017a2c0	adrp	x28, 1185 ; 0x61b000
000000000017a2c4	add	x28, x28, #0xa19 ; literal pool for: "parms: acquiring license"
000000000017a2c8	ldr	x1, [x19, x22, lsl #3]
000000000017a2cc	add	x0, sp, #0x140
000000000017a2d0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000017a2d4	add	x0, sp, #0x340
000000000017a2d8	mov	x1, x24
000000000017a2dc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000017a2e0	add	x0, sp, #0x98
000000000017a2e4	add	x1, sp, #0x140
000000000017a2e8	add	x2, sp, #0x340
000000000017a2ec	bl	__ZN10FNELicenseC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
000000000017a2f0	ldrsb	w8, [sp, #0x357]
000000000017a2f4	tbz	w8, #0x1f, 0x17a300
000000000017a2f8	ldr	x0, [sp, #0x340]
000000000017a2fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000017a300	ldrsb	w8, [sp, #0x157]
000000000017a304	tbz	w8, #0x1f, 0x17a310
000000000017a308	ldr	x0, [sp, #0x140]
000000000017a30c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000017a310	ldr	x23, [x19, x22, lsl #3]
000000000017a314	ldp	x27, x26, [x21, #0x10]
000000000017a318	ldrsb	w8, [x25, #0x17]
000000000017a31c	ldr	x9, [x25]
000000000017a320	str	xzr, [sp, #0x108]
000000000017a324	movi.2d	v0, #0000000000000000
000000000017a328	stp	q0, q0, [sp, #0x320]
000000000017a32c	stp	q0, q0, [sp, #0x300]
000000000017a330	stp	q0, q0, [sp, #0x2e0]
000000000017a334	stp	q0, q0, [sp, #0x2c0]
000000000017a338	stp	q0, q0, [sp, #0x2a0]
000000000017a33c	stp	q0, q0, [sp, #0x280]
000000000017a340	stp	q0, q0, [sp, #0x260]
000000000017a344	stp	q0, q0, [sp, #0x240]
000000000017a348	stp	q0, q0, [sp, #0x220]
000000000017a34c	stp	q0, q0, [sp, #0x200]
000000000017a350	stp	q0, q0, [sp, #0x1e0]
000000000017a354	stp	q0, q0, [sp, #0x1c0]
000000000017a358	stp	q0, q0, [sp, #0x1a0]
000000000017a35c	stp	q0, q0, [sp, #0x180]
000000000017a360	stp	q0, q0, [sp, #0x160]
000000000017a364	stp	q0, q0, [sp, #0x140]
000000000017a368	cbz	x27, 0x17a448
000000000017a36c	cbz	x23, 0x17a448
000000000017a370	cbz	x26, 0x17a448
000000000017a374	cmp	w8, #0x0
000000000017a378	csel	x3, x9, x25, lt
000000000017a37c	add	x1, sp, #0x108
000000000017a380	mov	x0, x27
000000000017a384	mov	x2, x23
000000000017a388	mov	w4, #0x1
000000000017a38c	mov	x5, x26
000000000017a390	bl	_FlcAcquireLicenses
000000000017a394	cbz	w0, 0x17a494
000000000017a398	ldr	x20, [sp, #0x108]
000000000017a39c	stp	xzr, xzr, [sp, #0x130]
000000000017a3a0	str	wzr, [sp, #0x12c]
000000000017a3a4	str	xzr, [sp, #0x120]
000000000017a3a8	str	wzr, [sp, #0x11c]
000000000017a3ac	cbz	x20, 0x17a45c
000000000017a3b0	add	x1, sp, #0x138
000000000017a3b4	mov	x0, x20
000000000017a3b8	mov	x2, x26
000000000017a3bc	bl	_FlcLicenseGetName
000000000017a3c0	cbz	w0, 0x17a45c
000000000017a3c4	add	x1, sp, #0x130
000000000017a3c8	mov	x0, x20
000000000017a3cc	mov	x2, x26
000000000017a3d0	bl	_FlcLicenseGetVersion
000000000017a3d4	cbz	w0, 0x17a45c
000000000017a3d8	add	x1, sp, #0x120
000000000017a3dc	mov	x0, x20
000000000017a3e0	mov	x2, x26
000000000017a3e4	bl	_FlcLicenseGetExpiration
000000000017a3e8	cbz	w0, 0x17a45c
000000000017a3ec	add	x1, sp, #0x12c
000000000017a3f0	mov	x0, x20
000000000017a3f4	mov	x2, x26
000000000017a3f8	bl	_FlcLicenseGetCount
000000000017a3fc	cbz	w0, 0x17a45c
000000000017a400	str	xzr, [sp, #0x110]
000000000017a404	add	x1, sp, #0x110
000000000017a408	mov	x0, x20
000000000017a40c	mov	x2, x26
000000000017a410	bl	_FlcLicenseGetVendorString
000000000017a414	cbz	w0, 0x17a4c4
000000000017a418	ldr	x1, [sp, #0x110]
000000000017a41c	cbz	x1, 0x17a4dc
000000000017a420	add	x0, sp, #0x60
000000000017a424	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000017a428	add	x1, sp, #0x60
000000000017a42c	ldr	x0, [sp, #0x48]
000000000017a430	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000017a434	ldrsb	w8, [sp, #0x77]
000000000017a438	tbz	w8, #0x1f, 0x17a4e8
000000000017a43c	ldr	x0, [sp, #0x60]
000000000017a440	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000017a444	b	0x17a4e8
000000000017a448	mov	x0, x28
000000000017a44c	mov	x1, #0x0
000000000017a450	mov	w2, #0x3
000000000017a454	bl	__Z18DisplayErrorStringPKcP8flcError22FNEDisplayMessageLevel
000000000017a458	b	0x17a494
000000000017a45c	str	x23, [sp]
000000000017a460	add	x0, sp, #0x140
000000000017a464	mov	w1, #0x200
000000000017a468	adrp	x2, 1185 ; 0x61b000
000000000017a46c	add	x2, x2, #0xa32 ; literal pool for: "getting details for %s license"
000000000017a470	bl	0x576244 ; symbol stub for: _snprintf
000000000017a474	add	x0, sp, #0x140
000000000017a478	mov	x1, #0x0
000000000017a47c	mov	w2, #0x3
000000000017a480	bl	__Z18DisplayErrorStringPKcP8flcError22FNEDisplayMessageLevel
000000000017a484	add	x1, sp, #0x108
000000000017a488	mov	x0, x27
000000000017a48c	mov	x2, #0x0
000000000017a490	bl	_FlcReturnLicenses
000000000017a494	ldrsb	w8, [sp, #0xc7]
000000000017a498	tbz	w8, #0x1f, 0x17a4a4
000000000017a49c	ldr	x0, [sp, #0xb0]
000000000017a4a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000017a4a4	ldrsb	w8, [sp, #0xaf]
000000000017a4a8	tbz	w8, #0x1f, 0x17a4b4
000000000017a4ac	ldr	x0, [sp, #0x98]
000000000017a4b0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000017a4b4	add	x22, x22, #0x1
000000000017a4b8	cmp	x22, #0x3
000000000017a4bc	b.ne	0x17a2c8
000000000017a4c0	b	0x17a85c
000000000017a4c4	adrp	x0, 1185 ; 0x61b000
000000000017a4c8	add	x0, x0, #0xa66 ; literal pool for: "Error acquiring Vendor String"
000000000017a4cc	mov	x1, x26
000000000017a4d0	mov	w2, #0x3
000000000017a4d4	bl	__Z18DisplayErrorStringPKcP8flcError22FNEDisplayMessageLevel
000000000017a4d8	b	0x17a4e8
000000000017a4dc	adrp	x0, 1185 ; 0x61b000
000000000017a4e0	add	x0, x0, #0xa84 ; literal pool for: "No Vendor String found"
000000000017a4e4	bl	__Z17DisplayInfoStringPKc22FNEDisplayMessageLevel
000000000017a4e8	ldr	x0, [sp, #0x120]
000000000017a4ec	add	x1, sp, #0x11c
000000000017a4f0	mov	x2, x26
000000000017a4f4	bl	_FlcDateIsPerpetual
000000000017a4f8	cbz	w0, 0x17a538
000000000017a4fc	ldr	w10, [sp, #0x11c]
000000000017a500	ldp	x9, x8, [sp, #0x130]
000000000017a504	cbz	w10, 0x17a550
000000000017a508	ldr	x10, [sp, #0x110]
000000000017a50c	cmp	x10, #0x0
000000000017a510	csel	x10, x24, x10, eq
000000000017a514	ldr	w11, [sp, #0x12c]
000000000017a518	stp	x11, x10, [sp, #0x10]
000000000017a51c	add	x0, sp, #0x340
000000000017a520	stp	x8, x9, [sp]
000000000017a524	mov	w1, #0x100
000000000017a528	adrp	x2, 1185 ; 0x61b000
000000000017a52c	add	x2, x2, #0xab8 ; literal pool for: "name=%s, version=%s, expiration=permanent, count=%d vendorString=%s"
000000000017a530	bl	0x576244 ; symbol stub for: _snprintf
000000000017a534	b	0x17a5fc
000000000017a538	adrp	x0, 1185 ; 0x61b000
000000000017a53c	add	x0, x0, #0xa9b ; literal pool for: "FlcDateIsPerpetual() failed."
000000000017a540	mov	x1, x26
000000000017a544	mov	w2, #0x3
000000000017a548	bl	__Z18DisplayErrorStringPKcP8flcError22FNEDisplayMessageLevel
000000000017a54c	b	0x17a5fc
000000000017a550	ldr	x10, [sp, #0x120]
000000000017a554	ldp	w12, w11, [x10, #0xc]
000000000017a558	add	w11, w11, #0x1
000000000017a55c	ldr	w10, [x10, #0x14]
000000000017a560	add	w10, w10, #0x76c
000000000017a564	ldr	x13, [sp, #0x110]
000000000017a568	cmp	x13, #0x0
000000000017a56c	csel	x13, x24, x13, eq
000000000017a570	ldr	w14, [sp, #0x12c]
000000000017a574	stp	x14, x13, [sp, #0x28]
000000000017a578	stp	x12, x10, [sp, #0x18]
000000000017a57c	stp	x9, x11, [sp, #0x8]
000000000017a580	add	x0, sp, #0x340
000000000017a584	str	x8, [sp]
000000000017a588	mov	w1, #0x100
000000000017a58c	adrp	x2, 1185 ; 0x61b000
000000000017a590	add	x2, x2, #0xafc ; literal pool for: "name=%s, version=%s, expiration=%02d/%02d/%04d, count=%d vendorString=%s"
000000000017a594	bl	0x576244 ; symbol stub for: _snprintf
000000000017a598	ldr	x0, [sp, #0x120]
000000000017a59c	mov	w8, #0x1
000000000017a5a0	strb	w8, [sp, #0xc9]
000000000017a5a4	ldp	q1, q0, [x0, #0x10]
000000000017a5a8	ldr	x8, [x0, #0x30]
000000000017a5ac	ldr	q2, [x0]
000000000017a5b0	ldr	x9, [sp, #0x38]
000000000017a5b4	str	x8, [x9, #0x30]
000000000017a5b8	stp	q1, q0, [x9, #0x10]
000000000017a5bc	str	q2, [x9]
000000000017a5c0	str	wzr, [sp, #0x60]
000000000017a5c4	add	x1, sp, #0x60
000000000017a5c8	mov	x2, x26
000000000017a5cc	bl	_FlcDateIsExpired
000000000017a5d0	cbz	w0, 0x17a5e8
000000000017a5d4	ldr	w8, [sp, #0x60]
000000000017a5d8	cmp	w8, #0x0
000000000017a5dc	cset	w8, ne
000000000017a5e0	strb	w8, [sp, #0xc8]
000000000017a5e4	b	0x17a5fc
000000000017a5e8	adrp	x0, 1185 ; 0x61b000
000000000017a5ec	add	x0, x0, #0xb45 ; literal pool for: "FlcDateIsExpired() failed."
000000000017a5f0	mov	x1, x26
000000000017a5f4	mov	w2, #0x3
000000000017a5f8	bl	__Z18DisplayErrorStringPKcP8flcError22FNEDisplayMessageLevel
000000000017a5fc	add	x0, sp, #0x340
000000000017a600	mov	w1, #0x2
000000000017a604	bl	__Z17DisplayInfoStringPKc22FNEDisplayMessageLevel
000000000017a608	add	x1, sp, #0x108
000000000017a60c	mov	x0, x27
000000000017a610	mov	x2, x26
000000000017a614	bl	_FlcReturnLicenses
000000000017a618	cbz	w0, 0x17a748
000000000017a61c	ldr	x8, [sp, #0x58]
000000000017a620	cbz	x8, 0x17a790
000000000017a624	ldr	x8, [sp, #0x58]
000000000017a628	ldp	x26, x27, [x8]
000000000017a62c	cmp	x26, x27
; ... (truncated 199 instructions)
```

### `FNEActivation::GetAvailableFeatures()`

- **符号原名**：`__ZN13FNEActivation20GetAvailableFeaturesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：387 行

```asm
0000000000179c3c	stp	x28, x27, [sp, #-0x60]!
0000000000179c40	stp	x26, x25, [sp, #0x10]
0000000000179c44	stp	x24, x23, [sp, #0x20]
0000000000179c48	stp	x22, x21, [sp, #0x30]
0000000000179c4c	stp	x20, x19, [sp, #0x40]
0000000000179c50	stp	x29, x30, [sp, #0x50]
0000000000179c54	add	x29, sp, #0x50
0000000000179c58	sub	sp, sp, #0x240
0000000000179c5c	mov	x20, x0
0000000000179c60	mov	x19, x8
0000000000179c64	adrp	x8, 1281 ; 0x67a000
0000000000179c68	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000179c6c	ldr	x8, [x8]
0000000000179c70	stur	x8, [x29, #-0x60]
0000000000179c74	stp	xzr, xzr, [x19]
0000000000179c78	str	xzr, [x19, #0x10]
0000000000179c7c	str	xzr, [sp, #0x48]
0000000000179c80	ldr	x0, [x0, #0x10]
0000000000179c84	ldr	x2, [x20, #0x18]
0000000000179c88	add	x1, sp, #0x48
0000000000179c8c	bl	_FlcGetFeatureCollection
0000000000179c90	cbz	w0, 0x179ff8
0000000000179c94	ldr	x22, [sp, #0x48]
0000000000179c98	ldr	x21, [x20, #0x18]
0000000000179c9c	str	wzr, [sp, #0xe4]
0000000000179ca0	add	x1, sp, #0xe4
0000000000179ca4	mov	x0, x22
0000000000179ca8	mov	x2, x21
0000000000179cac	bl	_FlcFeatureCollectionSize
0000000000179cb0	cbz	w0, 0x17a004
0000000000179cb4	stp	xzr, xzr, [sp, #0xc8]
0000000000179cb8	str	xzr, [sp, #0xd8]
0000000000179cbc	ldr	w8, [sp, #0xe4]
0000000000179cc0	cbz	w8, 0x17a01c
0000000000179cc4	mov	w23, #0x0
0000000000179cc8	add	x8, sp, #0x50
0000000000179ccc	add	x9, x8, #0x18
0000000000179cd0	str	x9, [sp, #0x40]
0000000000179cd4	add	x26, x8, #0x38
0000000000179cd8	add	x8, sp, #0xc8
0000000000179cdc	adrp	x25, 1179 ; 0x614000
0000000000179ce0	add	x25, x25, #0xcff ; literal pool for: ""
0000000000179ce4	add	x28, x8, #0x10
0000000000179ce8	adrp	x24, 1427 ; 0x70c000
0000000000179cec	add	x24, x24, #0xa28
0000000000179cf0	str	xzr, [sp, #0xc0]
0000000000179cf4	add	x1, sp, #0xc0
0000000000179cf8	mov	x0, x22
0000000000179cfc	mov	x2, x23
0000000000179d00	mov	x3, x21
0000000000179d04	bl	_FlcFeatureCollectionGet
0000000000179d08	cbz	w0, 0x17a114
0000000000179d0c	add	x0, sp, #0x130
0000000000179d10	mov	x1, x25
0000000000179d14	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000179d18	add	x0, sp, #0xf0
0000000000179d1c	mov	x1, x25
0000000000179d20	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000179d24	add	x0, sp, #0x50
0000000000179d28	add	x1, sp, #0x130
0000000000179d2c	add	x2, sp, #0xf0
0000000000179d30	bl	__ZN10FNELicenseC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
0000000000179d34	ldrsb	w8, [sp, #0x107]
0000000000179d38	tbz	w8, #0x1f, 0x179d44
0000000000179d3c	ldr	x0, [sp, #0xf0]
0000000000179d40	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000179d44	ldrsb	w8, [sp, #0x147]
0000000000179d48	tbz	w8, #0x1f, 0x179d54
0000000000179d4c	ldr	x0, [sp, #0x130]
0000000000179d50	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000179d54	ldr	x27, [sp, #0xc0]
0000000000179d58	stp	xzr, xzr, [sp, #0x120]
0000000000179d5c	str	wzr, [sp, #0x11c]
0000000000179d60	str	xzr, [sp, #0x110]
0000000000179d64	str	wzr, [sp, #0x10c]
0000000000179d68	cbz	x27, 0x179fc0
0000000000179d6c	add	x1, sp, #0x128
0000000000179d70	mov	x0, x27
0000000000179d74	mov	x2, x21
0000000000179d78	bl	_FlcFeatureGetName
0000000000179d7c	cbz	w0, 0x179fc0
0000000000179d80	add	x1, sp, #0x120
0000000000179d84	mov	x0, x27
0000000000179d88	mov	x2, x21
0000000000179d8c	bl	_FlcFeatureGetVersion
0000000000179d90	cbz	w0, 0x179fc0
0000000000179d94	add	x1, sp, #0x110
0000000000179d98	mov	x0, x27
0000000000179d9c	mov	x2, x21
0000000000179da0	bl	_FlcFeatureGetExpiration
0000000000179da4	cbz	w0, 0x179fc0
0000000000179da8	add	x1, sp, #0x11c
0000000000179dac	mov	x0, x27
0000000000179db0	mov	x2, x21
0000000000179db4	bl	_FlcFeatureGetCount
0000000000179db8	cbz	w0, 0x179fc0
0000000000179dbc	ldr	x0, [sp, #0x120]
0000000000179dc0	cbz	x0, 0x179ddc
0000000000179dc4	ldrsb	w8, [x24, #0x17]
0000000000179dc8	ldr	x9, [x24]
0000000000179dcc	cmp	w8, #0x0
0000000000179dd0	csel	x1, x9, x24, lt
0000000000179dd4	bl	0x5762a4 ; symbol stub for: _strcmp
0000000000179dd8	tbnz	w0, #0x1f, 0x179fc0
0000000000179ddc	ldr	x1, [sp, #0x128]
0000000000179de0	add	x0, sp, #0xf0
0000000000179de4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000179de8	add	x0, sp, #0x50
0000000000179dec	add	x1, sp, #0xf0
0000000000179df0	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000179df4	ldrsb	w8, [sp, #0x107]
0000000000179df8	tbz	w8, #0x1f, 0x179e04
0000000000179dfc	ldr	x0, [sp, #0xf0]
0000000000179e00	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000179e04	str	xzr, [sp, #0xe8]
0000000000179e08	add	x1, sp, #0xe8
0000000000179e0c	mov	x0, x27
0000000000179e10	mov	x2, x21
0000000000179e14	bl	_FlcFeatureGetVendorString
0000000000179e18	cbz	w0, 0x179e4c
0000000000179e1c	ldr	x1, [sp, #0xe8]
0000000000179e20	cbz	x1, 0x179e64
0000000000179e24	add	x0, sp, #0xf0
0000000000179e28	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000179e2c	add	x1, sp, #0xf0
0000000000179e30	ldr	x0, [sp, #0x40]
0000000000179e34	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000179e38	ldrsb	w8, [sp, #0x107]
0000000000179e3c	tbz	w8, #0x1f, 0x179e70
0000000000179e40	ldr	x0, [sp, #0xf0]
0000000000179e44	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000179e48	b	0x179e70
0000000000179e4c	adrp	x0, 1186 ; 0x61b000
0000000000179e50	add	x0, x0, #0xa66 ; literal pool for: "Error acquiring Vendor String"
0000000000179e54	mov	x1, x21
0000000000179e58	mov	w2, #0x3
0000000000179e5c	bl	__Z18DisplayErrorStringPKcP8flcError22FNEDisplayMessageLevel
0000000000179e60	b	0x179e70
0000000000179e64	adrp	x0, 1186 ; 0x61b000
0000000000179e68	add	x0, x0, #0xa84 ; literal pool for: "No Vendor String found"
0000000000179e6c	bl	__Z17DisplayInfoStringPKc22FNEDisplayMessageLevel
0000000000179e70	ldr	x0, [sp, #0x110]
0000000000179e74	add	x1, sp, #0x10c
0000000000179e78	mov	x2, x21
0000000000179e7c	bl	_FlcDateIsPerpetual
0000000000179e80	cbz	w0, 0x179ec0
0000000000179e84	ldr	w10, [sp, #0x10c]
0000000000179e88	ldp	x9, x8, [sp, #0x120]
0000000000179e8c	cbz	w10, 0x179ed8
0000000000179e90	ldr	x10, [sp, #0xe8]
0000000000179e94	cmp	x10, #0x0
0000000000179e98	csel	x10, x25, x10, eq
0000000000179e9c	ldr	w11, [sp, #0x11c]
0000000000179ea0	stp	x11, x10, [sp, #0x10]
0000000000179ea4	add	x0, sp, #0x130
0000000000179ea8	stp	x8, x9, [sp]
0000000000179eac	mov	w1, #0x100
0000000000179eb0	adrp	x2, 1186 ; 0x61b000
0000000000179eb4	add	x2, x2, #0xab8 ; literal pool for: "name=%s, version=%s, expiration=permanent, count=%d vendorString=%s"
0000000000179eb8	bl	0x576244 ; symbol stub for: _snprintf
0000000000179ebc	b	0x179f80
0000000000179ec0	adrp	x0, 1186 ; 0x61b000
0000000000179ec4	add	x0, x0, #0xa9b ; literal pool for: "FlcDateIsPerpetual() failed."
0000000000179ec8	mov	x1, x21
0000000000179ecc	mov	w2, #0x3
0000000000179ed0	bl	__Z18DisplayErrorStringPKcP8flcError22FNEDisplayMessageLevel
0000000000179ed4	b	0x179f80
0000000000179ed8	ldr	x10, [sp, #0x110]
0000000000179edc	ldp	w12, w11, [x10, #0xc]
0000000000179ee0	add	w11, w11, #0x1
0000000000179ee4	ldr	w10, [x10, #0x14]
0000000000179ee8	add	w10, w10, #0x76c
0000000000179eec	ldr	x13, [sp, #0xe8]
0000000000179ef0	cmp	x13, #0x0
0000000000179ef4	csel	x13, x25, x13, eq
0000000000179ef8	ldr	w14, [sp, #0x11c]
0000000000179efc	stp	x14, x13, [sp, #0x28]
0000000000179f00	stp	x12, x10, [sp, #0x18]
0000000000179f04	stp	x9, x11, [sp, #0x8]
0000000000179f08	add	x0, sp, #0x130
0000000000179f0c	str	x8, [sp]
0000000000179f10	mov	w1, #0x100
0000000000179f14	adrp	x2, 1186 ; 0x61b000
0000000000179f18	add	x2, x2, #0xafc ; literal pool for: "name=%s, version=%s, expiration=%02d/%02d/%04d, count=%d vendorString=%s"
0000000000179f1c	bl	0x576244 ; symbol stub for: _snprintf
0000000000179f20	ldr	x0, [sp, #0x110]
0000000000179f24	mov	w8, #0x1
0000000000179f28	strb	w8, [sp, #0x81]
0000000000179f2c	ldp	q1, q0, [x0, #0x10]
0000000000179f30	ldr	x8, [x0, #0x30]
0000000000179f34	ldr	q2, [x0]
0000000000179f38	str	x8, [x26, #0x30]
0000000000179f3c	stp	q1, q0, [x26, #0x10]
0000000000179f40	str	q2, [x26]
0000000000179f44	str	wzr, [sp, #0xf0]
0000000000179f48	add	x1, sp, #0xf0
0000000000179f4c	mov	x2, x21
0000000000179f50	bl	_FlcDateIsExpired
0000000000179f54	cbz	w0, 0x179f6c
0000000000179f58	ldr	w8, [sp, #0xf0]
0000000000179f5c	cmp	w8, #0x0
0000000000179f60	cset	w8, ne
0000000000179f64	strb	w8, [sp, #0x80]
0000000000179f68	b	0x179f80
0000000000179f6c	adrp	x0, 1186 ; 0x61b000
0000000000179f70	add	x0, x0, #0xb45 ; literal pool for: "FlcDateIsExpired() failed."
0000000000179f74	mov	x1, x21
0000000000179f78	mov	w2, #0x3
0000000000179f7c	bl	__Z18DisplayErrorStringPKcP8flcError22FNEDisplayMessageLevel
0000000000179f80	add	x0, sp, #0x130
0000000000179f84	mov	w1, #0x2
0000000000179f88	bl	__Z17DisplayInfoStringPKc22FNEDisplayMessageLevel
0000000000179f8c	ldp	x27, x8, [sp, #0xd0]
0000000000179f90	cmp	x27, x8
0000000000179f94	b.eq	0x179fb4
0000000000179f98	add	x2, sp, #0x50
0000000000179f9c	mov	x0, x28
0000000000179fa0	mov	x1, x27
0000000000179fa4	bl	__ZNSt3__19allocatorI10FNELicenseE9constructB8ue170006IS1_JRKS1_EEEvPT_DpOT0_
0000000000179fa8	add	x8, x27, #0x70
0000000000179fac	str	x8, [sp, #0xd0]
0000000000179fb0	b	0x179fc0
0000000000179fb4	add	x0, sp, #0xc8
0000000000179fb8	add	x1, sp, #0x50
0000000000179fbc	bl	__ZNSt3__16vectorI10FNELicenseNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
0000000000179fc0	ldrsb	w8, [sp, #0x7f]
0000000000179fc4	tbz	w8, #0x1f, 0x179fd0
0000000000179fc8	ldr	x0, [sp, #0x68]
0000000000179fcc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000179fd0	ldrsb	w8, [sp, #0x67]
0000000000179fd4	tbz	w8, #0x1f, 0x179fe0
0000000000179fd8	ldr	x0, [sp, #0x50]
0000000000179fdc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000179fe0	add	w23, w23, #0x1
0000000000179fe4	ldr	w8, [sp, #0xe4]
0000000000179fe8	cmp	w23, w8
0000000000179fec	b.lo	0x179cf0
0000000000179ff0	ldr	x8, [sp, #0xd0]
0000000000179ff4	b	0x17a020
0000000000179ff8	adrp	x0, 1186 ; 0x61b000
0000000000179ffc	add	x0, x0, #0x3d3 ; literal pool for: "getting feature collection"
000000000017a000	b	0x17a140
000000000017a004	adrp	x0, 1185 ; 0x61b000
000000000017a008	add	x0, x0, #0x426 ; literal pool for: "getting feature collection size"
000000000017a00c	mov	x1, x21
000000000017a010	mov	w2, #0x3
000000000017a014	bl	__Z18DisplayErrorStringPKcP8flcError22FNEDisplayMessageLevel
000000000017a018	b	0x17a138
000000000017a01c	mov	x8, #0x0
000000000017a020	mov	x24, #0x0
; ... (truncated 137 instructions)
```

### `FNEActivation::PerformActivation(int&, bool, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int, char const*, int*)`

- **符号原名**：`__ZN13FNEActivation17PerformActivationERibRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEiPKcPi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：312 行

```asm
000000000017a94c	stp	x28, x27, [sp, #-0x60]!
000000000017a950	stp	x26, x25, [sp, #0x10]
000000000017a954	stp	x24, x23, [sp, #0x20]
000000000017a958	stp	x22, x21, [sp, #0x30]
000000000017a95c	stp	x20, x19, [sp, #0x40]
000000000017a960	stp	x29, x30, [sp, #0x50]
000000000017a964	add	x29, sp, #0x50
000000000017a968	sub	sp, sp, #0x2b0
000000000017a96c	mov	x21, x5
000000000017a970	mov	x25, x4
000000000017a974	mov	x23, x3
000000000017a978	mov	x24, x2
000000000017a97c	mov	x26, x1
000000000017a980	mov	x20, x0
000000000017a984	mov	x19, x8
000000000017a988	adrp	x8, 1280 ; 0x67a000
000000000017a98c	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000017a990	ldr	x8, [x8]
000000000017a994	stur	x8, [x29, #-0x60]
000000000017a998	stp	xzr, xzr, [x19]
000000000017a99c	str	xzr, [x19, #0x10]
000000000017a9a0	cmp	x4, #0x0
000000000017a9a4	cset	w27, ne
000000000017a9a8	cset	w22, eq
000000000017a9ac	bl	__Z18FNEMessageLogClearv
000000000017a9b0	cbz	x21, 0x17a9b8
000000000017a9b4	str	wzr, [x21]
000000000017a9b8	add	x0, sp, #0x50
000000000017a9bc	mov	x1, #0x0
000000000017a9c0	mov	w2, #0x0
000000000017a9c4	mov	w3, #0x0
000000000017a9c8	bl	__ZN13FNEActivationC2EPKcbb
000000000017a9cc	ldrb	w8, [sp, #0x58]
000000000017a9d0	cbz	w8, 0x17ab1c
000000000017a9d4	eor	w8, w26, #0x1
000000000017a9d8	and	w22, w22, w26
000000000017a9dc	and	w28, w27, w8
000000000017a9e0	orr	w8, w22, w28
000000000017a9e4	str	w8, [sp, #0x14]
000000000017a9e8	str	xzr, [sp, #0x48]
000000000017a9ec	cbz	w26, 0x17aacc
000000000017a9f0	add	x8, sp, #0x50
000000000017a9f4	add	x2, x8, #0x28
000000000017a9f8	add	x3, x8, #0x30
000000000017a9fc	ldp	x0, x4, [sp, #0x60]
000000000017aa00	mov	x1, x22
000000000017aa04	mov	x5, x24
000000000017aa08	mov	x6, x23
000000000017aa0c	bl	__ZL26sGenerateCapabilityRequestP12flcLicensingiPPhPjP8flcErrorRKNSt3__112basic_stringIcNS6_11char_traitsIcEENS6_9allocatorIcEEEEi
000000000017aa10	cbz	w0, 0x17ad34
000000000017aa14	adrp	x0, 1185 ; 0x61b000
000000000017aa18	add	x0, x0, #0x1cd ; literal pool for: "generated capability request"
000000000017aa1c	mov	w1, #0x0
000000000017aa20	bl	__Z17DisplayInfoStringPKc22FNEDisplayMessageLevel
000000000017aa24	and	w8, w27, w26
000000000017aa28	cbz	w8, 0x17aa64
000000000017aa2c	ldr	x1, [sp, #0x78]
000000000017aa30	ldr	w2, [sp, #0x80]
000000000017aa34	mov	x0, x25
000000000017aa38	bl	__Z13WriteFileDataPKcPKhj
000000000017aa3c	cbz	w0, 0x17ad54
000000000017aa40	str	x25, [sp]
000000000017aa44	adrp	x2, 1185 ; 0x61b000
000000000017aa48	add	x2, x2, #0x1ea ; literal pool for: "wrote capability request to %s"
000000000017aa4c	add	x0, sp, #0xa0
000000000017aa50	mov	w1, #0x200
000000000017aa54	bl	0x576244 ; symbol stub for: _snprintf
000000000017aa58	add	x0, sp, #0xa0
000000000017aa5c	mov	w1, #0x1
000000000017aa60	bl	__Z17DisplayInfoStringPKc22FNEDisplayMessageLevel
000000000017aa64	cbz	w22, 0x17aacc
000000000017aa68	ldr	w1, [sp, #0x80]
000000000017aa6c	add	x8, sp, #0x50
000000000017aa70	add	x2, x8, #0x38
000000000017aa74	add	x3, x8, #0x40
000000000017aa78	ldr	x0, [sp, #0x78]
000000000017aa7c	ldr	x4, [sp, #0x68]
000000000017aa80	bl	__ZL12TalkToServerRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPKhjPPhPjP8flcError
000000000017aa84	cbz	w0, 0x17ad64
000000000017aa88	adrp	x8, 1426 ; 0x70c000
000000000017aa8c	add	x8, x8, #0x9d8
000000000017aa90	ldrsb	w9, [x8, #0x17]
000000000017aa94	ldr	x10, [x8]
000000000017aa98	cmp	w9, #0x0
000000000017aa9c	csel	x8, x10, x8, lt
000000000017aaa0	str	x8, [sp]
000000000017aaa4	adrp	x2, 1185 ; 0x61b000
000000000017aaa8	add	x2, x2, #0x21b ; literal pool for: "talked to %s - sent request and received response"
000000000017aaac	add	x0, sp, #0xa0
000000000017aab0	mov	w1, #0x200
000000000017aab4	bl	0x576244 ; symbol stub for: _snprintf
000000000017aab8	add	x0, sp, #0xa0
000000000017aabc	mov	w1, #0x1
000000000017aac0	bl	__Z17DisplayInfoStringPKc22FNEDisplayMessageLevel
000000000017aac4	cbnz	w28, 0x17aad0
000000000017aac8	b	0x17ab2c
000000000017aacc	tbz	w28, #0x0, 0x17ab24
000000000017aad0	add	x8, sp, #0x50
000000000017aad4	add	x1, x8, #0x38
000000000017aad8	add	x2, x8, #0x40
000000000017aadc	mov	x0, x25
000000000017aae0	bl	__Z12ReadFileDataPKcPPhPj
000000000017aae4	cbz	w0, 0x17ad44
000000000017aae8	mov	w26, #0x1
000000000017aaec	strb	w26, [sp, #0x84]
000000000017aaf0	str	x25, [sp]
000000000017aaf4	adrp	x2, 1185 ; 0x61b000
000000000017aaf8	add	x2, x2, #0x24d ; literal pool for: "read capability response from %s"
000000000017aafc	add	x0, sp, #0xa0
000000000017ab00	mov	w1, #0x200
000000000017ab04	bl	0x576244 ; symbol stub for: _snprintf
000000000017ab08	add	x0, sp, #0xa0
000000000017ab0c	mov	w1, #0x0
000000000017ab10	bl	__Z17DisplayInfoStringPKc22FNEDisplayMessageLevel
000000000017ab14	str	w26, [sp, #0x48]
000000000017ab18	b	0x17ab2c
000000000017ab1c	mov	w8, #-0x2
000000000017ab20	b	0x17ad98
000000000017ab24	ldr	w8, [sp, #0x14]
000000000017ab28	cbz	w8, 0x17ac58
000000000017ab2c	str	wzr, [sp, #0x30]
000000000017ab30	ldr	x1, [sp, #0x88]
000000000017ab34	ldr	w2, [sp, #0x90]
000000000017ab38	ldp	x0, x5, [sp, #0x60]
000000000017ab3c	add	x4, sp, #0x48
000000000017ab40	add	x6, sp, #0x30
000000000017ab44	mov	x3, x22
000000000017ab48	bl	__ZL26sProcessCapabilityResponseP12flcLicensingPhjiPiP8flcErrorS2_
000000000017ab4c	cbz	w0, 0x17ad3c
000000000017ab50	ldr	w8, [sp, #0x48]
000000000017ab54	cmp	w8, #0x0
000000000017ab58	cset	w8, ne
000000000017ab5c	and	w8, w22, w8
000000000017ab60	cmp	w8, #0x1
000000000017ab64	b.ne	0x17ac58
000000000017ab68	ldr	w8, [sp, #0x30]
000000000017ab6c	cbz	w8, 0x17ac58
000000000017ab70	ldr	x0, [sp, #0x78]
000000000017ab74	bl	_FlcMemoryFree
000000000017ab78	str	xzr, [sp, #0x78]
000000000017ab7c	str	wzr, [sp, #0x80]
000000000017ab80	ldr	x0, [sp, #0x88]
000000000017ab84	bl	_FlcMemoryFree
000000000017ab88	add	x8, sp, #0x50
000000000017ab8c	add	x2, x8, #0x28
000000000017ab90	add	x3, x8, #0x30
000000000017ab94	str	xzr, [sp, #0x88]
000000000017ab98	str	wzr, [sp, #0x90]
000000000017ab9c	ldp	x0, x4, [sp, #0x60]
000000000017aba0	mov	x1, x22
000000000017aba4	mov	x5, x24
000000000017aba8	mov	x6, x23
000000000017abac	bl	__ZL26sGenerateCapabilityRequestP12flcLicensingiPPhPjP8flcErrorRKNSt3__112basic_stringIcNS6_11char_traitsIcEENS6_9allocatorIcEEEEi
000000000017abb0	cbz	w0, 0x17ad5c
000000000017abb4	adrp	x0, 1185 ; 0x61b000
000000000017abb8	add	x0, x0, #0x26e ; literal pool for: "confirmation: generated capability request"
000000000017abbc	mov	w1, #0x0
000000000017abc0	bl	__Z17DisplayInfoStringPKc22FNEDisplayMessageLevel
000000000017abc4	add	x8, sp, #0x50
000000000017abc8	add	x2, x8, #0x38
000000000017abcc	add	x3, x8, #0x40
000000000017abd0	ldr	w1, [sp, #0x80]
000000000017abd4	ldr	x0, [sp, #0x78]
000000000017abd8	ldr	x4, [sp, #0x68]
000000000017abdc	bl	__ZL12TalkToServerRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPKhjPPhPjP8flcError
000000000017abe0	cbz	w0, 0x17ad80
000000000017abe4	adrp	x8, 1426 ; 0x70c000
000000000017abe8	add	x8, x8, #0x9d8
000000000017abec	ldrsb	w9, [x8, #0x17]
000000000017abf0	ldr	x10, [x8]
000000000017abf4	cmp	w9, #0x0
000000000017abf8	csel	x8, x10, x8, lt
000000000017abfc	str	x8, [sp]
000000000017ac00	adrp	x2, 1185 ; 0x61b000
000000000017ac04	add	x2, x2, #0x2b9 ; literal pool for: "confirmation: talked to %s - sent request and received response"
000000000017ac08	add	x0, sp, #0xa0
000000000017ac0c	mov	w1, #0x200
000000000017ac10	bl	0x576244 ; symbol stub for: _snprintf
000000000017ac14	add	x0, sp, #0xa0
000000000017ac18	mov	w1, #0x1
000000000017ac1c	bl	__Z17DisplayInfoStringPKc22FNEDisplayMessageLevel
000000000017ac20	ldr	w2, [sp, #0x90]
000000000017ac24	cbz	w2, 0x17ac58
000000000017ac28	str	wzr, [sp, #0x18]
000000000017ac2c	ldr	x1, [sp, #0x88]
000000000017ac30	ldp	x0, x5, [sp, #0x60]
000000000017ac34	add	x4, sp, #0x18
000000000017ac38	add	x6, sp, #0x30
000000000017ac3c	mov	x3, x22
000000000017ac40	bl	__ZL26sProcessCapabilityResponseP12flcLicensingPhjiPiP8flcErrorS2_
000000000017ac44	cbnz	w0, 0x17ac58
000000000017ac48	adrp	x0, 1185 ; 0x61b000
000000000017ac4c	add	x0, x0, #0x2f9 ; literal pool for: "process capability response failure ignored and operation assumed to be successful"
000000000017ac50	mov	w1, #0x1
000000000017ac54	bl	__Z17DisplayInfoStringPKc22FNEDisplayMessageLevel
000000000017ac58	ldr	w8, [sp, #0x48]
000000000017ac5c	cbz	w8, 0x17aca0
000000000017ac60	ldp	x0, x4, [sp, #0x60]
000000000017ac64	add	x3, sp, #0x4c
000000000017ac68	mov	w1, #0x2
000000000017ac6c	mov	x2, #0x0
000000000017ac70	bl	__ZL22sCheckNumberOfFeaturesP12flcLicensing20FlcLicenseSourceTypePKcPjP8flcError
000000000017ac74	cbz	w0, 0x17ad4c
000000000017ac78	ldr	w8, [sp, #0x4c]
000000000017ac7c	str	x8, [sp]
000000000017ac80	adrp	x2, 1185 ; 0x61b000
000000000017ac84	add	x2, x2, #0x34c ; literal pool for: "number of features in TS after processing capability response: %u"
000000000017ac88	add	x0, sp, #0xa0
000000000017ac8c	mov	w1, #0x200
000000000017ac90	bl	0x576244 ; symbol stub for: _snprintf
000000000017ac94	add	x0, sp, #0xa0
000000000017ac98	mov	w1, #0x2
000000000017ac9c	bl	__Z17DisplayInfoStringPKc22FNEDisplayMessageLevel
000000000017aca0	ldr	w8, [sp, #0x14]
000000000017aca4	cbz	w8, 0x17ad1c
000000000017aca8	add	x8, sp, #0x30
000000000017acac	add	x0, sp, #0x50
000000000017acb0	bl	__ZN13FNEActivation20GetAvailableFeaturesEv
000000000017acb4	add	x23, sp, #0x18
000000000017acb8	add	x22, sp, #0x30
000000000017acbc	add	x8, sp, #0x18
000000000017acc0	add	x0, sp, #0x50
000000000017acc4	add	x1, sp, #0x30
000000000017acc8	bl	__ZN13FNEActivation20GetActivatedLicensesEPNSt3__16vectorI10FNELicenseNS0_9allocatorIS2_EEEE
000000000017accc	mov	x0, x19
000000000017acd0	bl	__ZNSt3__16vectorI10FNELicenseNS_9allocatorIS1_EEE13__vdeallocateEv
000000000017acd4	ldur	q0, [sp, #0x18]
000000000017acd8	str	q0, [x19]
000000000017acdc	ldr	x8, [sp, #0x28]
000000000017ace0	str	x8, [x19, #0x10]
000000000017ace4	stp	xzr, xzr, [sp, #0x18]
000000000017ace8	str	xzr, [sp, #0x28]
000000000017acec	str	x23, [sp, #0x98]
000000000017acf0	add	x0, sp, #0x98
000000000017acf4	bl	__ZNSt3__16vectorI10FNELicenseNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000017acf8	str	x22, [sp, #0x18]
000000000017acfc	add	x0, sp, #0x18
000000000017ad00	bl	__ZNSt3__16vectorI10FNELicenseNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000017ad04	ldp	x9, x8, [x19]
000000000017ad08	sub	x8, x8, x9
000000000017ad0c	lsr	x8, x8, #4
000000000017ad10	mov	w9, #0x6db7
000000000017ad14	movk	w9, #0xb6db, lsl #16
000000000017ad18	mul	w8, w8, w9
000000000017ad1c	str	w8, [x20]
000000000017ad20	cbz	x21, 0x17ad9c
000000000017ad24	add	x0, sp, #0x50
000000000017ad28	bl	__ZN13FNEActivation31GetNumberOfAllAvailableFeaturesEv
000000000017ad2c	str	w0, [x21]
000000000017ad30	b	0x17ad9c
; ... (truncated 62 instructions)
```

### `FNEActivation::FNEActivation(char const*, bool, bool)`

- **符号原名**：`__ZN13FNEActivationC2EPKcbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：300 行

```asm
0000000000178fc4	stp	x28, x27, [sp, #-0x60]!
0000000000178fc8	stp	x26, x25, [sp, #0x10]
0000000000178fcc	stp	x24, x23, [sp, #0x20]
0000000000178fd0	stp	x22, x21, [sp, #0x30]
0000000000178fd4	stp	x20, x19, [sp, #0x40]
0000000000178fd8	stp	x29, x30, [sp, #0x50]
0000000000178fdc	add	x29, sp, #0x50
0000000000178fe0	sub	sp, sp, #0x640
0000000000178fe4	mov	x23, x3
0000000000178fe8	mov	x22, x1
0000000000178fec	mov	x19, x0
0000000000178ff0	adrp	x8, 1282 ; 0x67a000
0000000000178ff4	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000178ff8	ldr	x8, [x8]
0000000000178ffc	stur	x8, [x29, #-0x58]
0000000000179000	adrp	x8, 1294 ; 0x687000
0000000000179004	add	x8, x8, #0x298
0000000000179008	str	x8, [x0]
000000000017900c	strb	wzr, [x0, #0x8]
0000000000179010	movi.2d	v0, #0000000000000000
0000000000179014	mov	x21, x0
0000000000179018	str	q0, [x21, #0x10]!
000000000017901c	add	x20, x0, #0x18
0000000000179020	str	xzr, [x0, #0x38]
0000000000179024	str	wzr, [x0, #0x40]
0000000000179028	str	q0, [x0, #0x20]
000000000017902c	stur	xzr, [x0, #0x2d]
0000000000179030	adrp	x0, 1367 ; 0x6d0000
0000000000179034	add	x0, x0, #0x798
0000000000179038	str	x0, [sp, #0x30]
000000000017903c	bl	0x576130 ; symbol stub for: _pthread_mutex_lock
0000000000179040	mov	x0, x20
0000000000179044	bl	_FlcErrorCreate
0000000000179048	cbz	w0, 0x179108
000000000017904c	adrp	x24, 1427 ; 0x70c000
0000000000179050	add	x24, x24, #0xa10
0000000000179054	ldrsb	w8, [x24, #0x17]
0000000000179058	ldr	x9, [x24]
000000000017905c	cmp	w8, #0x0
0000000000179060	adrp	x8, 1427 ; 0x70c000
0000000000179064	add	x8, x8, #0x9f8
0000000000179068	csel	x3, x9, x24, lt
000000000017906c	ldrsb	w9, [x8, #0x17]
0000000000179070	ldr	x10, [x8]
0000000000179074	cmp	w9, #0x0
0000000000179078	csel	x4, x10, x8, lt
000000000017907c	ldr	x5, [x20]
0000000000179080	adrp	x1, 1044 ; 0x58d000
0000000000179084	add	x1, x1, #0x398
0000000000179088	mov	x0, x21
000000000017908c	mov	w2, #0xf54
0000000000179090	bl	_FlcLicensingCreate
0000000000179094	cbz	w0, 0x179118
0000000000179098	adrp	x0, 1185 ; 0x61a000
000000000017909c	add	x0, x0, #0xfdd ; literal pool for: "licensing environment established"
00000000001790a0	mov	w1, #0x0
00000000001790a4	bl	__Z17DisplayInfoStringPKc22FNEDisplayMessageLevel
00000000001790a8	cbz	w23, 0x1790bc
00000000001790ac	ldr	x0, [x21]
00000000001790b0	ldr	x1, [x20]
00000000001790b4	bl	_FlcAdministrationDeleteTrustedStorage
00000000001790b8	cbz	w0, 0x179150
00000000001790bc	ldr	x0, [x21]
00000000001790c0	ldr	x3, [x20]
00000000001790c4	mov	w1, #0x5180
00000000001790c8	movk	w1, #0x1, lsl #16
00000000001790cc	mov	w2, #0x5180
00000000001790d0	movk	w2, #0x1, lsl #16
00000000001790d4	bl	_FlcClockWindbackDetectionEnable
00000000001790d8	cbz	w0, 0x179124
00000000001790dc	str	wzr, [sp, #0x2c]
00000000001790e0	ldr	x0, [x21]
00000000001790e4	ldr	x2, [x20]
00000000001790e8	add	x1, sp, #0x2c
00000000001790ec	bl	_FlcClockWindbackDetected
00000000001790f0	cbz	w0, 0x179130
00000000001790f4	ldr	w8, [sp, #0x2c]
00000000001790f8	cbz	w8, 0x1791ac
00000000001790fc	adrp	x0, 1186 ; 0x61b000
0000000000179100	add	x0, x0, #0x5b ; literal pool for: "Clock windback detected!"
0000000000179104	b	0x179138
0000000000179108	mov	x1, #0x0
000000000017910c	adrp	x0, 1185 ; 0x61a000
0000000000179110	add	x0, x0, #0xfad ; literal pool for: "creating error object"
0000000000179114	b	0x17915c
0000000000179118	adrp	x0, 1185 ; 0x61a000
000000000017911c	add	x0, x0, #0xfc3 ; literal pool for: "creating licensing object"
0000000000179120	b	0x179158
0000000000179124	adrp	x0, 1186 ; 0x61b000
0000000000179128	add	x0, x0, #0x18 ; literal pool for: "enabling clock windback detection"
000000000017912c	b	0x179158
0000000000179130	adrp	x0, 1186 ; 0x61b000
0000000000179134	add	x0, x0, #0x3a ; literal pool for: "Clock windback detection failed."
0000000000179138	ldr	x1, [x20]
000000000017913c	mov	w2, #0x3
0000000000179140	bl	__Z18DisplayErrorStringPKcP8flcError22FNEDisplayMessageLevel
0000000000179144	ldr	x0, [sp, #0x30]
0000000000179148	cbnz	x0, 0x17916c
000000000017914c	b	0x179170
0000000000179150	adrp	x0, 1185 ; 0x61a000
0000000000179154	add	x0, x0, #0xfff ; literal pool for: "deleting trusted storage"
0000000000179158	ldr	x1, [x20]
000000000017915c	mov	w2, #0x3
0000000000179160	bl	__Z18DisplayErrorStringPKcP8flcError22FNEDisplayMessageLevel
0000000000179164	adrp	x0, 1367 ; 0x6d0000
0000000000179168	add	x0, x0, #0x798
000000000017916c	bl	0x57613c ; symbol stub for: _pthread_mutex_unlock
0000000000179170	ldur	x8, [x29, #-0x58]
0000000000179174	adrp	x9, 1281 ; 0x67a000
0000000000179178	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000017917c	ldr	x9, [x9]
0000000000179180	cmp	x9, x8
0000000000179184	b.ne	0x179448
0000000000179188	mov	x0, x19
000000000017918c	add	sp, sp, #0x640
0000000000179190	ldp	x29, x30, [sp, #0x50]
0000000000179194	ldp	x20, x19, [sp, #0x40]
0000000000179198	ldp	x22, x21, [sp, #0x30]
000000000017919c	ldp	x24, x23, [sp, #0x20]
00000000001791a0	ldp	x26, x25, [sp, #0x10]
00000000001791a4	ldp	x28, x27, [sp], #0x60
00000000001791a8	ret
00000000001791ac	cbz	x22, 0x1791c0
00000000001791b0	mov	x0, x22
00000000001791b4	mov	w1, #0x0
00000000001791b8	bl	0x575b0c ; symbol stub for: _access
00000000001791bc	cbz	w0, 0x17929c
00000000001791c0	mov	x23, #0x0
00000000001791c4	adrp	x25, 1362 ; 0x6cb000
00000000001791c8	add	x25, x25, #0x288
00000000001791cc	adrp	x26, 1186 ; 0x61b000
00000000001791d0	add	x26, x26, #0x13d ; literal pool for: ".bin"
00000000001791d4	adrp	x22, 1186 ; 0x61b000
00000000001791d8	add	x22, x22, #0x136 ; literal pool for: "%s%s%s"
00000000001791dc	ldrsb	w8, [x24, #0x17]
00000000001791e0	ldr	x9, [x24]
00000000001791e4	cmp	w8, #0x0
00000000001791e8	csel	x8, x9, x24, lt
00000000001791ec	ldr	x9, [x25, x23]
00000000001791f0	stp	x9, x26, [sp, #0x8]
00000000001791f4	add	x0, sp, #0x38
00000000001791f8	str	x8, [sp]
00000000001791fc	mov	w1, #0x3ff
0000000000179200	mov	x2, x22
0000000000179204	bl	0x576244 ; symbol stub for: _snprintf
0000000000179208	add	x0, sp, #0x38
000000000017920c	mov	w1, #0x0
0000000000179210	bl	0x575b0c ; symbol stub for: _access
0000000000179214	cbz	w0, 0x179228
0000000000179218	add	x23, x23, #0x8
000000000017921c	cmp	x23, #0x18
0000000000179220	b.ne	0x1791dc
0000000000179224	b	0x179270
0000000000179228	add	x24, sp, #0x38
000000000017922c	add	x0, sp, #0x38
0000000000179230	bl	0x5762c8 ; symbol stub for: _strlen
0000000000179234	add	x23, x0, #0x1
0000000000179238	mov	x0, x23
000000000017923c	bl	0x575e6c ; symbol stub for: _malloc
0000000000179240	str	x0, [x19, #0x20]
0000000000179244	cbz	x0, 0x17937c
0000000000179248	mov	x22, x0
000000000017924c	add	x1, sp, #0x38
0000000000179250	mov	x2, x23
0000000000179254	bl	0x5762e0 ; symbol stub for: _strncpy
0000000000179258	ldr	x0, [x21]
000000000017925c	ldr	x3, [x20]
0000000000179260	mov	x1, x22
0000000000179264	mov	x2, x22
0000000000179268	bl	_FlcAddBufferLicenseSourceFromFile
000000000017926c	cbz	w0, 0x1793a8
0000000000179270	ldr	x0, [x21]
0000000000179274	ldr	x1, [x20]
0000000000179278	bl	__ZL12sAddHostDataP12flcLicensingP8flcError
000000000017927c	cbz	w0, 0x179370
0000000000179280	ldr	x0, [x21]
0000000000179284	ldr	x1, [x20]
0000000000179288	bl	_FlcAddTrustedStorageLicenseSource
000000000017928c	cbz	w0, 0x17939c
0000000000179290	mov	w8, #0x1
0000000000179294	strb	w8, [x19, #0x8]
0000000000179298	b	0x179144
000000000017929c	str	xzr, [sp, #0x38]
00000000001792a0	str	wzr, [sp, #0x28]
00000000001792a4	add	x1, sp, #0x38
00000000001792a8	add	x2, sp, #0x28
00000000001792ac	mov	x0, x22
00000000001792b0	bl	__Z12ReadFileDataPKcPPhPj
00000000001792b4	cbz	w0, 0x1793c4
00000000001792b8	str	x22, [sp]
00000000001792bc	adrp	x2, 1186 ; 0x61b000
00000000001792c0	add	x2, x2, #0x89 ; literal pool for: "Read data from %s"
00000000001792c4	add	x0, sp, #0x438
00000000001792c8	mov	w1, #0x200
00000000001792cc	bl	0x576244 ; symbol stub for: _snprintf
00000000001792d0	add	x0, sp, #0x438
00000000001792d4	mov	w1, #0x1
00000000001792d8	bl	__Z17DisplayInfoStringPKc22FNEDisplayMessageLevel
00000000001792dc	mov	w8, #-0x1
00000000001792e0	str	w8, [sp, #0x24]
00000000001792e4	ldr	x0, [x21]
00000000001792e8	ldr	x2, [sp, #0x38]
00000000001792ec	ldr	w3, [sp, #0x28]
00000000001792f0	ldr	x4, [x20]
00000000001792f4	add	x1, sp, #0x24
00000000001792f8	bl	_FlcGetMessageType
00000000001792fc	cbz	w0, 0x1793f0
0000000000179300	ldr	w23, [sp, #0x24]
0000000000179304	ldr	x0, [sp, #0x38]
0000000000179308	bl	0x575d4c ; symbol stub for: _free
000000000017930c	cmp	w23, #0x1
0000000000179310	b.ne	0x179408
0000000000179314	mov	x0, x22
0000000000179318	bl	0x5762c8 ; symbol stub for: _strlen
000000000017931c	add	x0, x0, #0x1
0000000000179320	bl	0x575e6c ; symbol stub for: _malloc
0000000000179324	str	x0, [x19, #0x20]
0000000000179328	cbz	x0, 0x17942c
000000000017932c	mov	x23, x0
0000000000179330	mov	x0, x22
0000000000179334	bl	0x5762c8 ; symbol stub for: _strlen
0000000000179338	add	x2, x0, #0x1
000000000017933c	mov	x0, x23
0000000000179340	mov	x1, x22
0000000000179344	bl	0x5762e0 ; symbol stub for: _strncpy
0000000000179348	ldr	x0, [x21]
000000000017934c	ldr	x3, [x20]
0000000000179350	mov	x1, x23
0000000000179354	mov	x2, #0x0
0000000000179358	bl	_FlcAddBufferLicenseSourceFromFile
000000000017935c	cbnz	w0, 0x1791c0
0000000000179360	ldr	x1, [x20]
0000000000179364	adrp	x20, 1186 ; 0x61b000
0000000000179368	add	x20, x20, #0x119 ; literal pool for: "adding buffer license source"
000000000017936c	b	0x179438
0000000000179370	adrp	x0, 1186 ; 0x61b000
0000000000179374	add	x0, x0, #0x166 ; literal pool for: "adding host data"
0000000000179378	b	0x179138
000000000017937c	str	x24, [sp]
0000000000179380	adrp	x2, 1186 ; 0x61b000
0000000000179384	add	x2, x2, #0x142 ; literal pool for: "allocating storage for file name %s"
0000000000179388	add	x21, sp, #0x438
000000000017938c	add	x0, sp, #0x438
0000000000179390	mov	w1, #0x200
0000000000179394	bl	0x576244 ; symbol stub for: _snprintf
0000000000179398	b	0x1793b0
000000000017939c	adrp	x0, 1186 ; 0x61b000
00000000001793a0	add	x0, x0, #0x177 ; literal pool for: "adding trusted storage license source"
00000000001793a4	b	0x179138
00000000001793a8	adrp	x21, 1186 ; 0x61b000
; ... (truncated 50 instructions)
```

### `FNEActivation::GetActivatedLicensesOrFeatures(bool, std::__1::vector<FNELicense, std::__1::allocator<FNELicense>>*, char const*, bool)`

- **符号原名**：`__ZN13FNEActivation30GetActivatedLicensesOrFeaturesEbPNSt3__16vectorI10FNELicenseNS0_9allocatorIS2_EEEEPKcb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：158 行

```asm
0000000000179898	stp	x28, x27, [sp, #-0x40]!
000000000017989c	stp	x22, x21, [sp, #0x10]
00000000001798a0	stp	x20, x19, [sp, #0x20]
00000000001798a4	stp	x29, x30, [sp, #0x30]
00000000001798a8	add	x29, sp, #0x30
00000000001798ac	sub	sp, sp, #0x2a0
00000000001798b0	mov	x20, x1
00000000001798b4	mov	x21, x0
00000000001798b8	mov	x19, x8
00000000001798bc	adrp	x8, 1281 ; 0x67a000
00000000001798c0	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000001798c4	ldr	x8, [x8]
00000000001798c8	stur	x8, [x29, #-0x38]
00000000001798cc	stp	xzr, xzr, [x19]
00000000001798d0	str	xzr, [x19, #0x10]
00000000001798d4	add	x0, sp, #0x48
00000000001798d8	mov	x1, x2
00000000001798dc	mov	w2, #0x0
00000000001798e0	mov	w3, #0x0
00000000001798e4	bl	__ZN13FNEActivationC2EPKcbb
00000000001798e8	ldrb	w8, [sp, #0x50]
00000000001798ec	cbz	w8, 0x179a84
00000000001798f0	str	xzr, [sp, #0x40]
00000000001798f4	str	wzr, [sp, #0x3c]
00000000001798f8	ldr	x2, [sp, #0x68]
00000000001798fc	cbz	x2, 0x17993c
0000000000179900	ldp	x0, x4, [sp, #0x58]
0000000000179904	add	x3, sp, #0x44
0000000000179908	mov	w1, #0x1
000000000017990c	bl	__ZL22sCheckNumberOfFeaturesP12flcLicensing20FlcLicenseSourceTypePKcPjP8flcError
0000000000179910	cbz	w0, 0x179a84
0000000000179914	ldr	w8, [sp, #0x44]
0000000000179918	str	x8, [sp]
000000000017991c	adrp	x2, 1186 ; 0x61b000
0000000000179920	add	x2, x2, #0x19d ; literal pool for: "number of features loaded from license file: %u"
0000000000179924	add	x0, sp, #0x98
0000000000179928	mov	w1, #0x200
000000000017992c	bl	0x576244 ; symbol stub for: _snprintf
0000000000179930	add	x0, sp, #0x98
0000000000179934	mov	w1, #0x1
0000000000179938	bl	__Z17DisplayInfoStringPKc22FNEDisplayMessageLevel
000000000017993c	ldp	x0, x4, [sp, #0x58]
0000000000179940	add	x3, sp, #0x40
0000000000179944	mov	w1, #0x4
0000000000179948	mov	x2, #0x0
000000000017994c	bl	__ZL22sCheckNumberOfFeaturesP12flcLicensing20FlcLicenseSourceTypePKcPjP8flcError
0000000000179950	cbz	w0, 0x179a84
0000000000179954	ldp	x0, x4, [sp, #0x58]
0000000000179958	add	x3, sp, #0x3c
000000000017995c	mov	w1, #0x2
0000000000179960	mov	x2, #0x0
0000000000179964	bl	__ZL22sCheckNumberOfFeaturesP12flcLicensing20FlcLicenseSourceTypePKcPjP8flcError
0000000000179968	cbz	w0, 0x179a84
000000000017996c	cbz	w21, 0x179a04
0000000000179970	add	x8, sp, #0x20
0000000000179974	add	x0, sp, #0x48
0000000000179978	bl	__ZN13FNEActivation20GetAvailableFeaturesEv
000000000017997c	add	x22, sp, #0x8
0000000000179980	add	x21, sp, #0x20
0000000000179984	add	x8, sp, #0x8
0000000000179988	add	x0, sp, #0x48
000000000017998c	add	x1, sp, #0x20
0000000000179990	bl	__ZN13FNEActivation20GetActivatedLicensesEPNSt3__16vectorI10FNELicenseNS0_9allocatorIS2_EEEE
0000000000179994	mov	x0, x19
0000000000179998	bl	__ZNSt3__16vectorI10FNELicenseNS_9allocatorIS1_EEE13__vdeallocateEv
000000000017999c	ldur	q0, [sp, #0x8]
00000000001799a0	str	q0, [x19]
00000000001799a4	ldr	x8, [sp, #0x18]
00000000001799a8	str	x8, [x19, #0x10]
00000000001799ac	stp	xzr, xzr, [sp, #0x8]
00000000001799b0	str	xzr, [sp, #0x18]
00000000001799b4	str	x22, [sp, #0x90]
00000000001799b8	add	x0, sp, #0x90
00000000001799bc	bl	__ZNSt3__16vectorI10FNELicenseNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000001799c0	cmp	x21, x20
00000000001799c4	cset	w8, eq
00000000001799c8	cbz	x20, 0x1799f8
00000000001799cc	tbnz	w8, #0x0, 0x1799f8
00000000001799d0	ldp	x1, x2, [sp, #0x20]
00000000001799d4	sub	x8, x2, x1
00000000001799d8	asr	x8, x8, #4
00000000001799dc	mov	x9, #0x6db7
00000000001799e0	movk	x9, #0xb6db, lsl #16
00000000001799e4	movk	x9, #0xdb6d, lsl #32
00000000001799e8	movk	x9, #0x6db6, lsl #48
00000000001799ec	mul	x3, x8, x9
00000000001799f0	mov	x0, x20
00000000001799f4	bl	__ZNSt3__16vectorI10FNELicenseNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
00000000001799f8	add	x8, sp, #0x20
00000000001799fc	str	x8, [sp, #0x8]
0000000000179a00	b	0x179a7c
0000000000179a04	add	x21, sp, #0x20
0000000000179a08	add	x8, sp, #0x20
0000000000179a0c	add	x0, sp, #0x48
0000000000179a10	bl	__ZN13FNEActivation20GetAvailableFeaturesEv
0000000000179a14	mov	x0, x19
0000000000179a18	bl	__ZNSt3__16vectorI10FNELicenseNS_9allocatorIS1_EEE13__vdeallocateEv
0000000000179a1c	ldr	q0, [sp, #0x20]
0000000000179a20	str	q0, [x19]
0000000000179a24	ldr	x8, [sp, #0x30]
0000000000179a28	str	x8, [x19, #0x10]
0000000000179a2c	stp	xzr, xzr, [sp, #0x20]
0000000000179a30	str	xzr, [sp, #0x30]
0000000000179a34	str	x21, [sp, #0x8]
0000000000179a38	add	x0, sp, #0x8
0000000000179a3c	bl	__ZNSt3__16vectorI10FNELicenseNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000179a40	cbz	x20, 0x179a84
0000000000179a44	add	x21, sp, #0x20
0000000000179a48	add	x8, sp, #0x20
0000000000179a4c	add	x0, sp, #0x48
0000000000179a50	mov	x1, x19
0000000000179a54	bl	__ZN13FNEActivation20GetActivatedLicensesEPNSt3__16vectorI10FNELicenseNS0_9allocatorIS2_EEEE
0000000000179a58	mov	x0, x20
0000000000179a5c	bl	__ZNSt3__16vectorI10FNELicenseNS_9allocatorIS1_EEE13__vdeallocateEv
0000000000179a60	ldr	q0, [sp, #0x20]
0000000000179a64	str	q0, [x20]
0000000000179a68	ldr	x8, [sp, #0x30]
0000000000179a6c	str	x8, [x20, #0x10]
0000000000179a70	stp	xzr, xzr, [sp, #0x20]
0000000000179a74	str	xzr, [sp, #0x30]
0000000000179a78	str	x21, [sp, #0x8]
0000000000179a7c	add	x0, sp, #0x8
0000000000179a80	bl	__ZNSt3__16vectorI10FNELicenseNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000179a84	add	x0, sp, #0x48
0000000000179a88	bl	__ZN13FNEActivationD2Ev
0000000000179a8c	ldur	x8, [x29, #-0x38]
0000000000179a90	adrp	x9, 1281 ; 0x67a000
0000000000179a94	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000179a98	ldr	x9, [x9]
0000000000179a9c	cmp	x9, x8
0000000000179aa0	b.ne	0x179abc
0000000000179aa4	add	sp, sp, #0x2a0
0000000000179aa8	ldp	x29, x30, [sp, #0x30]
0000000000179aac	ldp	x20, x19, [sp, #0x20]
0000000000179ab0	ldp	x22, x21, [sp, #0x10]
0000000000179ab4	ldp	x28, x27, [sp], #0x40
0000000000179ab8	ret
0000000000179abc	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
0000000000179ac0	b	0x179acc
0000000000179ac4	b	0x179af0
0000000000179ac8	b	0x179af0
0000000000179acc	mov	x20, x0
0000000000179ad0	add	x8, sp, #0x20
0000000000179ad4	str	x8, [sp, #0x8]
0000000000179ad8	add	x0, sp, #0x8
0000000000179adc	bl	__ZNSt3__16vectorI10FNELicenseNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000179ae0	b	0x179af4
0000000000179ae4	b	0x179af0
0000000000179ae8	mov	x20, x0
0000000000179aec	b	0x179afc
0000000000179af0	mov	x20, x0
0000000000179af4	add	x0, sp, #0x48
0000000000179af8	bl	__ZN13FNEActivationD2Ev
0000000000179afc	str	x19, [sp, #0x48]
0000000000179b00	add	x0, sp, #0x48
0000000000179b04	bl	__ZNSt3__16vectorI10FNELicenseNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000179b08	mov	x0, x20
0000000000179b0c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FNEActivation::GetHostID(bool&)`

- **符号原名**：`__ZN13FNEActivation9GetHostIDERb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：143 行

```asm
0000000000178c8c	sub	sp, sp, #0x70
0000000000178c90	stp	x24, x23, [sp, #0x30]
0000000000178c94	stp	x22, x21, [sp, #0x40]
0000000000178c98	stp	x20, x19, [sp, #0x50]
0000000000178c9c	stp	x29, x30, [sp, #0x60]
0000000000178ca0	add	x29, sp, #0x60
0000000000178ca4	mov	x20, x0
0000000000178ca8	mov	x19, x8
0000000000178cac	stp	xzr, xzr, [x8]
0000000000178cb0	str	xzr, [x8, #0x10]
0000000000178cb4	stp	xzr, xzr, [sp, #0x20]
0000000000178cb8	add	x0, sp, #0x28
0000000000178cbc	bl	_FlcErrorCreate
0000000000178cc0	cbz	w0, 0x178df4
0000000000178cc4	adrp	x8, 1428 ; 0x70c000
0000000000178cc8	add	x8, x8, #0xa10
0000000000178ccc	ldrsb	w9, [x8, #0x17]
0000000000178cd0	ldr	x10, [x8]
0000000000178cd4	cmp	w9, #0x0
0000000000178cd8	adrp	x9, 1428 ; 0x70c000
0000000000178cdc	add	x9, x9, #0x9f8
0000000000178ce0	csel	x3, x10, x8, lt
0000000000178ce4	ldrsb	w8, [x9, #0x17]
0000000000178ce8	ldr	x10, [x9]
0000000000178cec	cmp	w8, #0x0
0000000000178cf0	csel	x4, x10, x9, lt
0000000000178cf4	ldr	x5, [sp, #0x28]
0000000000178cf8	adrp	x1, 1045 ; 0x58d000
0000000000178cfc	add	x1, x1, #0x398
0000000000178d00	add	x0, sp, #0x20
0000000000178d04	mov	w2, #0xf54
0000000000178d08	bl	_FlcLicensingCreate
0000000000178d0c	cbz	w0, 0x178e0c
0000000000178d10	adrp	x0, 1186 ; 0x61a000
0000000000178d14	add	x0, x0, #0xf37 ; literal pool for: "Initial: licensing environment established"
0000000000178d18	mov	w1, #0x0
0000000000178d1c	bl	__Z17DisplayInfoStringPKc22FNEDisplayMessageLevel
0000000000178d20	str	wzr, [sp, #0x1c]
0000000000178d24	ldp	x0, x2, [sp, #0x20]
0000000000178d28	add	x1, sp, #0x1c
0000000000178d2c	bl	_FlcGetVirtualMachineType
0000000000178d30	cbz	w0, 0x178e74
0000000000178d34	ldr	w9, [sp, #0x1c]
0000000000178d38	cmp	w9, #0x2
0000000000178d3c	cset	w8, eq
0000000000178d40	adrp	x22, 1428 ; 0x70c000
0000000000178d44	strb	w8, [x22, #0x9f1]
0000000000178d48	ldrb	w10, [x20]
0000000000178d4c	cbz	w10, 0x178d58
0000000000178d50	cmp	w9, #0x2
0000000000178d54	b.ne	0x178e70
0000000000178d58	ldp	x0, x2, [sp, #0x20]
0000000000178d5c	add	x1, sp, #0x10
0000000000178d60	bl	_FlcGetHostIds
0000000000178d64	cbz	w0, 0x178e58
0000000000178d68	str	wzr, [sp, #0xc]
0000000000178d6c	ldr	x0, [sp, #0x10]
0000000000178d70	ldr	x2, [sp, #0x28]
0000000000178d74	add	x1, sp, #0xc
0000000000178d78	bl	_FlcHostIdsGetIdCount
0000000000178d7c	mov	w21, #0x0
0000000000178d80	cbz	w0, 0x178e48
0000000000178d84	ldr	w8, [sp, #0xc]
0000000000178d88	cbz	w8, 0x178e48
0000000000178d8c	mov	w21, #0x0
0000000000178d90	mov	x23, #0x0
0000000000178d94	str	wzr, [sp, #0x8]
0000000000178d98	str	xzr, [sp]
0000000000178d9c	ldr	x0, [sp, #0x10]
0000000000178da0	ldr	x4, [sp, #0x28]
0000000000178da4	add	x2, sp, #0x8
0000000000178da8	mov	x3, sp
0000000000178dac	mov	x1, x21
0000000000178db0	bl	_FlcHostIdsGetId
0000000000178db4	cbz	w0, 0x178dd4
0000000000178db8	ldr	w8, [sp, #0x8]
0000000000178dbc	cmp	w8, #0x3
0000000000178dc0	b.eq	0x178e34
0000000000178dc4	cmp	x23, #0x0
0000000000178dc8	ccmp	w8, #0xb, #0x0, eq
0000000000178dcc	ldr	x8, [sp]
0000000000178dd0	csel	x23, x8, x23, eq
0000000000178dd4	add	w21, w21, #0x1
0000000000178dd8	ldr	w8, [sp, #0xc]
0000000000178ddc	cmp	w21, w8
0000000000178de0	b.lo	0x178d94
0000000000178de4	mov	x1, x23
0000000000178de8	cbnz	x23, 0x178e3c
0000000000178dec	mov	w21, #0x0
0000000000178df0	b	0x178e48
0000000000178df4	adrp	x0, 1186 ; 0x61a000
0000000000178df8	add	x0, x0, #0xef5 ; literal pool for: "Initial: creating error object"
0000000000178dfc	mov	x1, #0x0
0000000000178e00	mov	w2, #0x3
0000000000178e04	bl	__Z18DisplayErrorStringPKcP8flcError22FNEDisplayMessageLevel
0000000000178e08	b	0x178e84
0000000000178e0c	ldr	x1, [sp, #0x28]
0000000000178e10	adrp	x0, 1186 ; 0x61a000
0000000000178e14	add	x0, x0, #0xf14 ; literal pool for: "Initial: creating licensing object"
0000000000178e18	mov	w2, #0x3
0000000000178e1c	bl	__Z18DisplayErrorStringPKcP8flcError22FNEDisplayMessageLevel
0000000000178e20	add	x2, sp, #0x28
0000000000178e24	mov	x0, #0x0
0000000000178e28	mov	x1, #0x0
0000000000178e2c	bl	__ZL8sCleanupPP12flcLicensingPPcPP8flcError
0000000000178e30	b	0x178e84
0000000000178e34	ldr	x1, [sp]
0000000000178e38	cbz	x1, 0x178de4
0000000000178e3c	mov	x0, x19
0000000000178e40	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000178e44	mov	w21, #0x1
0000000000178e48	ldr	x1, [sp, #0x28]
0000000000178e4c	add	x0, sp, #0x10
0000000000178e50	bl	_FlcHostIdsDelete
0000000000178e54	tbnz	w21, #0x0, 0x178e6c
0000000000178e58	adrp	x0, 1186 ; 0x61a000
0000000000178e5c	add	x0, x0, #0xf62 ; literal pool for: "VM has neither Ethernet or Internet Address available for use as a Host ID"
0000000000178e60	mov	x1, #0x0
0000000000178e64	mov	w2, #0x3
0000000000178e68	bl	__Z18DisplayErrorStringPKcP8flcError22FNEDisplayMessageLevel
0000000000178e6c	ldrb	w8, [x22, #0x9f1]
0000000000178e70	strb	w8, [x20]
0000000000178e74	add	x0, sp, #0x20
0000000000178e78	add	x2, sp, #0x28
0000000000178e7c	mov	x1, #0x0
0000000000178e80	bl	__ZL8sCleanupPP12flcLicensingPPcPP8flcError
0000000000178e84	ldp	x29, x30, [sp, #0x60]
0000000000178e88	ldp	x20, x19, [sp, #0x50]
0000000000178e8c	ldp	x22, x21, [sp, #0x40]
0000000000178e90	ldp	x24, x23, [sp, #0x30]
0000000000178e94	add	sp, sp, #0x70
0000000000178e98	ret
0000000000178e9c	b	0x178eac
0000000000178ea0	b	0x178eac
0000000000178ea4	b	0x178eac
0000000000178ea8	b	0x178eac
0000000000178eac	mov	x20, x0
0000000000178eb0	ldrsb	w8, [x19, #0x17]
0000000000178eb4	tbz	w8, #0x1f, 0x178ec0
0000000000178eb8	ldr	x0, [x19]
0000000000178ebc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000178ec0	mov	x0, x20
0000000000178ec4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FNEActivation::HasBufferFiles()`

- **符号原名**：`__ZN13FNEActivation14HasBufferFilesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：73 行

```asm
00000000001795b0	stp	x24, x23, [sp, #-0x40]!
00000000001795b4	stp	x22, x21, [sp, #0x10]
00000000001795b8	stp	x20, x19, [sp, #0x20]
00000000001795bc	stp	x29, x30, [sp, #0x30]
00000000001795c0	add	x29, sp, #0x30
00000000001795c4	sub	sp, sp, #0x420
00000000001795c8	adrp	x8, 1281 ; 0x67a000
00000000001795cc	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000001795d0	ldr	x8, [x8]
00000000001795d4	stur	x8, [x29, #-0x38]
00000000001795d8	adrp	x20, 1427 ; 0x70c000
00000000001795dc	add	x20, x20, #0xa10
00000000001795e0	ldrsb	w8, [x20, #0x17]
00000000001795e4	ldr	x9, [x20]
00000000001795e8	cmp	w8, #0x0
00000000001795ec	csel	x8, x9, x20, lt
00000000001795f0	adrp	x9, 1362 ; 0x6cb000
00000000001795f4	ldr	x9, [x9, #0x288]
00000000001795f8	adrp	x21, 1186 ; 0x61b000
00000000001795fc	add	x21, x21, #0x13d ; literal pool for: ".bin"
0000000000179600	stp	x9, x21, [sp, #0x8]
0000000000179604	str	x8, [sp]
0000000000179608	adrp	x2, 1186 ; 0x61b000
000000000017960c	add	x2, x2, #0x136 ; literal pool for: "%s%s%s"
0000000000179610	add	x0, sp, #0x18
0000000000179614	mov	w1, #0x3ff
0000000000179618	bl	0x576244 ; symbol stub for: _snprintf
000000000017961c	add	x0, sp, #0x18
0000000000179620	mov	w1, #0x0
0000000000179624	bl	0x575b0c ; symbol stub for: _access
0000000000179628	cbz	w0, 0x17969c
000000000017962c	mov	x8, #0x0
0000000000179630	adrp	x22, 1362 ; 0x6cb000
0000000000179634	add	x22, x22, #0x288
0000000000179638	adrp	x19, 1186 ; 0x61b000
000000000017963c	add	x19, x19, #0x136 ; literal pool for: "%s%s%s"
0000000000179640	mov	x23, x8
0000000000179644	cmp	x8, #0x2
0000000000179648	b.eq	0x179690
000000000017964c	ldrsb	w8, [x20, #0x17]
0000000000179650	ldr	x9, [x20]
0000000000179654	cmp	w8, #0x0
0000000000179658	csel	x8, x9, x20, lt
000000000017965c	add	x9, x22, x23, lsl #3
0000000000179660	ldr	x9, [x9, #0x8]
0000000000179664	stp	x9, x21, [sp, #0x8]
0000000000179668	add	x0, sp, #0x18
000000000017966c	str	x8, [sp]
0000000000179670	mov	w1, #0x3ff
0000000000179674	mov	x2, x19
0000000000179678	bl	0x576244 ; symbol stub for: _snprintf
000000000017967c	add	x0, sp, #0x18
0000000000179680	mov	w1, #0x0
0000000000179684	bl	0x575b0c ; symbol stub for: _access
0000000000179688	add	x8, x23, #0x1
000000000017968c	cbnz	w0, 0x179640
0000000000179690	cmp	x23, #0x2
0000000000179694	cset	w0, lo
0000000000179698	b	0x1796a0
000000000017969c	mov	w0, #0x1
00000000001796a0	ldur	x8, [x29, #-0x38]
00000000001796a4	adrp	x9, 1281 ; 0x67a000
00000000001796a8	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000001796ac	ldr	x9, [x9]
00000000001796b0	cmp	x9, x8
00000000001796b4	b.ne	0x1796d0
00000000001796b8	add	sp, sp, #0x420
00000000001796bc	ldp	x29, x30, [sp, #0x30]
00000000001796c0	ldp	x20, x19, [sp, #0x20]
00000000001796c4	ldp	x22, x21, [sp, #0x10]
00000000001796c8	ldp	x24, x23, [sp], #0x40
00000000001796cc	ret
00000000001796d0	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
```

### `FNEActivation::setFNEHostName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN13FNEActivation14setFNEHostNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：63 行

```asm
00000000001796d4	sub	sp, sp, #0x40
00000000001796d8	stp	x20, x19, [sp, #0x20]
00000000001796dc	stp	x29, x30, [sp, #0x30]
00000000001796e0	add	x29, sp, #0x30
00000000001796e4	ldrsb	w8, [x0, #0x17]
00000000001796e8	tbnz	w8, #0x1f, 0x179704
00000000001796ec	cbz	w8, 0x179764
00000000001796f0	ldr	q0, [x0]
00000000001796f4	str	q0, [sp]
00000000001796f8	ldr	x8, [x0, #0x10]
00000000001796fc	str	x8, [sp, #0x10]
0000000000179700	b	0x179718
0000000000179704	ldr	x2, [x0, #0x8]
0000000000179708	cbz	x2, 0x179764
000000000017970c	ldr	x1, [x0]
0000000000179710	mov	x0, sp
0000000000179714	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000179718	mov	x0, sp
000000000017971c	bl	__ZN13FNEActivation23RemoveIllegalCharactersERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000179720	ldrb	w9, [sp, #0x17]
0000000000179724	sxtb	w8, w9
0000000000179728	ldr	x10, [sp, #0x8]
000000000017972c	cmp	w8, #0x0
0000000000179730	csel	x19, x10, x9, lt
0000000000179734	cbz	x19, 0x17974c
0000000000179738	adrp	x0, 1427 ; 0x70c000
000000000017973c	add	x0, x0, #0xa40
0000000000179740	mov	x1, sp
0000000000179744	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000179748	ldrb	w8, [sp, #0x17]
000000000017974c	tbnz	w8, #0x7, 0x179758
0000000000179750	cbnz	x19, 0x1797a4
0000000000179754	b	0x179764
0000000000179758	ldr	x0, [sp]
000000000017975c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000179760	cbnz	x19, 0x1797a4
0000000000179764	adrp	x1, 1185 ; 0x61a000
0000000000179768	add	x1, x1, #0xeeb ; literal pool for: "CO Device"
000000000017976c	mov	x0, sp
0000000000179770	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000179774	adrp	x8, 1427 ; 0x70c000
0000000000179778	ldrsb	w8, [x8, #0xa57]
000000000017977c	tbz	w8, #0x1f, 0x17978c
0000000000179780	adrp	x8, 1427 ; 0x70c000
0000000000179784	ldr	x0, [x8, #0xa40]
0000000000179788	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000017978c	adrp	x8, 1427 ; 0x70c000
0000000000179790	add	x8, x8, #0xa40
0000000000179794	ldr	q0, [sp]
0000000000179798	str	q0, [x8]
000000000017979c	ldr	x9, [sp, #0x10]
00000000001797a0	str	x9, [x8, #0x10]
00000000001797a4	ldp	x29, x30, [sp, #0x30]
00000000001797a8	ldp	x20, x19, [sp, #0x20]
00000000001797ac	add	sp, sp, #0x40
00000000001797b0	ret
00000000001797b4	mov	x19, x0
00000000001797b8	ldrsb	w8, [sp, #0x17]
00000000001797bc	tbz	w8, #0x1f, 0x1797c8
00000000001797c0	ldr	x0, [sp]
00000000001797c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001797c8	mov	x0, x19
00000000001797cc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FNEActivation::RemoveIllegalCharacters(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)`

- **符号原名**：`__ZN13FNEActivation23RemoveIllegalCharactersERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：50 行

```asm
00000000001797d0	sub	sp, sp, #0x70
00000000001797d4	stp	x22, x21, [sp, #0x40]
00000000001797d8	stp	x20, x19, [sp, #0x50]
00000000001797dc	stp	x29, x30, [sp, #0x60]
00000000001797e0	add	x29, sp, #0x60
00000000001797e4	mov	x19, x0
00000000001797e8	stp	xzr, xzr, [sp]
00000000001797ec	str	xzr, [sp, #0x10]
00000000001797f0	ldrb	w8, [x0, #0x17]
00000000001797f4	sxtb	w9, w8
00000000001797f8	ldp	x10, x11, [x0]
00000000001797fc	cmp	w9, #0x0
0000000000179800	csel	x20, x10, x0, lt
0000000000179804	csel	x21, x11, x8, lt
0000000000179808	cbz	x21, 0x179838
000000000017980c	ldrb	w8, [x20]
0000000000179810	sub	w9, w8, #0x7f
0000000000179814	and	w9, w9, #0xff
0000000000179818	cmp	w9, #0xa1
000000000017981c	b.lo	0x17982c
0000000000179820	sxtb	w1, w8
0000000000179824	mov	x0, sp
0000000000179828	bl	0x57553c ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
000000000017982c	add	x20, x20, #0x1
0000000000179830	subs	x21, x21, #0x1
0000000000179834	b.ne	0x17980c
0000000000179838	ldr	x8, [sp, #0x10]
000000000017983c	ldr	q0, [sp]
0000000000179840	ldr	q1, [x19]
0000000000179844	str	q1, [sp]
0000000000179848	ldr	x9, [x19, #0x10]
000000000017984c	str	x9, [sp, #0x10]
0000000000179850	str	q0, [x19]
0000000000179854	str	x8, [x19, #0x10]
0000000000179858	ldrsb	w8, [sp, #0x17]
000000000017985c	tbz	w8, #0x1f, 0x179868
0000000000179860	ldr	x0, [sp]
0000000000179864	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000179868	ldp	x29, x30, [sp, #0x60]
000000000017986c	ldp	x20, x19, [sp, #0x50]
0000000000179870	ldp	x22, x21, [sp, #0x40]
0000000000179874	add	sp, sp, #0x70
0000000000179878	ret
000000000017987c	mov	x19, x0
0000000000179880	ldrsb	w8, [sp, #0x17]
0000000000179884	tbz	w8, #0x1f, 0x179890
0000000000179888	ldr	x0, [sp]
000000000017988c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000179890	mov	x0, x19
0000000000179894	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FNEActivation::GetNumberOfAllAvailableFeatures()`

- **符号原名**：`__ZN13FNEActivation31GetNumberOfAllAvailableFeaturesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：41 行

```asm
000000000017b684	sub	sp, sp, #0x30
000000000017b688	stp	x20, x19, [sp, #0x10]
000000000017b68c	stp	x29, x30, [sp, #0x20]
000000000017b690	add	x29, sp, #0x20
000000000017b694	mov	x19, x0
000000000017b698	str	xzr, [sp, #0x8]
000000000017b69c	ldr	x0, [x0, #0x10]
000000000017b6a0	ldr	x2, [x19, #0x18]
000000000017b6a4	add	x1, sp, #0x8
000000000017b6a8	bl	_FlcGetFeatureCollection
000000000017b6ac	cbz	w0, 0x17b6f4
000000000017b6b0	str	wzr, [sp, #0x4]
000000000017b6b4	ldr	x0, [sp, #0x8]
000000000017b6b8	ldr	x2, [x19, #0x18]
000000000017b6bc	add	x1, sp, #0x4
000000000017b6c0	bl	_FlcFeatureCollectionSize
000000000017b6c4	ldr	x1, [x19, #0x18]
000000000017b6c8	cbz	w0, 0x17b704
000000000017b6cc	add	x0, sp, #0x8
000000000017b6d0	bl	_FlcFeatureCollectionDelete
000000000017b6d4	cbnz	w0, 0x17b6ec
000000000017b6d8	ldr	x1, [x19, #0x18]
000000000017b6dc	adrp	x0, 1184 ; 0x61b000
000000000017b6e0	add	x0, x0, #0x40a ; literal pool for: "deleting feature collection"
000000000017b6e4	mov	w2, #0x3
000000000017b6e8	bl	__Z18DisplayErrorStringPKcP8flcError22FNEDisplayMessageLevel
000000000017b6ec	ldr	w0, [sp, #0x4]
000000000017b6f0	b	0x17b718
000000000017b6f4	ldr	x1, [x19, #0x18]
000000000017b6f8	adrp	x0, 1184 ; 0x61b000
000000000017b6fc	add	x0, x0, #0x3d3 ; literal pool for: "getting feature collection"
000000000017b700	b	0x17b70c
000000000017b704	adrp	x0, 1184 ; 0x61b000
000000000017b708	add	x0, x0, #0x426 ; literal pool for: "getting feature collection size"
000000000017b70c	mov	w2, #0x3
000000000017b710	bl	__Z18DisplayErrorStringPKcP8flcError22FNEDisplayMessageLevel
000000000017b714	mov	x0, #0x0
000000000017b718	ldp	x29, x30, [sp, #0x20]
000000000017b71c	ldp	x20, x19, [sp, #0x10]
000000000017b720	add	sp, sp, #0x30
000000000017b724	ret
```

### `FNEActivation::~FNEActivation()`

- **符号原名**：`__ZN13FNEActivationD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：26 行

```asm
0000000000179530	stp	x20, x19, [sp, #-0x20]!
0000000000179534	stp	x29, x30, [sp, #0x10]
0000000000179538	add	x29, sp, #0x10
000000000017953c	mov	x19, x0
0000000000179540	adrp	x8, 1294 ; 0x687000
0000000000179544	add	x8, x8, #0x298
0000000000179548	str	x8, [x0]
000000000017954c	ldr	x0, [x0, #0x28]
0000000000179550	cbz	x0, 0x179558
0000000000179554	bl	_FlcMemoryFree
0000000000179558	ldr	x0, [x19, #0x38]
000000000017955c	cbz	x0, 0x179574
0000000000179560	ldrb	w8, [x19, #0x34]
0000000000179564	cbz	w8, 0x179570
0000000000179568	bl	0x575d4c ; symbol stub for: _free
000000000017956c	b	0x179574
0000000000179570	bl	_FlcMemoryFree
0000000000179574	add	x0, x19, #0x10
0000000000179578	add	x1, x19, #0x20
000000000017957c	add	x2, x19, #0x18
0000000000179580	bl	__ZL8sCleanupPP12flcLicensingPPcPP8flcError
0000000000179584	mov	x0, x19
0000000000179588	ldp	x29, x30, [sp, #0x10]
000000000017958c	ldp	x20, x19, [sp], #0x20
0000000000179590	ret
0000000000179594	bl	___clang_call_terminate
```

### `FNEActivation::~FNEActivation()`

- **符号原名**：`__ZN13FNEActivationD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000017959c	stp	x29, x30, [sp, #-0x10]!
00000000001795a0	mov	x29, sp
00000000001795a4	bl	__ZN13FNEActivationD2Ev
00000000001795a8	ldp	x29, x30, [sp], #0x10
00000000001795ac	b	0x5759a4 ; symbol stub for: __ZdlPv
```


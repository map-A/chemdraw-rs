# 类反汇编规范：`UserCacheMac`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UserCacheMac::UserCacheMac(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 8 | Medium |
| `UserCacheMac::UserCacheMac(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 8 | Medium |
| `UserCacheMac::GetRelativeCacheDirectory() const` | 207 | Complex |
| `UserCacheMac::~UserCacheMac()` | 1 | Trivial/Inline |
| `UserCacheMac::~UserCacheMac()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UserCacheMac::GetRelativeCacheDirectory() const`

- **符号原名**：`__ZNK12UserCacheMac25GetRelativeCacheDirectoryEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：207 行

```asm
0000000000448a8c	sub	sp, sp, #0x160
0000000000448a90	stp	x28, x27, [sp, #0x100]
0000000000448a94	stp	x26, x25, [sp, #0x110]
0000000000448a98	stp	x24, x23, [sp, #0x120]
0000000000448a9c	stp	x22, x21, [sp, #0x130]
0000000000448aa0	stp	x20, x19, [sp, #0x140]
0000000000448aa4	stp	x29, x30, [sp, #0x150]
0000000000448aa8	add	x29, sp, #0x150
0000000000448aac	mov	x21, x0
0000000000448ab0	mov	x20, x8
0000000000448ab4	adrp	x8, 562 ; 0x67a000
0000000000448ab8	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000448abc	ldr	x8, [x8]
0000000000448ac0	stur	x8, [x29, #-0x60]
0000000000448ac4	mov	w0, #0xd
0000000000448ac8	mov	w1, #0x1
0000000000448acc	mov	w2, #0x1
0000000000448ad0	bl	0x5730ac ; symbol stub for: _NSSearchPathForDirectoriesInDomains
0000000000448ad4	mov	x29, x29
0000000000448ad8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000448adc	movi.2d	v0, #0000000000000000
0000000000448ae0	stp	q0, q0, [sp, #0x30]
0000000000448ae4	stp	q0, q0, [sp, #0x50]
0000000000448ae8	bl	0x575fe0 ; symbol stub for: _objc_retain
0000000000448aec	mov	x19, x0
0000000000448af0	add	x2, sp, #0x30
0000000000448af4	add	x3, sp, #0x70
0000000000448af8	mov	w4, #0x10
0000000000448afc	bl	"_objc_msgSend$countByEnumeratingWithState:objects:count:"
0000000000448b00	mov	x23, x0
0000000000448b04	stp	x20, x21, [sp, #0x8]
0000000000448b08	cbz	x0, 0x448bec
0000000000448b0c	ldr	x8, [sp, #0x40]
0000000000448b10	ldr	x27, [x8]
0000000000448b14	adrp	x28, 640 ; 0x6c8000
0000000000448b18	adrp	x20, 640 ; 0x6c8000
0000000000448b1c	mov	x21, #0x0
0000000000448b20	ldr	x8, [sp, #0x40]
0000000000448b24	ldr	x8, [x8]
0000000000448b28	cmp	x8, x27
0000000000448b2c	b.eq	0x448b38
0000000000448b30	mov	x0, x19
0000000000448b34	bl	0x575f5c ; symbol stub for: _objc_enumerationMutation
0000000000448b38	ldr	x8, [sp, #0x38]
0000000000448b3c	ldr	x22, [x8, x21, lsl #3]
0000000000448b40	ldr	x0, [x28, #0x808]
0000000000448b44	bl	_objc_msgSend$mainBundle
0000000000448b48	mov	x29, x29
0000000000448b4c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000448b50	mov	x25, x0
0000000000448b54	bl	_objc_msgSend$bundleIdentifier
0000000000448b58	mov	x29, x29
0000000000448b5c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000448b60	mov	x24, x0
0000000000448b64	mov	x0, x25
0000000000448b68	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000448b6c	mov	x0, x22
0000000000448b70	mov	x2, x24
0000000000448b74	bl	"_objc_msgSend$stringByAppendingPathComponent:"
0000000000448b78	mov	x29, x29
0000000000448b7c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000448b80	mov	x22, x0
0000000000448b84	ldr	x0, [x20, #0x798]
0000000000448b88	mov	x2, x22
0000000000448b8c	bl	"_objc_msgSend$fileURLWithPath:"
0000000000448b90	mov	x29, x29
0000000000448b94	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000448b98	mov	x25, x0
0000000000448b9c	mov	x2, #0x0
0000000000448ba0	bl	"_objc_msgSend$checkResourceIsReachableAndReturnError:"
0000000000448ba4	mov	x26, x0
0000000000448ba8	mov	x0, x25
0000000000448bac	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000448bb0	tbnz	w26, #0x0, 0x448bf8
0000000000448bb4	mov	x0, x22
0000000000448bb8	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000448bbc	mov	x0, x24
0000000000448bc0	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000448bc4	add	x21, x21, #0x1
0000000000448bc8	cmp	x23, x21
0000000000448bcc	b.ne	0x448b20
0000000000448bd0	add	x2, sp, #0x30
0000000000448bd4	add	x3, sp, #0x70
0000000000448bd8	mov	x0, x19
0000000000448bdc	mov	w4, #0x10
0000000000448be0	bl	"_objc_msgSend$countByEnumeratingWithState:objects:count:"
0000000000448be4	mov	x23, x0
0000000000448be8	cbnz	x0, 0x448b1c
0000000000448bec	mov	x0, x19
0000000000448bf0	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000448bf4	b	0x448cd4
0000000000448bf8	mov	x0, x24
0000000000448bfc	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000448c00	mov	x0, x19
0000000000448c04	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000448c08	cbz	x22, 0x448cd4
0000000000448c0c	adrp	x8, 640 ; 0x6c8000
0000000000448c10	ldr	x0, [x8, #0x778] ; Objc class ref: bad class ref
0000000000448c14	ldr	x8, [sp, #0x10]
0000000000448c18	add	x2, x8, #0x8
0000000000448c1c	bl	"_objc_msgSend$stringWithStdUTF8String:"
0000000000448c20	mov	x29, x29
0000000000448c24	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000448c28	mov	x23, x0
0000000000448c2c	mov	x0, x22
0000000000448c30	mov	x2, x23
0000000000448c34	bl	"_objc_msgSend$stringByAppendingPathComponent:"
0000000000448c38	mov	x29, x29
0000000000448c3c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000448c40	mov	x21, x0
0000000000448c44	mov	x0, x23
0000000000448c48	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000448c4c	cbz	x21, 0x448c60
0000000000448c50	add	x8, sp, #0x18
0000000000448c54	mov	x0, x21
0000000000448c58	bl	_objc_msgSend$unicodeString
0000000000448c5c	b	0x448c68
0000000000448c60	stp	xzr, xzr, [sp, #0x18]
0000000000448c64	str	xzr, [sp, #0x28]
0000000000448c68	add	x0, sp, #0x18
0000000000448c6c	ldr	x8, [sp, #0x8]
0000000000448c70	bl	__ZN13FileReference7SCreateENSt3__112basic_stringIDsNS0_11char_traitsIDsEENS0_9allocatorIDsEEEE
0000000000448c74	ldrsb	w8, [sp, #0x2f]
0000000000448c78	tbz	w8, #0x1f, 0x448c84
0000000000448c7c	ldr	x0, [sp, #0x18]
0000000000448c80	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000448c84	mov	x0, x21
0000000000448c88	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000448c8c	mov	x0, x19
0000000000448c90	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000448c94	mov	x0, x22
0000000000448c98	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000448c9c	ldur	x8, [x29, #-0x60]
0000000000448ca0	adrp	x9, 562 ; 0x67a000
0000000000448ca4	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000448ca8	ldr	x9, [x9]
0000000000448cac	cmp	x9, x8
0000000000448cb0	b.ne	0x448d08
0000000000448cb4	ldp	x29, x30, [sp, #0x150]
0000000000448cb8	ldp	x20, x19, [sp, #0x140]
0000000000448cbc	ldp	x22, x21, [sp, #0x130]
0000000000448cc0	ldp	x24, x23, [sp, #0x120]
0000000000448cc4	ldp	x26, x25, [sp, #0x110]
0000000000448cc8	ldp	x28, x27, [sp, #0x100]
0000000000448ccc	add	sp, sp, #0x160
0000000000448cd0	ret
0000000000448cd4	mov	w0, #0x10
0000000000448cd8	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000448cdc	mov	x21, x0
0000000000448ce0	adrp	x1, 491 ; 0x633000
0000000000448ce4	add	x1, x1, #0xce5 ; literal pool for: "No application cache found"
0000000000448ce8	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000448cec	adrp	x1, 562 ; 0x67a000
0000000000448cf0	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
0000000000448cf4	adrp	x2, 562 ; 0x67a000
0000000000448cf8	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000448cfc	mov	x0, x21
0000000000448d00	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000448d04	brk	#0x1
0000000000448d08	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
0000000000448d0c	mov	x20, x0
0000000000448d10	b	0x448d2c
0000000000448d14	b	0x448d84
0000000000448d18	mov	x20, x0
0000000000448d1c	ldrsb	w8, [sp, #0x2f]
0000000000448d20	tbz	w8, #0x1f, 0x448d2c
0000000000448d24	ldr	x0, [sp, #0x18]
0000000000448d28	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000448d2c	mov	x0, x21
0000000000448d30	b	0x448d3c
0000000000448d34	mov	x20, x0
0000000000448d38	mov	x0, x23
0000000000448d3c	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000448d40	b	0x448d48
0000000000448d44	mov	x20, x0
0000000000448d48	mov	x0, x22
0000000000448d4c	b	0x448db4
0000000000448d50	b	0x448d84
0000000000448d54	mov	x20, x0
0000000000448d58	b	0x448db8
0000000000448d5c	mov	x20, x0
0000000000448d60	mov	x0, x21
0000000000448d64	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000448d68	b	0x448db8
0000000000448d6c	b	0x448d84
0000000000448d70	mov	x20, x0
0000000000448d74	mov	x0, x25
0000000000448d78	b	0x448dac
0000000000448d7c	mov	x20, x0
0000000000448d80	b	0x448da0
0000000000448d84	mov	x20, x0
0000000000448d88	b	0x448db0
0000000000448d8c	mov	x20, x0
0000000000448d90	b	0x448da8
0000000000448d94	mov	x20, x0
0000000000448d98	mov	x0, x25
0000000000448d9c	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000448da0	mov	x0, x22
0000000000448da4	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000448da8	mov	x0, x24
0000000000448dac	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000448db0	mov	x0, x19
0000000000448db4	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000448db8	mov	x0, x19
0000000000448dbc	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000448dc0	mov	x0, x20
0000000000448dc4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UserCacheMac::UserCacheMac(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN12UserCacheMacC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
0000000000448a4c	stp	x29, x30, [sp, #-0x10]!
0000000000448a50	mov	x29, sp
0000000000448a54	bl	__ZN13UserCacheBaseC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000448a58	adrp	x8, 608 ; 0x6a8000
0000000000448a5c	add	x8, x8, #0x568
0000000000448a60	str	x8, [x0]
0000000000448a64	ldp	x29, x30, [sp], #0x10
0000000000448a68	ret
```

### `UserCacheMac::UserCacheMac(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN12UserCacheMacC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
0000000000448a6c	stp	x29, x30, [sp, #-0x10]!
0000000000448a70	mov	x29, sp
0000000000448a74	bl	__ZN13UserCacheBaseC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000448a78	adrp	x8, 608 ; 0x6a8000
0000000000448a7c	add	x8, x8, #0x568
0000000000448a80	str	x8, [x0]
0000000000448a84	ldp	x29, x30, [sp], #0x10
0000000000448a88	ret
```

### `UserCacheMac::~UserCacheMac()`

- **符号原名**：`__ZN12UserCacheMacD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000448dcc	stp	x29, x30, [sp, #-0x10]!
0000000000448dd0	mov	x29, sp
0000000000448dd4	bl	__ZN13UserCacheBaseD2Ev
0000000000448dd8	ldp	x29, x30, [sp], #0x10
0000000000448ddc	b	0x5759a4 ; symbol stub for: __ZdlPv
```


# 类反汇编规范：`URL`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：24

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `URL::URL(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 77 | Complex |
| `URL::URL(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `URL::URL(NSURLComponents const*)` | 19 | Medium |
| `URL::URL(NSURLComponents const*)` | 19 | Medium |
| `URL::URL(URL const&)` | 19 | Medium |
| `URL::URL(URL const&)` | 19 | Medium |
| `URL::GetString() const` | 25 | Medium |
| `URL::GetScheme() const` | 37 | Complex |
| `URL::GetResourceLocator() const` | 56 | Complex |
| `URL::GetHostName() const` | 42 | Complex |
| `URL::GetPort() const` | 21 | Medium |
| `URL::GetPath() const` | 42 | Complex |
| `URL::GetLastPathComponent() const` | 52 | Complex |
| `URL::GetPathExtension() const` | 52 | Complex |
| `URL::GetName() const` | 59 | Complex |
| `URL::GetQueryString() const` | 42 | Complex |
| `URL::GetFragment() const` | 42 | Complex |
| `URL::GetNSURL() const` | 2 | Trivial/Inline |
| `URL::OpenInBrowser() const` | 35 | Complex |
| `URL::operator=(URL const&)` | 14 | Medium |
| `URL::URLWithRelativePath(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 235 | Complex |
| `URL::URLWithQuery(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 118 | Complex |
| `URL::~URL()` | 10 | Medium |
| `URL::~URL()` | 11 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `URL::URLWithRelativePath(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK3URL19URLWithRelativePathERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：235 行

```asm
000000000001295c	stp	x28, x27, [sp, #-0x60]!
0000000000012960	stp	x26, x25, [sp, #0x10]
0000000000012964	stp	x24, x23, [sp, #0x20]
0000000000012968	stp	x22, x21, [sp, #0x30]
000000000001296c	stp	x20, x19, [sp, #0x40]
0000000000012970	stp	x29, x30, [sp, #0x50]
0000000000012974	add	x29, sp, #0x50
0000000000012978	mov	x24, x0
000000000001297c	mov	x23, x8
0000000000012980	adrp	x8, 2510 ; 0x9e0000
0000000000012984	ldr	x0, [x8, #0x220] ; Objc class ref: bad class ref
0000000000012988	mov	x2, x1
000000000001298c	bl	"_objc_msgSend$stringWithStdUTF8String:"
0000000000012990	mov	x29, x29
0000000000012994	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000012998	mov	x19, x0
000000000001299c	adrp	x27, 2510 ; 0x9e0000
00000000000129a0	ldr	x0, [x27, #0x218] ; Objc class ref: bad class ref
00000000000129a4	mov	x22, #0x0
00000000000129a8	mov	x2, x19
00000000000129ac	bl	"_objc_msgSend$componentsWithString:"
00000000000129b0	mov	x29, x29
00000000000129b4	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000000129b8	mov	x21, x0
00000000000129bc	cbz	x0, 0x129fc
00000000000129c0	mov	x22, x21
00000000000129c4	mov	x0, x21
00000000000129c8	bl	_objc_msgSend$scheme
00000000000129cc	mov	x29, x29
00000000000129d0	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000000129d4	mov	x20, x0
00000000000129d8	bl	0x88970c ; symbol stub for: _objc_release
00000000000129dc	cbz	x20, 0x129fc
00000000000129e0	adrp	x8, 2451 ; 0x9a5000
00000000000129e4	add	x8, x8, #0x598
00000000000129e8	str	x8, [x23]
00000000000129ec	mov	x0, x21
00000000000129f0	bl	_objc_msgSend$copy
00000000000129f4	str	x0, [x23, #0x8]
00000000000129f8	b	0x12b44
00000000000129fc	ldr	x0, [x24, #0x8]
0000000000012a00	bl	_objc_msgSend$URL
0000000000012a04	mov	x29, x29
0000000000012a08	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000012a0c	mov	x20, x0
0000000000012a10	mov	x22, #0x0
0000000000012a14	bl	_objc_msgSend$isFileURL
0000000000012a18	adrp	x8, 2510 ; 0x9e0000
0000000000012a1c	ldr	x25, [x8, #0x230] ; Objc class ref: bad class ref
0000000000012a20	cbz	w0, 0x12a90
0000000000012a24	ldr	x0, [x24, #0x8]
0000000000012a28	mov	x22, #0x0
0000000000012a2c	bl	_objc_msgSend$path
0000000000012a30	mov	x29, x29
0000000000012a34	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000012a38	mov	x26, x0
0000000000012a3c	mov	x0, x25
0000000000012a40	mov	x2, x26
0000000000012a44	mov	w3, #0x1
0000000000012a48	bl	"_objc_msgSend$fileURLWithPath:isDirectory:"
0000000000012a4c	mov	x29, x29
0000000000012a50	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000012a54	mov	x24, x0
0000000000012a58	mov	x0, x20
0000000000012a5c	bl	0x88970c ; symbol stub for: _objc_release
0000000000012a60	mov	x0, x26
0000000000012a64	bl	0x88970c ; symbol stub for: _objc_release
0000000000012a68	mov	x22, #0x0
0000000000012a6c	mov	x20, x24
0000000000012a70	mov	x0, x24
0000000000012a74	mov	x2, x19
0000000000012a78	bl	"_objc_msgSend$URLByAppendingPathComponent:"
0000000000012a7c	mov	x29, x29
0000000000012a80	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000012a84	mov	x22, x0
0000000000012a88	mov	x20, x24
0000000000012a8c	b	0x12ab0
0000000000012a90	mov	x22, #0x0
0000000000012a94	mov	x0, x25
0000000000012a98	mov	x2, x19
0000000000012a9c	mov	x3, x20
0000000000012aa0	bl	"_objc_msgSend$URLWithString:relativeToURL:"
0000000000012aa4	mov	x29, x29
0000000000012aa8	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000012aac	mov	x22, x0
0000000000012ab0	ldr	x24, [x27, #0x218]
0000000000012ab4	mov	x0, x22
0000000000012ab8	bl	_objc_msgSend$URLByStandardizingPath
0000000000012abc	mov	x29, x29
0000000000012ac0	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000012ac4	mov	x25, x0
0000000000012ac8	mov	x0, x24
0000000000012acc	mov	x2, x25
0000000000012ad0	mov	w3, #0x1
0000000000012ad4	bl	"_objc_msgSend$componentsWithURL:resolvingAgainstBaseURL:"
0000000000012ad8	mov	x29, x29
0000000000012adc	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000012ae0	mov	x24, x0
0000000000012ae4	mov	x0, x21
0000000000012ae8	bl	0x88970c ; symbol stub for: _objc_release
0000000000012aec	mov	x0, x25
0000000000012af0	bl	0x88970c ; symbol stub for: _objc_release
0000000000012af4	cbz	x24, 0x12b6c
0000000000012af8	mov	x21, x24
0000000000012afc	mov	x0, x24
0000000000012b00	bl	_objc_msgSend$scheme
0000000000012b04	mov	x29, x29
0000000000012b08	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000012b0c	mov	x25, x0
0000000000012b10	bl	0x88970c ; symbol stub for: _objc_release
0000000000012b14	cbz	x25, 0x12ba4
0000000000012b18	adrp	x8, 2451 ; 0x9a5000
0000000000012b1c	add	x8, x8, #0x598
0000000000012b20	str	x8, [x23]
0000000000012b24	mov	x0, x24
0000000000012b28	bl	_objc_msgSend$copy
0000000000012b2c	str	x0, [x23, #0x8]
0000000000012b30	mov	x0, x22
0000000000012b34	bl	0x88970c ; symbol stub for: _objc_release
0000000000012b38	mov	x0, x20
0000000000012b3c	bl	0x88970c ; symbol stub for: _objc_release
0000000000012b40	mov	x21, x24
0000000000012b44	mov	x0, x21
0000000000012b48	bl	0x88970c ; symbol stub for: _objc_release
0000000000012b4c	mov	x0, x19
0000000000012b50	ldp	x29, x30, [sp, #0x50]
0000000000012b54	ldp	x20, x19, [sp, #0x40]
0000000000012b58	ldp	x22, x21, [sp, #0x30]
0000000000012b5c	ldp	x24, x23, [sp, #0x20]
0000000000012b60	ldp	x26, x25, [sp, #0x10]
0000000000012b64	ldp	x28, x27, [sp], #0x60
0000000000012b68	b	0x88970c ; symbol stub for: _objc_release
0000000000012b6c	mov	w0, #0x10
0000000000012b70	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000012b74	mov	x23, x0
0000000000012b78	adrp	x1, 2307 ; 0x915000
0000000000012b7c	add	x1, x1, #0x59a ; literal pool for: "Could not extract URL components"
0000000000012b80	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000012b84	mov	x21, #0x0
0000000000012b88	adrp	x1, 2450 ; 0x9a4000
0000000000012b8c	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
0000000000012b90	adrp	x2, 2450 ; 0x9a4000
0000000000012b94	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000012b98	mov	x0, x23
0000000000012b9c	bl	0x889334 ; symbol stub for: ___cxa_throw
0000000000012ba0	b	0x12ca0
0000000000012ba4	mov	x21, x24
0000000000012ba8	mov	w0, #0x10
0000000000012bac	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000012bb0	mov	x23, x0
0000000000012bb4	adrp	x1, 2307 ; 0x915000
0000000000012bb8	add	x1, x1, #0x5bb ; literal pool for: "Could not determine URL scheme"
0000000000012bbc	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000012bc0	adrp	x1, 2450 ; 0x9a4000
0000000000012bc4	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
0000000000012bc8	adrp	x2, 2450 ; 0x9a4000
0000000000012bcc	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000012bd0	mov	x0, x23
0000000000012bd4	bl	0x889334 ; symbol stub for: ___cxa_throw
0000000000012bd8	b	0x12ca0
0000000000012bdc	mov	x24, x0
0000000000012be0	mov	x0, x23
0000000000012be4	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
0000000000012be8	b	0x12ce0
0000000000012bec	mov	x24, x0
0000000000012bf0	mov	x0, x23
0000000000012bf4	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
0000000000012bf8	mov	x21, #0x0
0000000000012bfc	b	0x12ce0
0000000000012c00	mov	x24, x0
0000000000012c04	mov	x0, x26
0000000000012c08	bl	0x88970c ; symbol stub for: _objc_release
0000000000012c0c	mov	x22, #0x0
0000000000012c10	b	0x12ce0
0000000000012c14	mov	x24, x0
0000000000012c18	mov	x0, x23
0000000000012c1c	bl	__ZN7URLBaseD2Ev
0000000000012c20	b	0x12cf0
0000000000012c24	mov	x21, x24
0000000000012c28	mov	x24, x0
0000000000012c2c	mov	x0, x23
0000000000012c30	bl	__ZN7URLBaseD2Ev
0000000000012c34	b	0x12ce0
0000000000012c38	mov	x23, x1
0000000000012c3c	mov	x24, x0
0000000000012c40	mov	x0, x25
0000000000012c44	bl	0x88970c ; symbol stub for: _objc_release
0000000000012c48	b	0x12c54
0000000000012c4c	mov	x23, x1
0000000000012c50	mov	x24, x0
0000000000012c54	cmp	w23, #0x1
0000000000012c58	b.ne	0x12ce0
0000000000012c5c	mov	x0, x24
0000000000012c60	bl	0x8896f4 ; symbol stub for: _objc_begin_catch
0000000000012c64	mov	x29, x29
0000000000012c68	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000012c6c	mov	x23, x0
0000000000012c70	mov	w0, #0x10
0000000000012c74	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000012c78	mov	x25, x0
0000000000012c7c	adrp	x1, 2307 ; 0x915000
0000000000012c80	add	x1, x1, #0x59a ; literal pool for: "Could not extract URL components"
0000000000012c84	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000012c88	adrp	x1, 2450 ; 0x9a4000
0000000000012c8c	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
0000000000012c90	adrp	x2, 2450 ; 0x9a4000
0000000000012c94	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000012c98	mov	x0, x25
0000000000012c9c	bl	0x889334 ; symbol stub for: ___cxa_throw
0000000000012ca0	brk	#0x1
0000000000012ca4	mov	x24, x0
0000000000012ca8	b	0x12cb8
0000000000012cac	mov	x24, x0
0000000000012cb0	mov	x0, x25
0000000000012cb4	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
0000000000012cb8	mov	x0, x23
0000000000012cbc	bl	0x88970c ; symbol stub for: _objc_release
0000000000012cc0	bl	0x889700 ; symbol stub for: _objc_end_catch
0000000000012cc4	b	0x12ce0
0000000000012cc8	mov	x24, x0
0000000000012ccc	b	0x12cf0
0000000000012cd0	mov	x24, x0
0000000000012cd4	mov	x21, x22
0000000000012cd8	b	0x12cf0
0000000000012cdc	mov	x24, x0
0000000000012ce0	mov	x0, x22
0000000000012ce4	bl	0x88970c ; symbol stub for: _objc_release
0000000000012ce8	mov	x0, x20
0000000000012cec	bl	0x88970c ; symbol stub for: _objc_release
0000000000012cf0	mov	x0, x21
0000000000012cf4	bl	0x88970c ; symbol stub for: _objc_release
0000000000012cf8	mov	x0, x19
0000000000012cfc	bl	0x88970c ; symbol stub for: _objc_release
0000000000012d00	mov	x0, x24
0000000000012d04	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `URL::URLWithQuery(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK3URL12URLWithQueryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：118 行

```asm
0000000000012d08	stp	x26, x25, [sp, #-0x50]!
0000000000012d0c	stp	x24, x23, [sp, #0x10]
0000000000012d10	stp	x22, x21, [sp, #0x20]
0000000000012d14	stp	x20, x19, [sp, #0x30]
0000000000012d18	stp	x29, x30, [sp, #0x40]
0000000000012d1c	add	x29, sp, #0x40
0000000000012d20	mov	x21, x2
0000000000012d24	mov	x20, x1
0000000000012d28	mov	x23, x8
0000000000012d2c	ldr	x0, [x0, #0x8]
0000000000012d30	bl	_objc_msgSend$copy
0000000000012d34	mov	x19, x0
0000000000012d38	adrp	x22, 2510 ; 0x9e0000
0000000000012d3c	ldr	x0, [x22, #0x220] ; Objc class ref: bad class ref
0000000000012d40	mov	x2, x20
0000000000012d44	bl	"_objc_msgSend$stringWithStdUTF8String:"
0000000000012d48	mov	x29, x29
0000000000012d4c	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000012d50	mov	x20, x0
0000000000012d54	ldr	x0, [x22, #0x220]
0000000000012d58	mov	x2, x21
0000000000012d5c	bl	"_objc_msgSend$stringWithStdUTF8String:"
0000000000012d60	mov	x29, x29
0000000000012d64	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000012d68	mov	x21, x0
0000000000012d6c	adrp	x8, 2510 ; 0x9e0000
0000000000012d70	ldr	x0, [x8, #0x238] ; Objc class ref: bad class ref
0000000000012d74	mov	x2, x20
0000000000012d78	mov	x3, x21
0000000000012d7c	bl	"_objc_msgSend$queryItemWithName:value:"
0000000000012d80	mov	x29, x29
0000000000012d84	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000012d88	mov	x22, x0
0000000000012d8c	mov	x0, x19
0000000000012d90	bl	_objc_msgSend$queryItems
0000000000012d94	mov	x29, x29
0000000000012d98	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000012d9c	mov	x24, x0
0000000000012da0	bl	0x88970c ; symbol stub for: _objc_release
0000000000012da4	cbz	x24, 0x12de8
0000000000012da8	mov	x0, x19
0000000000012dac	bl	_objc_msgSend$queryItems
0000000000012db0	mov	x29, x29
0000000000012db4	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000012db8	mov	x25, x0
0000000000012dbc	mov	x2, x22
0000000000012dc0	bl	"_objc_msgSend$arrayByAddingObject:"
0000000000012dc4	mov	x29, x29
0000000000012dc8	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000012dcc	mov	x24, x0
0000000000012dd0	mov	x0, x19
0000000000012dd4	mov	x2, x24
0000000000012dd8	bl	"_objc_msgSend$setQueryItems:"
0000000000012ddc	mov	x0, x24
0000000000012de0	bl	0x88970c ; symbol stub for: _objc_release
0000000000012de4	b	0x12e10
0000000000012de8	adrp	x8, 2510 ; 0x9e0000
0000000000012dec	ldr	x0, [x8, #0x240] ; Objc class ref: bad class ref
0000000000012df0	mov	x2, x22
0000000000012df4	bl	"_objc_msgSend$arrayWithObject:"
0000000000012df8	mov	x29, x29
0000000000012dfc	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000012e00	mov	x25, x0
0000000000012e04	mov	x0, x19
0000000000012e08	mov	x2, x25
0000000000012e0c	bl	"_objc_msgSend$setQueryItems:"
0000000000012e10	mov	x0, x25
0000000000012e14	bl	0x88970c ; symbol stub for: _objc_release
0000000000012e18	adrp	x8, 2451 ; 0x9a5000
0000000000012e1c	add	x8, x8, #0x598
0000000000012e20	str	x8, [x23]
0000000000012e24	mov	x0, x19
0000000000012e28	bl	_objc_msgSend$copy
0000000000012e2c	str	x0, [x23, #0x8]
0000000000012e30	mov	x0, x22
0000000000012e34	bl	0x88970c ; symbol stub for: _objc_release
0000000000012e38	mov	x0, x21
0000000000012e3c	bl	0x88970c ; symbol stub for: _objc_release
0000000000012e40	mov	x0, x20
0000000000012e44	bl	0x88970c ; symbol stub for: _objc_release
0000000000012e48	mov	x0, x19
0000000000012e4c	ldp	x29, x30, [sp, #0x40]
0000000000012e50	ldp	x20, x19, [sp, #0x30]
0000000000012e54	ldp	x22, x21, [sp, #0x20]
0000000000012e58	ldp	x24, x23, [sp, #0x10]
0000000000012e5c	ldp	x26, x25, [sp], #0x50
0000000000012e60	b	0x88970c ; symbol stub for: _objc_release
0000000000012e64	b	0x12e7c
0000000000012e68	mov	x1, x24
0000000000012e6c	mov	x24, x0
0000000000012e70	mov	x0, x1
0000000000012e74	bl	0x88970c ; symbol stub for: _objc_release
0000000000012e78	b	0x12e80
0000000000012e7c	mov	x24, x0
0000000000012e80	mov	x0, x25
0000000000012e84	bl	0x88970c ; symbol stub for: _objc_release
0000000000012e88	b	0x12eb8
0000000000012e8c	mov	x24, x0
0000000000012e90	mov	x0, x23
0000000000012e94	bl	__ZN7URLBaseD2Ev
0000000000012e98	b	0x12eb8
0000000000012e9c	mov	x24, x0
0000000000012ea0	b	0x12ec0
0000000000012ea4	mov	x24, x0
0000000000012ea8	b	0x12ec8
0000000000012eac	mov	x24, x0
0000000000012eb0	b	0x12ed0
0000000000012eb4	mov	x24, x0
0000000000012eb8	mov	x0, x22
0000000000012ebc	bl	0x88970c ; symbol stub for: _objc_release
0000000000012ec0	mov	x0, x21
0000000000012ec4	bl	0x88970c ; symbol stub for: _objc_release
0000000000012ec8	mov	x0, x20
0000000000012ecc	bl	0x88970c ; symbol stub for: _objc_release
0000000000012ed0	mov	x0, x19
0000000000012ed4	bl	0x88970c ; symbol stub for: _objc_release
0000000000012ed8	mov	x0, x24
0000000000012edc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `URL::URL(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN3URLC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：77 行

```asm
0000000000011ed0	stp	x22, x21, [sp, #-0x30]!
0000000000011ed4	stp	x20, x19, [sp, #0x10]
0000000000011ed8	stp	x29, x30, [sp, #0x20]
0000000000011edc	add	x29, sp, #0x20
0000000000011ee0	mov	x19, x0
0000000000011ee4	adrp	x8, 2452 ; 0x9a5000
0000000000011ee8	add	x8, x8, #0x598
0000000000011eec	stp	x8, xzr, [x0]
0000000000011ef0	adrp	x8, 2511 ; 0x9e0000
0000000000011ef4	ldr	x21, [x8, #0x218] ; Objc class ref: bad class ref
0000000000011ef8	adrp	x8, 2511 ; 0x9e0000
0000000000011efc	ldr	x0, [x8, #0x220] ; Objc class ref: bad class ref
0000000000011f00	mov	x2, x1
0000000000011f04	bl	"_objc_msgSend$stringWithStdUTF8String:"
0000000000011f08	mov	x29, x29
0000000000011f0c	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000011f10	mov	x20, x0
0000000000011f14	mov	x0, x21
0000000000011f18	mov	x2, x20
0000000000011f1c	bl	"_objc_msgSend$componentsWithString:"
0000000000011f20	mov	x29, x29
0000000000011f24	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000011f28	ldr	x8, [x19, #0x8]
0000000000011f2c	str	x0, [x19, #0x8]
0000000000011f30	mov	x0, x8
0000000000011f34	bl	0x88970c ; symbol stub for: _objc_release
0000000000011f38	mov	x0, x20
0000000000011f3c	bl	0x88970c ; symbol stub for: _objc_release
0000000000011f40	ldr	x0, [x19, #0x8]
0000000000011f44	cbz	x0, 0x11f74
0000000000011f48	bl	_objc_msgSend$scheme
0000000000011f4c	mov	x29, x29
0000000000011f50	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000011f54	mov	x20, x0
0000000000011f58	bl	0x88970c ; symbol stub for: _objc_release
0000000000011f5c	cbz	x20, 0x11f90
0000000000011f60	mov	x0, x19
0000000000011f64	ldp	x29, x30, [sp, #0x20]
0000000000011f68	ldp	x20, x19, [sp, #0x10]
0000000000011f6c	ldp	x22, x21, [sp], #0x30
0000000000011f70	ret
0000000000011f74	mov	w0, #0x10
0000000000011f78	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000011f7c	mov	x20, x0
0000000000011f80	adrp	x1, 2308 ; 0x915000
0000000000011f84	add	x1, x1, #0x59a ; literal pool for: "Could not extract URL components"
0000000000011f88	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000011f8c	b	0x11fa8
0000000000011f90	mov	w0, #0x10
0000000000011f94	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000011f98	mov	x20, x0
0000000000011f9c	adrp	x1, 2308 ; 0x915000
0000000000011fa0	add	x1, x1, #0x5bb ; literal pool for: "Could not determine URL scheme"
0000000000011fa4	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000011fa8	adrp	x1, 2451 ; 0x9a4000
0000000000011fac	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
0000000000011fb0	adrp	x2, 2451 ; 0x9a4000
0000000000011fb4	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000011fb8	mov	x0, x20
0000000000011fbc	bl	0x889334 ; symbol stub for: ___cxa_throw
0000000000011fc0	brk	#0x1
0000000000011fc4	b	0x11fc8
0000000000011fc8	mov	x21, x0
0000000000011fcc	mov	x0, x20
0000000000011fd0	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
0000000000011fd4	b	0x11fec
0000000000011fd8	mov	x21, x0
0000000000011fdc	mov	x0, x20
0000000000011fe0	bl	0x88970c ; symbol stub for: _objc_release
0000000000011fe4	b	0x11fec
0000000000011fe8	mov	x21, x0
0000000000011fec	ldr	x0, [x19, #0x8]
0000000000011ff0	bl	0x88970c ; symbol stub for: _objc_release
0000000000011ff4	mov	x0, x19
0000000000011ff8	bl	__ZN7URLBaseD2Ev
0000000000011ffc	mov	x0, x21
0000000000012000	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `URL::GetName() const`

- **符号原名**：`__ZNK3URL7GetNameEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：59 行

```asm
0000000000012654	stp	x22, x21, [sp, #-0x30]!
0000000000012658	stp	x20, x19, [sp, #0x10]
000000000001265c	stp	x29, x30, [sp, #0x20]
0000000000012660	add	x29, sp, #0x20
0000000000012664	mov	x21, x0
0000000000012668	mov	x20, x8
000000000001266c	ldr	x0, [x0, #0x8]
0000000000012670	bl	_objc_msgSend$path
0000000000012674	mov	x29, x29
0000000000012678	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000001267c	mov	x19, x0
0000000000012680	bl	_objc_msgSend$lastPathComponent
0000000000012684	mov	x29, x29
0000000000012688	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000001268c	mov	x22, x0
0000000000012690	bl	0x88970c ; symbol stub for: _objc_release
0000000000012694	mov	x0, x19
0000000000012698	bl	0x88970c ; symbol stub for: _objc_release
000000000001269c	cbz	x22, 0x126d8
00000000000126a0	ldr	x0, [x21, #0x8]
00000000000126a4	bl	_objc_msgSend$path
00000000000126a8	mov	x29, x29
00000000000126ac	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000000126b0	mov	x19, x0
00000000000126b4	bl	_objc_msgSend$lastPathComponent
00000000000126b8	mov	x29, x29
00000000000126bc	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000000126c0	mov	x21, x0
00000000000126c4	cbz	x0, 0x126f4
00000000000126c8	mov	x8, x20
00000000000126cc	mov	x0, x21
00000000000126d0	bl	_objc_msgSend$stdUTF8String
00000000000126d4	b	0x126fc
00000000000126d8	adrp	x1, 2307 ; 0x915000
00000000000126dc	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000000126e0	mov	x0, x20
00000000000126e4	ldp	x29, x30, [sp, #0x20]
00000000000126e8	ldp	x20, x19, [sp, #0x10]
00000000000126ec	ldp	x22, x21, [sp], #0x30
00000000000126f0	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000126f4	stp	xzr, xzr, [x20]
00000000000126f8	str	xzr, [x20, #0x10]
00000000000126fc	mov	x0, x21
0000000000012700	bl	0x88970c ; symbol stub for: _objc_release
0000000000012704	mov	x0, x19
0000000000012708	ldp	x29, x30, [sp, #0x20]
000000000001270c	ldp	x20, x19, [sp, #0x10]
0000000000012710	ldp	x22, x21, [sp], #0x30
0000000000012714	b	0x88970c ; symbol stub for: _objc_release
0000000000012718	mov	x20, x0
000000000001271c	mov	x0, x21
0000000000012720	bl	0x88970c ; symbol stub for: _objc_release
0000000000012724	b	0x12730
0000000000012728	b	0x1272c
000000000001272c	mov	x20, x0
0000000000012730	mov	x0, x19
0000000000012734	bl	0x88970c ; symbol stub for: _objc_release
0000000000012738	mov	x0, x20
000000000001273c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `URL::GetResourceLocator() const`

- **符号原名**：`__ZNK3URL18GetResourceLocatorEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：56 行

```asm
0000000000012230	stp	x22, x21, [sp, #-0x30]!
0000000000012234	stp	x20, x19, [sp, #0x10]
0000000000012238	stp	x29, x30, [sp, #0x20]
000000000001223c	add	x29, sp, #0x20
0000000000012240	mov	x19, x0
0000000000012244	mov	x20, x8
0000000000012248	ldr	x0, [x0, #0x8]
000000000001224c	bl	_objc_msgSend$rangeOfScheme
0000000000012250	mov	x8, #0x7fffffffffffffff
0000000000012254	cmp	x0, x8
0000000000012258	b.ne	0x12274
000000000001225c	mov	x8, x20
0000000000012260	mov	x0, x19
0000000000012264	ldp	x29, x30, [sp, #0x20]
0000000000012268	ldp	x20, x19, [sp, #0x10]
000000000001226c	ldp	x22, x21, [sp], #0x30
0000000000012270	b	__ZNK3URL9GetStringEv
0000000000012274	mov	x21, x0
0000000000012278	mov	x22, x1
000000000001227c	ldr	x0, [x19, #0x8]
0000000000012280	bl	_objc_msgSend$string
0000000000012284	mov	x29, x29
0000000000012288	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000001228c	mov	x19, x0
0000000000012290	bl	_objc_msgSend$length
0000000000012294	add	x8, x22, x21
0000000000012298	add	x2, x8, #0x1
000000000001229c	sub	x3, x0, x2
00000000000122a0	mov	x0, x19
00000000000122a4	bl	"_objc_msgSend$substringWithRange:"
00000000000122a8	mov	x29, x29
00000000000122ac	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000000122b0	mov	x21, x0
00000000000122b4	cbz	x0, 0x122c8
00000000000122b8	mov	x8, x20
00000000000122bc	mov	x0, x21
00000000000122c0	bl	_objc_msgSend$stdUTF8String
00000000000122c4	b	0x122d0
00000000000122c8	stp	xzr, xzr, [x20]
00000000000122cc	str	xzr, [x20, #0x10]
00000000000122d0	mov	x0, x21
00000000000122d4	bl	0x88970c ; symbol stub for: _objc_release
00000000000122d8	mov	x0, x19
00000000000122dc	ldp	x29, x30, [sp, #0x20]
00000000000122e0	ldp	x20, x19, [sp, #0x10]
00000000000122e4	ldp	x22, x21, [sp], #0x30
00000000000122e8	b	0x88970c ; symbol stub for: _objc_release
00000000000122ec	mov	x20, x0
00000000000122f0	mov	x0, x21
00000000000122f4	bl	0x88970c ; symbol stub for: _objc_release
00000000000122f8	b	0x12300
00000000000122fc	mov	x20, x0
0000000000012300	mov	x0, x19
0000000000012304	bl	0x88970c ; symbol stub for: _objc_release
0000000000012308	mov	x0, x20
000000000001230c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `URL::GetLastPathComponent() const`

- **符号原名**：`__ZNK3URL20GetLastPathComponentEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：52 行

```asm
00000000000124b4	stp	x22, x21, [sp, #-0x30]!
00000000000124b8	stp	x20, x19, [sp, #0x10]
00000000000124bc	stp	x29, x30, [sp, #0x20]
00000000000124c0	add	x29, sp, #0x20
00000000000124c4	mov	x19, x0
00000000000124c8	mov	x20, x8
00000000000124cc	ldr	x0, [x0, #0x8]
00000000000124d0	bl	_objc_msgSend$percentEncodedPath
00000000000124d4	mov	x29, x29
00000000000124d8	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000000124dc	mov	x21, x0
00000000000124e0	bl	0x88970c ; symbol stub for: _objc_release
00000000000124e4	cbz	x21, 0x12520
00000000000124e8	ldr	x0, [x19, #0x8]
00000000000124ec	bl	_objc_msgSend$percentEncodedPath
00000000000124f0	mov	x29, x29
00000000000124f4	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000000124f8	mov	x19, x0
00000000000124fc	bl	_objc_msgSend$lastPathComponent
0000000000012500	mov	x29, x29
0000000000012504	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000012508	mov	x21, x0
000000000001250c	cbz	x0, 0x1253c
0000000000012510	mov	x8, x20
0000000000012514	mov	x0, x21
0000000000012518	bl	_objc_msgSend$stdUTF8String
000000000001251c	b	0x12544
0000000000012520	adrp	x1, 2307 ; 0x915000
0000000000012524	add	x1, x1, #0x2f9 ; literal pool for: ""
0000000000012528	mov	x0, x20
000000000001252c	ldp	x29, x30, [sp, #0x20]
0000000000012530	ldp	x20, x19, [sp, #0x10]
0000000000012534	ldp	x22, x21, [sp], #0x30
0000000000012538	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000001253c	stp	xzr, xzr, [x20]
0000000000012540	str	xzr, [x20, #0x10]
0000000000012544	mov	x0, x21
0000000000012548	bl	0x88970c ; symbol stub for: _objc_release
000000000001254c	mov	x0, x19
0000000000012550	ldp	x29, x30, [sp, #0x20]
0000000000012554	ldp	x20, x19, [sp, #0x10]
0000000000012558	ldp	x22, x21, [sp], #0x30
000000000001255c	b	0x88970c ; symbol stub for: _objc_release
0000000000012560	mov	x20, x0
0000000000012564	mov	x0, x21
0000000000012568	bl	0x88970c ; symbol stub for: _objc_release
000000000001256c	b	0x12574
0000000000012570	mov	x20, x0
0000000000012574	mov	x0, x19
0000000000012578	bl	0x88970c ; symbol stub for: _objc_release
000000000001257c	mov	x0, x20
0000000000012580	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `URL::GetPathExtension() const`

- **符号原名**：`__ZNK3URL16GetPathExtensionEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：52 行

```asm
0000000000012584	stp	x22, x21, [sp, #-0x30]!
0000000000012588	stp	x20, x19, [sp, #0x10]
000000000001258c	stp	x29, x30, [sp, #0x20]
0000000000012590	add	x29, sp, #0x20
0000000000012594	mov	x19, x0
0000000000012598	mov	x20, x8
000000000001259c	ldr	x0, [x0, #0x8]
00000000000125a0	bl	_objc_msgSend$percentEncodedPath
00000000000125a4	mov	x29, x29
00000000000125a8	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000000125ac	mov	x21, x0
00000000000125b0	bl	0x88970c ; symbol stub for: _objc_release
00000000000125b4	cbz	x21, 0x125f0
00000000000125b8	ldr	x0, [x19, #0x8]
00000000000125bc	bl	_objc_msgSend$percentEncodedPath
00000000000125c0	mov	x29, x29
00000000000125c4	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000000125c8	mov	x19, x0
00000000000125cc	bl	_objc_msgSend$pathExtension
00000000000125d0	mov	x29, x29
00000000000125d4	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000000125d8	mov	x21, x0
00000000000125dc	cbz	x0, 0x1260c
00000000000125e0	mov	x8, x20
00000000000125e4	mov	x0, x21
00000000000125e8	bl	_objc_msgSend$stdUTF8String
00000000000125ec	b	0x12614
00000000000125f0	adrp	x1, 2307 ; 0x915000
00000000000125f4	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000000125f8	mov	x0, x20
00000000000125fc	ldp	x29, x30, [sp, #0x20]
0000000000012600	ldp	x20, x19, [sp, #0x10]
0000000000012604	ldp	x22, x21, [sp], #0x30
0000000000012608	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000001260c	stp	xzr, xzr, [x20]
0000000000012610	str	xzr, [x20, #0x10]
0000000000012614	mov	x0, x21
0000000000012618	bl	0x88970c ; symbol stub for: _objc_release
000000000001261c	mov	x0, x19
0000000000012620	ldp	x29, x30, [sp, #0x20]
0000000000012624	ldp	x20, x19, [sp, #0x10]
0000000000012628	ldp	x22, x21, [sp], #0x30
000000000001262c	b	0x88970c ; symbol stub for: _objc_release
0000000000012630	mov	x20, x0
0000000000012634	mov	x0, x21
0000000000012638	bl	0x88970c ; symbol stub for: _objc_release
000000000001263c	b	0x12644
0000000000012640	mov	x20, x0
0000000000012644	mov	x0, x19
0000000000012648	bl	0x88970c ; symbol stub for: _objc_release
000000000001264c	mov	x0, x20
0000000000012650	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `URL::GetHostName() const`

- **符号原名**：`__ZNK3URL11GetHostNameEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
0000000000012310	stp	x22, x21, [sp, #-0x30]!
0000000000012314	stp	x20, x19, [sp, #0x10]
0000000000012318	stp	x29, x30, [sp, #0x20]
000000000001231c	add	x29, sp, #0x20
0000000000012320	mov	x20, x0
0000000000012324	mov	x19, x8
0000000000012328	ldr	x0, [x0, #0x8]
000000000001232c	bl	_objc_msgSend$host
0000000000012330	mov	x29, x29
0000000000012334	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000012338	mov	x21, x0
000000000001233c	bl	0x88970c ; symbol stub for: _objc_release
0000000000012340	cbz	x21, 0x1236c
0000000000012344	ldr	x0, [x20, #0x8]
0000000000012348	bl	_objc_msgSend$host
000000000001234c	mov	x29, x29
0000000000012350	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000012354	mov	x20, x0
0000000000012358	cbz	x0, 0x12388
000000000001235c	mov	x8, x19
0000000000012360	mov	x0, x20
0000000000012364	bl	_objc_msgSend$stdUTF8String
0000000000012368	b	0x12390
000000000001236c	adrp	x1, 2307 ; 0x915000
0000000000012370	add	x1, x1, #0x2f9 ; literal pool for: ""
0000000000012374	mov	x0, x19
0000000000012378	ldp	x29, x30, [sp, #0x20]
000000000001237c	ldp	x20, x19, [sp, #0x10]
0000000000012380	ldp	x22, x21, [sp], #0x30
0000000000012384	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000012388	stp	xzr, xzr, [x19]
000000000001238c	str	xzr, [x19, #0x10]
0000000000012390	mov	x0, x20
0000000000012394	ldp	x29, x30, [sp, #0x20]
0000000000012398	ldp	x20, x19, [sp, #0x10]
000000000001239c	ldp	x22, x21, [sp], #0x30
00000000000123a0	b	0x88970c ; symbol stub for: _objc_release
00000000000123a4	mov	x19, x0
00000000000123a8	mov	x0, x20
00000000000123ac	bl	0x88970c ; symbol stub for: _objc_release
00000000000123b0	mov	x0, x19
00000000000123b4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `URL::GetPath() const`

- **符号原名**：`__ZNK3URL7GetPathEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
000000000001240c	stp	x22, x21, [sp, #-0x30]!
0000000000012410	stp	x20, x19, [sp, #0x10]
0000000000012414	stp	x29, x30, [sp, #0x20]
0000000000012418	add	x29, sp, #0x20
000000000001241c	mov	x20, x0
0000000000012420	mov	x19, x8
0000000000012424	ldr	x0, [x0, #0x8]
0000000000012428	bl	_objc_msgSend$percentEncodedPath
000000000001242c	mov	x29, x29
0000000000012430	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000012434	mov	x21, x0
0000000000012438	bl	0x88970c ; symbol stub for: _objc_release
000000000001243c	cbz	x21, 0x12468
0000000000012440	ldr	x0, [x20, #0x8]
0000000000012444	bl	_objc_msgSend$percentEncodedPath
0000000000012448	mov	x29, x29
000000000001244c	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000012450	mov	x20, x0
0000000000012454	cbz	x0, 0x12484
0000000000012458	mov	x8, x19
000000000001245c	mov	x0, x20
0000000000012460	bl	_objc_msgSend$stdUTF8String
0000000000012464	b	0x1248c
0000000000012468	adrp	x1, 2307 ; 0x915000
000000000001246c	add	x1, x1, #0x2f9 ; literal pool for: ""
0000000000012470	mov	x0, x19
0000000000012474	ldp	x29, x30, [sp, #0x20]
0000000000012478	ldp	x20, x19, [sp, #0x10]
000000000001247c	ldp	x22, x21, [sp], #0x30
0000000000012480	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000012484	stp	xzr, xzr, [x19]
0000000000012488	str	xzr, [x19, #0x10]
000000000001248c	mov	x0, x20
0000000000012490	ldp	x29, x30, [sp, #0x20]
0000000000012494	ldp	x20, x19, [sp, #0x10]
0000000000012498	ldp	x22, x21, [sp], #0x30
000000000001249c	b	0x88970c ; symbol stub for: _objc_release
00000000000124a0	mov	x19, x0
00000000000124a4	mov	x0, x20
00000000000124a8	bl	0x88970c ; symbol stub for: _objc_release
00000000000124ac	mov	x0, x19
00000000000124b0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `URL::GetQueryString() const`

- **符号原名**：`__ZNK3URL14GetQueryStringEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
0000000000012740	stp	x22, x21, [sp, #-0x30]!
0000000000012744	stp	x20, x19, [sp, #0x10]
0000000000012748	stp	x29, x30, [sp, #0x20]
000000000001274c	add	x29, sp, #0x20
0000000000012750	mov	x20, x0
0000000000012754	mov	x19, x8
0000000000012758	ldr	x0, [x0, #0x8]
000000000001275c	bl	_objc_msgSend$query
0000000000012760	mov	x29, x29
0000000000012764	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000012768	mov	x21, x0
000000000001276c	bl	0x88970c ; symbol stub for: _objc_release
0000000000012770	cbz	x21, 0x1279c
0000000000012774	ldr	x0, [x20, #0x8]
0000000000012778	bl	_objc_msgSend$query
000000000001277c	mov	x29, x29
0000000000012780	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000012784	mov	x20, x0
0000000000012788	cbz	x0, 0x127b8
000000000001278c	mov	x8, x19
0000000000012790	mov	x0, x20
0000000000012794	bl	_objc_msgSend$stdUTF8String
0000000000012798	b	0x127c0
000000000001279c	adrp	x1, 2307 ; 0x915000
00000000000127a0	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000000127a4	mov	x0, x19
00000000000127a8	ldp	x29, x30, [sp, #0x20]
00000000000127ac	ldp	x20, x19, [sp, #0x10]
00000000000127b0	ldp	x22, x21, [sp], #0x30
00000000000127b4	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000127b8	stp	xzr, xzr, [x19]
00000000000127bc	str	xzr, [x19, #0x10]
00000000000127c0	mov	x0, x20
00000000000127c4	ldp	x29, x30, [sp, #0x20]
00000000000127c8	ldp	x20, x19, [sp, #0x10]
00000000000127cc	ldp	x22, x21, [sp], #0x30
00000000000127d0	b	0x88970c ; symbol stub for: _objc_release
00000000000127d4	mov	x19, x0
00000000000127d8	mov	x0, x20
00000000000127dc	bl	0x88970c ; symbol stub for: _objc_release
00000000000127e0	mov	x0, x19
00000000000127e4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `URL::GetFragment() const`

- **符号原名**：`__ZNK3URL11GetFragmentEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
00000000000127e8	stp	x22, x21, [sp, #-0x30]!
00000000000127ec	stp	x20, x19, [sp, #0x10]
00000000000127f0	stp	x29, x30, [sp, #0x20]
00000000000127f4	add	x29, sp, #0x20
00000000000127f8	mov	x20, x0
00000000000127fc	mov	x19, x8
0000000000012800	ldr	x0, [x0, #0x8]
0000000000012804	bl	_objc_msgSend$fragment
0000000000012808	mov	x29, x29
000000000001280c	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000012810	mov	x21, x0
0000000000012814	bl	0x88970c ; symbol stub for: _objc_release
0000000000012818	cbz	x21, 0x12844
000000000001281c	ldr	x0, [x20, #0x8]
0000000000012820	bl	_objc_msgSend$fragment
0000000000012824	mov	x29, x29
0000000000012828	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000001282c	mov	x20, x0
0000000000012830	cbz	x0, 0x12860
0000000000012834	mov	x8, x19
0000000000012838	mov	x0, x20
000000000001283c	bl	_objc_msgSend$stdUTF8String
0000000000012840	b	0x12868
0000000000012844	adrp	x1, 2307 ; 0x915000
0000000000012848	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000001284c	mov	x0, x19
0000000000012850	ldp	x29, x30, [sp, #0x20]
0000000000012854	ldp	x20, x19, [sp, #0x10]
0000000000012858	ldp	x22, x21, [sp], #0x30
000000000001285c	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000012860	stp	xzr, xzr, [x19]
0000000000012864	str	xzr, [x19, #0x10]
0000000000012868	mov	x0, x20
000000000001286c	ldp	x29, x30, [sp, #0x20]
0000000000012870	ldp	x20, x19, [sp, #0x10]
0000000000012874	ldp	x22, x21, [sp], #0x30
0000000000012878	b	0x88970c ; symbol stub for: _objc_release
000000000001287c	mov	x19, x0
0000000000012880	mov	x0, x20
0000000000012884	bl	0x88970c ; symbol stub for: _objc_release
0000000000012888	mov	x0, x19
000000000001288c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `URL::GetScheme() const`

- **符号原名**：`__ZNK3URL9GetSchemeEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：37 行

```asm
000000000001219c	stp	x22, x21, [sp, #-0x30]!
00000000000121a0	stp	x20, x19, [sp, #0x10]
00000000000121a4	stp	x29, x30, [sp, #0x20]
00000000000121a8	add	x29, sp, #0x20
00000000000121ac	mov	x21, x8
00000000000121b0	ldr	x0, [x0, #0x8]
00000000000121b4	bl	_objc_msgSend$scheme
00000000000121b8	mov	x29, x29
00000000000121bc	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000000121c0	mov	x19, x0
00000000000121c4	bl	_objc_msgSend$lowercaseString
00000000000121c8	mov	x29, x29
00000000000121cc	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000000121d0	mov	x20, x0
00000000000121d4	cbz	x0, 0x121e8
00000000000121d8	mov	x8, x21
00000000000121dc	mov	x0, x20
00000000000121e0	bl	_objc_msgSend$stdUTF8String
00000000000121e4	b	0x121f0
00000000000121e8	stp	xzr, xzr, [x21]
00000000000121ec	str	xzr, [x21, #0x10]
00000000000121f0	mov	x0, x20
00000000000121f4	bl	0x88970c ; symbol stub for: _objc_release
00000000000121f8	mov	x0, x19
00000000000121fc	ldp	x29, x30, [sp, #0x20]
0000000000012200	ldp	x20, x19, [sp, #0x10]
0000000000012204	ldp	x22, x21, [sp], #0x30
0000000000012208	b	0x88970c ; symbol stub for: _objc_release
000000000001220c	mov	x21, x0
0000000000012210	mov	x0, x20
0000000000012214	bl	0x88970c ; symbol stub for: _objc_release
0000000000012218	b	0x12220
000000000001221c	mov	x21, x0
0000000000012220	mov	x0, x19
0000000000012224	bl	0x88970c ; symbol stub for: _objc_release
0000000000012228	mov	x0, x21
000000000001222c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `URL::OpenInBrowser() const`

- **符号原名**：`__ZNK3URL13OpenInBrowserEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
0000000000012898	stp	x22, x21, [sp, #-0x30]!
000000000001289c	stp	x20, x19, [sp, #0x10]
00000000000128a0	stp	x29, x30, [sp, #0x20]
00000000000128a4	add	x29, sp, #0x20
00000000000128a8	mov	x20, x0
00000000000128ac	adrp	x8, 2510 ; 0x9e0000
00000000000128b0	ldr	x0, [x8, #0x228] ; Objc class ref: bad class ref
00000000000128b4	bl	_objc_msgSend$sharedWorkspace
00000000000128b8	mov	x29, x29
00000000000128bc	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000000128c0	mov	x19, x0
00000000000128c4	ldr	x0, [x20, #0x8]
00000000000128c8	bl	_objc_msgSend$URL
00000000000128cc	mov	x29, x29
00000000000128d0	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000000128d4	mov	x20, x0
00000000000128d8	mov	x0, x19
00000000000128dc	mov	x2, x20
00000000000128e0	bl	"_objc_msgSend$openURL:"
00000000000128e4	mov	x0, x20
00000000000128e8	bl	0x88970c ; symbol stub for: _objc_release
00000000000128ec	mov	x0, x19
00000000000128f0	ldp	x29, x30, [sp, #0x20]
00000000000128f4	ldp	x20, x19, [sp, #0x10]
00000000000128f8	ldp	x22, x21, [sp], #0x30
00000000000128fc	b	0x88970c ; symbol stub for: _objc_release
0000000000012900	mov	x21, x0
0000000000012904	mov	x0, x20
0000000000012908	bl	0x88970c ; symbol stub for: _objc_release
000000000001290c	b	0x12914
0000000000012910	mov	x21, x0
0000000000012914	mov	x0, x19
0000000000012918	bl	0x88970c ; symbol stub for: _objc_release
000000000001291c	mov	x0, x21
0000000000012920	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `URL::GetString() const`

- **符号原名**：`__ZNK3URL9GetStringEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
0000000000012138	stp	x20, x19, [sp, #-0x20]!
000000000001213c	stp	x29, x30, [sp, #0x10]
0000000000012140	add	x29, sp, #0x10
0000000000012144	mov	x20, x8
0000000000012148	ldr	x0, [x0, #0x8]
000000000001214c	bl	_objc_msgSend$string
0000000000012150	mov	x29, x29
0000000000012154	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000012158	mov	x19, x0
000000000001215c	cbz	x0, 0x12170
0000000000012160	mov	x8, x20
0000000000012164	mov	x0, x19
0000000000012168	bl	_objc_msgSend$stdUTF8String
000000000001216c	b	0x12178
0000000000012170	stp	xzr, xzr, [x20]
0000000000012174	str	xzr, [x20, #0x10]
0000000000012178	mov	x0, x19
000000000001217c	ldp	x29, x30, [sp, #0x10]
0000000000012180	ldp	x20, x19, [sp], #0x20
0000000000012184	b	0x88970c ; symbol stub for: _objc_release
0000000000012188	mov	x20, x0
000000000001218c	mov	x0, x19
0000000000012190	bl	0x88970c ; symbol stub for: _objc_release
0000000000012194	mov	x0, x20
0000000000012198	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `URL::GetPort() const`

- **符号原名**：`__ZNK3URL7GetPortEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
00000000000123b8	stp	x20, x19, [sp, #-0x20]!
00000000000123bc	stp	x29, x30, [sp, #0x10]
00000000000123c0	add	x29, sp, #0x10
00000000000123c4	ldr	x0, [x0, #0x8]
00000000000123c8	bl	_objc_msgSend$port
00000000000123cc	mov	x29, x29
00000000000123d0	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000000123d4	mov	x19, x0
00000000000123d8	bl	_objc_msgSend$unsignedShortValue
00000000000123dc	mov	x20, x0
00000000000123e0	mov	x0, x19
00000000000123e4	bl	0x88970c ; symbol stub for: _objc_release
00000000000123e8	mov	x0, x20
00000000000123ec	ldp	x29, x30, [sp, #0x10]
00000000000123f0	ldp	x20, x19, [sp], #0x20
00000000000123f4	ret
00000000000123f8	mov	x20, x0
00000000000123fc	mov	x0, x19
0000000000012400	bl	0x88970c ; symbol stub for: _objc_release
0000000000012404	mov	x0, x20
0000000000012408	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `URL::URL(NSURLComponents const*)`

- **符号原名**：`__ZN3URLC2EPK15NSURLComponents`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
0000000000012008	stp	x20, x19, [sp, #-0x20]!
000000000001200c	stp	x29, x30, [sp, #0x10]
0000000000012010	add	x29, sp, #0x10
0000000000012014	mov	x19, x0
0000000000012018	adrp	x8, 2451 ; 0x9a5000
000000000001201c	add	x8, x8, #0x598
0000000000012020	str	x8, [x0]
0000000000012024	mov	x0, x1
0000000000012028	bl	_objc_msgSend$copy
000000000001202c	str	x0, [x19, #0x8]
0000000000012030	mov	x0, x19
0000000000012034	ldp	x29, x30, [sp, #0x10]
0000000000012038	ldp	x20, x19, [sp], #0x20
000000000001203c	ret
0000000000012040	mov	x20, x0
0000000000012044	mov	x0, x19
0000000000012048	bl	__ZN7URLBaseD2Ev
000000000001204c	mov	x0, x20
0000000000012050	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `URL::URL(NSURLComponents const*)`

- **符号原名**：`__ZN3URLC1EPK15NSURLComponents`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
0000000000012054	stp	x20, x19, [sp, #-0x20]!
0000000000012058	stp	x29, x30, [sp, #0x10]
000000000001205c	add	x29, sp, #0x10
0000000000012060	mov	x19, x0
0000000000012064	adrp	x8, 2451 ; 0x9a5000
0000000000012068	add	x8, x8, #0x598
000000000001206c	str	x8, [x0]
0000000000012070	mov	x0, x1
0000000000012074	bl	_objc_msgSend$copy
0000000000012078	str	x0, [x19, #0x8]
000000000001207c	mov	x0, x19
0000000000012080	ldp	x29, x30, [sp, #0x10]
0000000000012084	ldp	x20, x19, [sp], #0x20
0000000000012088	ret
000000000001208c	mov	x20, x0
0000000000012090	mov	x0, x19
0000000000012094	bl	__ZN7URLBaseD2Ev
0000000000012098	mov	x0, x20
000000000001209c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `URL::URL(URL const&)`

- **符号原名**：`__ZN3URLC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
00000000000120a0	stp	x20, x19, [sp, #-0x20]!
00000000000120a4	stp	x29, x30, [sp, #0x10]
00000000000120a8	add	x29, sp, #0x10
00000000000120ac	mov	x19, x0
00000000000120b0	adrp	x8, 2451 ; 0x9a5000
00000000000120b4	add	x8, x8, #0x598
00000000000120b8	str	x8, [x0]
00000000000120bc	ldr	x0, [x1, #0x8]
00000000000120c0	bl	_objc_msgSend$copy
00000000000120c4	str	x0, [x19, #0x8]
00000000000120c8	mov	x0, x19
00000000000120cc	ldp	x29, x30, [sp, #0x10]
00000000000120d0	ldp	x20, x19, [sp], #0x20
00000000000120d4	ret
00000000000120d8	mov	x20, x0
00000000000120dc	mov	x0, x19
00000000000120e0	bl	__ZN7URLBaseD2Ev
00000000000120e4	mov	x0, x20
00000000000120e8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `URL::URL(URL const&)`

- **符号原名**：`__ZN3URLC1ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
00000000000120ec	stp	x20, x19, [sp, #-0x20]!
00000000000120f0	stp	x29, x30, [sp, #0x10]
00000000000120f4	add	x29, sp, #0x10
00000000000120f8	mov	x19, x0
00000000000120fc	adrp	x8, 2451 ; 0x9a5000
0000000000012100	add	x8, x8, #0x598
0000000000012104	str	x8, [x0]
0000000000012108	ldr	x0, [x1, #0x8]
000000000001210c	bl	_objc_msgSend$copy
0000000000012110	str	x0, [x19, #0x8]
0000000000012114	mov	x0, x19
0000000000012118	ldp	x29, x30, [sp, #0x10]
000000000001211c	ldp	x20, x19, [sp], #0x20
0000000000012120	ret
0000000000012124	mov	x20, x0
0000000000012128	mov	x0, x19
000000000001212c	bl	__ZN7URLBaseD2Ev
0000000000012130	mov	x0, x20
0000000000012134	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `URL::operator=(URL const&)`

- **符号原名**：`__ZN3URLaSERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
0000000000012924	stp	x20, x19, [sp, #-0x20]!
0000000000012928	stp	x29, x30, [sp, #0x10]
000000000001292c	add	x29, sp, #0x10
0000000000012930	mov	x19, x0
0000000000012934	ldr	x0, [x1, #0x8]
0000000000012938	bl	_objc_msgSend$copy
000000000001293c	ldr	x8, [x19, #0x8]
0000000000012940	str	x0, [x19, #0x8]
0000000000012944	mov	x0, x8
0000000000012948	bl	0x88970c ; symbol stub for: _objc_release
000000000001294c	mov	x0, x19
0000000000012950	ldp	x29, x30, [sp, #0x10]
0000000000012954	ldp	x20, x19, [sp], #0x20
0000000000012958	ret
```

### `URL::~URL()`

- **符号原名**：`__ZN3URLD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
0000000000012fd8	stp	x20, x19, [sp, #-0x20]!
0000000000012fdc	stp	x29, x30, [sp, #0x10]
0000000000012fe0	add	x29, sp, #0x10
0000000000012fe4	mov	x19, x0
0000000000012fe8	ldr	x0, [x0, #0x8]
0000000000012fec	bl	0x88970c ; symbol stub for: _objc_release
0000000000012ff0	mov	x0, x19
0000000000012ff4	bl	__ZN7URLBaseD2Ev
0000000000012ff8	ldp	x29, x30, [sp, #0x10]
0000000000012ffc	ldp	x20, x19, [sp], #0x20
0000000000013000	b	0x889280 ; symbol stub for: __ZdlPv
```

### `URL::~URL()`

- **符号原名**：`__ZN3URLD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
0000000000012fb0	stp	x20, x19, [sp, #-0x20]!
0000000000012fb4	stp	x29, x30, [sp, #0x10]
0000000000012fb8	add	x29, sp, #0x10
0000000000012fbc	mov	x19, x0
0000000000012fc0	ldr	x0, [x0, #0x8]
0000000000012fc4	bl	0x88970c ; symbol stub for: _objc_release
0000000000012fc8	mov	x0, x19
0000000000012fcc	ldp	x29, x30, [sp, #0x10]
0000000000012fd0	ldp	x20, x19, [sp], #0x20
0000000000012fd4	b	__ZN7URLBaseD2Ev
```


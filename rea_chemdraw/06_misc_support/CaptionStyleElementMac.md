# 类反汇编规范：`CaptionStyleElementMac`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CaptionStyleElementMac::CaptionStyleElementMac()` | 14 | Medium |
| `CaptionStyleElementMac::CaptionStyleElementMac()` | 14 | Medium |
| `CaptionStyleElementMac::CaptionStyleElementMac(CaptionStyleElement const&)` | 23 | Medium |
| `CaptionStyleElementMac::operator=(CaptionStyleElement const&)` | 9 | Medium |
| `CaptionStyleElementMac::CaptionStyleElementMac(CaptionStyleElement const&)` | 23 | Medium |
| `CaptionStyleElementMac::CreateFontAttributesDictionary() const` | 143 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CaptionStyleElementMac::CreateFontAttributesDictionary() const`

- **符号原名**：`__ZNK22CaptionStyleElementMac30CreateFontAttributesDictionaryEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：143 行

```asm
00000000002a2288	stp	x24, x23, [sp, #-0x40]!
00000000002a228c	stp	x22, x21, [sp, #0x10]
00000000002a2290	stp	x20, x19, [sp, #0x20]
00000000002a2294	stp	x29, x30, [sp, #0x30]
00000000002a2298	add	x29, sp, #0x30
00000000002a229c	mov	x22, x0
00000000002a22a0	adrp	x8, 1062 ; 0x6c8000
00000000002a22a4	ldr	x0, [x8, #0x838] ; Objc class ref: bad class ref
00000000002a22a8	bl	0x575ed8 ; symbol stub for: _objc_alloc
00000000002a22ac	mov	w2, #0xa
00000000002a22b0	bl	"_objc_msgSend$initWithCapacity:"
00000000002a22b4	mov	x19, x0
00000000002a22b8	adrp	x8, 1062 ; 0x6c8000
00000000002a22bc	ldr	x0, [x8, #0x840] ; Objc class ref: bad class ref
00000000002a22c0	add	x2, x22, #0x14
00000000002a22c4	bl	"_objc_msgSend$colorWithCDColor:"
00000000002a22c8	mov	x29, x29
00000000002a22cc	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000002a22d0	mov	x20, x0
00000000002a22d4	adrp	x8, 982 ; 0x678000
00000000002a22d8	ldr	x8, [x8, #0x658] ; literal pool symbol address: _NSForegroundColorAttributeName
00000000002a22dc	ldr	x3, [x8]
00000000002a22e0	mov	x0, x19
00000000002a22e4	mov	x2, x20
00000000002a22e8	bl	"_objc_msgSend$setObject:forKeyedSubscript:"
00000000002a22ec	mov	x0, x20
00000000002a22f0	bl	0x575fec ; symbol stub for: _objc_retainAutorelease
00000000002a22f4	mov	x21, x0
00000000002a22f8	bl	_objc_msgSend$CGColor
00000000002a22fc	mov	x2, x0
00000000002a2300	adrp	x8, 985 ; 0x67b000
00000000002a2304	ldr	x8, [x8, #0x30] ; literal pool symbol address: _kCTForegroundColorAttributeName
00000000002a2308	ldr	x3, [x8]
00000000002a230c	mov	x0, x19
00000000002a2310	bl	"_objc_msgSend$setObject:forKeyedSubscript:"
00000000002a2314	adrp	x8, 982 ; 0x678000
00000000002a2318	ldr	x8, [x8, #0x6c8] ; literal pool symbol address: _NSLigatureAttributeName
00000000002a231c	ldr	x3, [x8]
00000000002a2320	adrp	x2, 1043 ; 0x6b5000
00000000002a2324	add	x2, x2, #0x2b0
00000000002a2328	mov	x0, x19
00000000002a232c	bl	"_objc_msgSend$setObject:forKeyedSubscript:"
00000000002a2330	ldrb	w3, [x22, #0x10]
00000000002a2334	tbz	w3, #0x2, 0x2a2358
00000000002a2338	adrp	x8, 982 ; 0x678000
00000000002a233c	ldr	x8, [x8, #0x7f0] ; literal pool symbol address: _NSUnderlineStyleAttributeName
00000000002a2340	ldr	x3, [x8]
00000000002a2344	adrp	x2, 1043 ; 0x6b5000
00000000002a2348	add	x2, x2, #0x2c8
00000000002a234c	mov	x0, x19
00000000002a2350	bl	"_objc_msgSend$setObject:forKeyedSubscript:"
00000000002a2354	ldrb	w3, [x22, #0x10]
00000000002a2358	tbz	w3, #0x4, 0x2a239c
00000000002a235c	adrp	x8, 1062 ; 0x6c8000
00000000002a2360	ldr	x0, [x8, #0x858] ; Objc class ref: bad class ref
00000000002a2364	bl	0x575ee4 ; symbol stub for: _objc_alloc_init
00000000002a2368	mov	x23, x0
00000000002a236c	fmov	d0, #3.00000000
00000000002a2370	fmov	d1, #-3.00000000
00000000002a2374	bl	"_objc_msgSend$setShadowOffset:"
00000000002a2378	adrp	x8, 982 ; 0x678000
00000000002a237c	ldr	x8, [x8, #0x788] ; literal pool symbol address: _NSShadowAttributeName
00000000002a2380	ldr	x3, [x8]
00000000002a2384	mov	x0, x19
00000000002a2388	mov	x2, x23
00000000002a238c	bl	"_objc_msgSend$setObject:forKeyedSubscript:"
00000000002a2390	mov	x0, x23
00000000002a2394	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002a2398	ldrb	w3, [x22, #0x10]
00000000002a239c	tbz	w3, #0x3, 0x2a23c0
00000000002a23a0	adrp	x8, 982 ; 0x678000
00000000002a23a4	ldr	x8, [x8, #0x7a0] ; literal pool symbol address: _NSStrokeWidthAttributeName
00000000002a23a8	ldr	x3, [x8]
00000000002a23ac	adrp	x2, 1043 ; 0x6b5000
00000000002a23b0	add	x2, x2, #0x350
00000000002a23b4	mov	x0, x19
00000000002a23b8	bl	"_objc_msgSend$setObject:forKeyedSubscript:"
00000000002a23bc	ldrb	w3, [x22, #0x10]
00000000002a23c0	ldr	d0, [x22, #0x8]
00000000002a23c4	adrp	x8, 1062 ; 0x6c8000
00000000002a23c8	ldr	x0, [x8, #0x820] ; Objc class ref: bad class ref
00000000002a23cc	ldrsh	w2, [x22, #0x2]
00000000002a23d0	mov	w4, #0x1
00000000002a23d4	bl	"_objc_msgSend$fontWithFontFamilyType:size:face:simulatedItalic:"
00000000002a23d8	mov	x29, x29
00000000002a23dc	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000002a23e0	mov	x23, x0
00000000002a23e4	ldrb	w8, [x22, #0x10]
00000000002a23e8	and	w8, w8, #0x60
00000000002a23ec	cmp	w8, #0x20
00000000002a23f0	b.eq	0x2a2408
00000000002a23f4	cmp	w8, #0x40
00000000002a23f8	b.ne	0x2a2424
00000000002a23fc	adrp	x2, 1043 ; 0x6b5000
00000000002a2400	add	x2, x2, #0x2c8
00000000002a2404	b	0x2a2410
00000000002a2408	adrp	x2, 1043 ; 0x6b5000
00000000002a240c	add	x2, x2, #0x2e0
00000000002a2410	adrp	x8, 982 ; 0x678000
00000000002a2414	ldr	x8, [x8, #0x7a8] ; literal pool symbol address: _NSSuperscriptAttributeName
00000000002a2418	ldr	x3, [x8]
00000000002a241c	mov	x0, x19
00000000002a2420	bl	"_objc_msgSend$setObject:forKeyedSubscript:"
00000000002a2424	adrp	x8, 982 ; 0x678000
00000000002a2428	ldr	x8, [x8, #0x650] ; literal pool symbol address: _NSFontAttributeName
00000000002a242c	ldr	x3, [x8]
00000000002a2430	mov	x0, x19
00000000002a2434	mov	x2, x23
00000000002a2438	bl	"_objc_msgSend$setObject:forKeyedSubscript:"
00000000002a243c	adrp	x8, 1062 ; 0x6c8000
00000000002a2440	ldr	x0, [x8, #0x828] ; Objc class ref: bad class ref
00000000002a2444	bl	0x575ed8 ; symbol stub for: _objc_alloc
00000000002a2448	mov	x2, x19
00000000002a244c	bl	"_objc_msgSend$initWithDictionary:"
00000000002a2450	mov	x22, x0
00000000002a2454	mov	x0, x23
00000000002a2458	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002a245c	mov	x0, x21
00000000002a2460	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002a2464	mov	x0, x19
00000000002a2468	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002a246c	mov	x0, x22
00000000002a2470	ldp	x29, x30, [sp, #0x30]
00000000002a2474	ldp	x20, x19, [sp, #0x20]
00000000002a2478	ldp	x22, x21, [sp, #0x10]
00000000002a247c	ldp	x24, x23, [sp], #0x40
00000000002a2480	ret
00000000002a2484	b	0x2a24a8
00000000002a2488	b	0x2a24a8
00000000002a248c	b	0x2a2498
00000000002a2490	mov	x21, x0
00000000002a2494	b	0x2a24b4
00000000002a2498	mov	x21, x0
00000000002a249c	mov	x0, x23
00000000002a24a0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002a24a4	b	0x2a24ac
00000000002a24a8	mov	x21, x0
00000000002a24ac	mov	x0, x20
00000000002a24b0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002a24b4	mov	x0, x19
00000000002a24b8	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002a24bc	mov	x0, x21
00000000002a24c0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CaptionStyleElementMac::CaptionStyleElementMac(CaptionStyleElement const&)`

- **符号原名**：`__ZN22CaptionStyleElementMacC2ERK19CaptionStyleElement`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
00000000002a21ac	stp	x20, x19, [sp, #-0x20]!
00000000002a21b0	stp	x29, x30, [sp, #0x10]
00000000002a21b4	add	x29, sp, #0x10
00000000002a21b8	mov	x19, x1
00000000002a21bc	mov	x20, x0
00000000002a21c0	str	wzr, [x0]
00000000002a21c4	str	xzr, [x0, #0x8]
00000000002a21c8	strb	wzr, [x0, #0x10]
00000000002a21cc	add	x0, x0, #0x14
00000000002a21d0	mov	w1, #0x3
00000000002a21d4	bl	__ZN7CDColorC1E11ColorMethod
00000000002a21d8	ldr	w8, [x19]
00000000002a21dc	str	w8, [x20]
00000000002a21e0	ldr	d0, [x19, #0x8]
00000000002a21e4	str	d0, [x20, #0x8]
00000000002a21e8	ldrb	w8, [x19, #0x10]
00000000002a21ec	strb	w8, [x20, #0x10]
00000000002a21f0	ldur	q0, [x19, #0x14]
00000000002a21f4	stur	q0, [x20, #0x14]
00000000002a21f8	mov	x0, x20
00000000002a21fc	ldp	x29, x30, [sp, #0x10]
00000000002a2200	ldp	x20, x19, [sp], #0x20
00000000002a2204	ret
```

### `CaptionStyleElementMac::CaptionStyleElementMac(CaptionStyleElement const&)`

- **符号原名**：`__ZN22CaptionStyleElementMacC1ERK19CaptionStyleElement`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
00000000002a222c	stp	x20, x19, [sp, #-0x20]!
00000000002a2230	stp	x29, x30, [sp, #0x10]
00000000002a2234	add	x29, sp, #0x10
00000000002a2238	mov	x19, x1
00000000002a223c	mov	x20, x0
00000000002a2240	str	wzr, [x0]
00000000002a2244	str	xzr, [x0, #0x8]
00000000002a2248	strb	wzr, [x0, #0x10]
00000000002a224c	add	x0, x0, #0x14
00000000002a2250	mov	w1, #0x3
00000000002a2254	bl	__ZN7CDColorC1E11ColorMethod
00000000002a2258	ldr	w8, [x19]
00000000002a225c	str	w8, [x20]
00000000002a2260	ldr	d0, [x19, #0x8]
00000000002a2264	str	d0, [x20, #0x8]
00000000002a2268	ldrb	w8, [x19, #0x10]
00000000002a226c	strb	w8, [x20, #0x10]
00000000002a2270	ldur	q0, [x19, #0x14]
00000000002a2274	stur	q0, [x20, #0x14]
00000000002a2278	mov	x0, x20
00000000002a227c	ldp	x29, x30, [sp, #0x10]
00000000002a2280	ldp	x20, x19, [sp], #0x20
00000000002a2284	ret
```

### `CaptionStyleElementMac::CaptionStyleElementMac()`

- **符号原名**：`__ZN22CaptionStyleElementMacC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
00000000002a213c	stp	x20, x19, [sp, #-0x20]!
00000000002a2140	stp	x29, x30, [sp, #0x10]
00000000002a2144	add	x29, sp, #0x10
00000000002a2148	mov	x19, x0
00000000002a214c	str	wzr, [x0]
00000000002a2150	str	xzr, [x0, #0x8]
00000000002a2154	strb	wzr, [x0, #0x10]
00000000002a2158	add	x0, x0, #0x14
00000000002a215c	mov	w1, #0x3
00000000002a2160	bl	__ZN7CDColorC1E11ColorMethod
00000000002a2164	mov	x0, x19
00000000002a2168	ldp	x29, x30, [sp, #0x10]
00000000002a216c	ldp	x20, x19, [sp], #0x20
00000000002a2170	ret
```

### `CaptionStyleElementMac::CaptionStyleElementMac()`

- **符号原名**：`__ZN22CaptionStyleElementMacC1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
00000000002a2174	stp	x20, x19, [sp, #-0x20]!
00000000002a2178	stp	x29, x30, [sp, #0x10]
00000000002a217c	add	x29, sp, #0x10
00000000002a2180	mov	x19, x0
00000000002a2184	str	wzr, [x0]
00000000002a2188	str	xzr, [x0, #0x8]
00000000002a218c	strb	wzr, [x0, #0x10]
00000000002a2190	add	x0, x0, #0x14
00000000002a2194	mov	w1, #0x3
00000000002a2198	bl	__ZN7CDColorC1E11ColorMethod
00000000002a219c	mov	x0, x19
00000000002a21a0	ldp	x29, x30, [sp, #0x10]
00000000002a21a4	ldp	x20, x19, [sp], #0x20
00000000002a21a8	ret
```

### `CaptionStyleElementMac::operator=(CaptionStyleElement const&)`

- **符号原名**：`__ZN22CaptionStyleElementMacaSERK19CaptionStyleElement`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
00000000002a2208	ldr	w8, [x1]
00000000002a220c	str	w8, [x0]
00000000002a2210	ldr	d0, [x1, #0x8]
00000000002a2214	str	d0, [x0, #0x8]
00000000002a2218	ldrb	w8, [x1, #0x10]
00000000002a221c	strb	w8, [x0, #0x10]
00000000002a2220	ldur	q0, [x1, #0x14]
00000000002a2224	stur	q0, [x0, #0x14]
00000000002a2228	ret
```


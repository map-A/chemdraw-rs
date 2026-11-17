# 类反汇编规范：`ccStatistics`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccStatistics::ccStatistics()` | 21 | Medium |
| `ccStatistics::ccStatistics(std::__1::vector<double, std::__1::allocator<double>> const&)` | 41 | Complex |
| `ccStatistics::Init()` | 4 | Trivial/Inline |
| `ccStatistics::AddDatum(double const&)` | 81 | Complex |
| `ccStatistics::ccStatistics(std::__1::vector<double, std::__1::allocator<double>> const&)` | 1 | Trivial/Inline |
| `ccStatistics::StandardDeviation(int, double const&, double const&, bool)` | 20 | Medium |
| `ccStatistics::Median() const` | 39 | Complex |
| `ccStatistics::Serialize(csBinaryStream&, ccErr**)` | 366 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccStatistics::Serialize(csBinaryStream&, ccErr**)`

- **符号原名**：`__ZN12ccStatistics9SerializeER14csBinaryStreamPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：366 行

```asm
000000000050b1d0	sub	sp, sp, #0x60
000000000050b1d4	stp	x22, x21, [sp, #0x30]
000000000050b1d8	stp	x20, x19, [sp, #0x40]
000000000050b1dc	stp	x29, x30, [sp, #0x50]
000000000050b1e0	add	x29, sp, #0x50
000000000050b1e4	mov	x21, x2
000000000050b1e8	mov	x19, x1
000000000050b1ec	mov	x20, x0
000000000050b1f0	mov	w8, #0x2
000000000050b1f4	sturb	w8, [x29, #-0x21]
000000000050b1f8	str	x1, [sp, #0x10]
000000000050b1fc	add	x0, sp, #0x10
000000000050b200	sub	x1, x29, #0x21
000000000050b204	bl	__ZN16csBinaryStream_TIhEleIhEERS0_RKT_
000000000050b208	ldurb	w8, [x29, #-0x21]
000000000050b20c	cmp	w8, #0x3
000000000050b210	b.lo	0x50b248
000000000050b214	adrp	x1, 1058 ; 0x92d000
000000000050b218	add	x1, x1, #0xb3a ; literal pool for: "Unknown version"
000000000050b21c	add	x0, sp, #0x10
000000000050b220	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000050b224	add	x1, sp, #0x10
000000000050b228	mov	x0, x21
000000000050b22c	bl	__Z6SetFREPP5ccErrRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
000000000050b230	mov	x19, x0
000000000050b234	ldrsb	w8, [sp, #0x27]
000000000050b238	tbz	w8, #0x1f, 0x50b2ec
000000000050b23c	ldr	x0, [sp, #0x10]
000000000050b240	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050b244	b	0x50b2ec
000000000050b248	mov	x22, x20
000000000050b24c	ldrb	w8, [x22], #0x38
000000000050b250	strb	w8, [sp, #0xf]
000000000050b254	str	x19, [sp, #0x10]
000000000050b258	add	x0, sp, #0x10
000000000050b25c	add	x1, sp, #0xf
000000000050b260	bl	__ZN16csBinaryStream_TIhEleIhEERS0_RKT_
000000000050b264	ldrb	w8, [sp, #0xf]
000000000050b268	cmp	w8, #0x0
000000000050b26c	cset	w8, ne
000000000050b270	mov	x21, x20
000000000050b274	strb	w8, [x21], #0x40
000000000050b278	str	x19, [sp, #0x10]
000000000050b27c	add	x1, x20, #0x20
000000000050b280	add	x0, sp, #0x10
000000000050b284	bl	__ZN16csBinaryStream_TIdEleIdEERS0_RKT_
000000000050b288	add	x1, x20, #0x28
000000000050b28c	bl	__ZN16csBinaryStream_TIdEleIdEERS0_RKT_
000000000050b290	add	x1, x20, #0x30
000000000050b294	bl	__ZN16csBinaryStream_TIdEleIdEERS0_RKT_
000000000050b298	mov	x1, x22
000000000050b29c	bl	__ZN16csBinaryStream_TIdEleIdEERS0_RKT_
000000000050b2a0	ldurb	w8, [x29, #-0x21]
000000000050b2a4	cmp	w8, #0x2
000000000050b2a8	b.lo	0x50b2c0
000000000050b2ac	str	x19, [sp, #0x10]
000000000050b2b0	add	x0, sp, #0x10
000000000050b2b4	mov	x1, x21
000000000050b2b8	bl	__ZN16csBinaryStream_TIjEleIiEERS0_RKT_
000000000050b2bc	b	0x50b2d0
000000000050b2c0	str	x19, [sp, #0x10]
000000000050b2c4	add	x0, sp, #0x10
000000000050b2c8	mov	x1, x21
000000000050b2cc	bl	__ZN16csBinaryStream_TItEleIiEERS0_RKT_
000000000050b2d0	ldrb	w8, [x20]
000000000050b2d4	cbz	w8, 0x50b2e8
000000000050b2d8	add	x1, x20, #0x8
000000000050b2dc	mov	x0, x19
000000000050b2e0	mov	w2, #0x1
000000000050b2e4	bl	__Z21csSerializeVector_ExtIdtdEvR14csBinaryStreamRNSt3__16vectorIT_NS2_9allocatorIS4_EEEEb
000000000050b2e8	mov	w19, #0x1
000000000050b2ec	mov	x0, x19
000000000050b2f0	ldp	x29, x30, [sp, #0x50]
000000000050b2f4	ldp	x20, x19, [sp, #0x40]
000000000050b2f8	ldp	x22, x21, [sp, #0x30]
000000000050b2fc	add	sp, sp, #0x60
000000000050b300	ret
000000000050b304	mov	x19, x0
000000000050b308	ldrsb	w8, [sp, #0x27]
000000000050b30c	tbz	w8, #0x1f, 0x50b318
000000000050b310	ldr	x0, [sp, #0x10]
000000000050b314	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050b318	mov	x0, x19
000000000050b31c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
+[NSString(NSStringChemDrawAdditions) stringWithStdUTF8String:]:
000000000050b320	sub	sp, sp, #0x60
000000000050b324	stp	x20, x19, [sp, #0x40]
000000000050b328	stp	x29, x30, [sp, #0x50]
000000000050b32c	add	x29, sp, #0x50
000000000050b330	mov	x1, x2
000000000050b334	add	x0, sp, #0x8
000000000050b338	bl	__ZN10UTF8StringC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000050b33c	add	x19, sp, #0x28
000000000050b340	add	x8, sp, #0x28
000000000050b344	add	x0, sp, #0x8
000000000050b348	bl	__ZNK14UTF8StringBase14GetUTF16StringEv
000000000050b34c	add	x0, sp, #0x8
000000000050b350	bl	__ZN14UTF8StringBaseD2Ev
000000000050b354	adrp	x8, 1237 ; 0x9e0000
000000000050b358	ldr	x0, [x8, #0x220] ; Objc class ref: bad class ref
000000000050b35c	ldrb	w8, [sp, #0x3f]
000000000050b360	sxtb	w9, w8
000000000050b364	ldp	x10, x11, [sp, #0x28]
000000000050b368	cmp	w9, #0x0
000000000050b36c	csel	x2, x10, x19, lt
000000000050b370	csel	x3, x11, x8, lt
000000000050b374	bl	"_objc_msgSend$stringWithCharacters:length:"
000000000050b378	mov	x29, x29
000000000050b37c	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000050b380	mov	x19, x0
000000000050b384	ldrsb	w8, [sp, #0x3f]
000000000050b388	tbz	w8, #0x1f, 0x50b394
000000000050b38c	ldr	x0, [sp, #0x28]
000000000050b390	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050b394	mov	x0, x19
000000000050b398	ldp	x29, x30, [sp, #0x50]
000000000050b39c	ldp	x20, x19, [sp, #0x40]
000000000050b3a0	add	sp, sp, #0x60
000000000050b3a4	b	0x8896e8 ; symbol stub for: _objc_autoreleaseReturnValue
000000000050b3a8	mov	x19, x0
000000000050b3ac	ldrsb	w8, [sp, #0x3f]
000000000050b3b0	tbz	w8, #0x1f, 0x50b3cc
000000000050b3b4	ldr	x0, [sp, #0x28]
000000000050b3b8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050b3bc	b	0x50b3cc
000000000050b3c0	mov	x19, x0
000000000050b3c4	add	x0, sp, #0x8
000000000050b3c8	bl	__ZN14UTF8StringBaseD2Ev
000000000050b3cc	mov	x0, x19
000000000050b3d0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
-[NSString(NSStringChemDrawAdditions) stdUTF8String]:
000000000050b3d4	stp	x20, x19, [sp, #-0x20]!
000000000050b3d8	stp	x29, x30, [sp, #0x10]
000000000050b3dc	add	x29, sp, #0x10
000000000050b3e0	mov	x19, x8
000000000050b3e4	bl	0x889724 ; symbol stub for: _objc_retainAutorelease
000000000050b3e8	bl	_objc_msgSend$UTF8String
000000000050b3ec	mov	x1, x0
000000000050b3f0	mov	x0, x19
000000000050b3f4	ldp	x29, x30, [sp, #0x10]
000000000050b3f8	ldp	x20, x19, [sp], #0x20
000000000050b3fc	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
+[NSString(NSStringChemDrawAdditions) stringWithUnicodeString:]:
000000000050b400	adrp	x8, 1237 ; 0x9e0000
000000000050b404	ldr	x0, [x8, #0x220] ; Objc class ref: bad class ref
000000000050b408	ldrb	w8, [x2, #0x17]
000000000050b40c	sxtb	w9, w8
000000000050b410	ldp	x10, x11, [x2]
000000000050b414	cmp	w9, #0x0
000000000050b418	csel	x2, x10, x2, lt
000000000050b41c	csel	x3, x11, x8, lt
000000000050b420	b	"_objc_msgSend$stringWithCharacters:length:"
-[NSString(NSStringChemDrawAdditions) unicodeString]:
000000000050b424	sub	sp, sp, #0x40
000000000050b428	stp	x20, x19, [sp, #0x20]
000000000050b42c	stp	x29, x30, [sp, #0x30]
000000000050b430	add	x29, sp, #0x30
000000000050b434	mov	x20, x0
000000000050b438	mov	x19, x8
000000000050b43c	stp	xzr, xzr, [sp, #0x8]
000000000050b440	str	xzr, [sp, #0x18]
000000000050b444	bl	_objc_msgSend$length
000000000050b448	mov	x1, x0
000000000050b44c	strh	wzr, [sp, #0x6]
000000000050b450	add	x0, sp, #0x8
000000000050b454	add	x2, sp, #0x6
000000000050b458	bl	__ZNSt3__16vectorIDsNS_9allocatorIDsEEE6resizeEmRKDs
000000000050b45c	mov	x0, x20
000000000050b460	bl	_objc_msgSend$length
000000000050b464	mov	x4, x0
000000000050b468	ldr	x2, [sp, #0x8]
000000000050b46c	mov	x0, x20
000000000050b470	mov	x3, #0x0
000000000050b474	bl	"_objc_msgSend$getCharacters:range:"
000000000050b478	ldp	x1, x8, [sp, #0x8]
000000000050b47c	sub	x8, x8, x1
000000000050b480	asr	x2, x8, #1
000000000050b484	mov	x0, x19
000000000050b488	bl	__ZNSt3__112basic_stringIDsNS_11char_traitsIDsEENS_9allocatorIDsEEEC2B8ue170006EPKDsm
000000000050b48c	ldr	x0, [sp, #0x8]
000000000050b490	cbz	x0, 0x50b49c
000000000050b494	str	x0, [sp, #0x10]
000000000050b498	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050b49c	ldp	x29, x30, [sp, #0x30]
000000000050b4a0	ldp	x20, x19, [sp, #0x20]
000000000050b4a4	add	sp, sp, #0x40
000000000050b4a8	ret
000000000050b4ac	b	0x50b4b4
000000000050b4b0	b	0x50b4b4
000000000050b4b4	mov	x19, x0
000000000050b4b8	ldr	x0, [sp, #0x8]
000000000050b4bc	cbz	x0, 0x50b4c8
000000000050b4c0	str	x0, [sp, #0x10]
000000000050b4c4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050b4c8	mov	x0, x19
000000000050b4cc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
-[NSString(NSStringChemDrawAdditions) stringByRemovingWhitespace]:
000000000050b4d0	stp	x20, x19, [sp, #-0x20]!
000000000050b4d4	stp	x29, x30, [sp, #0x10]
000000000050b4d8	add	x29, sp, #0x10
000000000050b4dc	mov	x19, x0
000000000050b4e0	bl	_objc_msgSend$length
000000000050b4e4	mov	x6, x0
000000000050b4e8	adrp	x2, 1233 ; 0x9dc000
000000000050b4ec	add	x2, x2, #0x7b0 ; Objc cfstring ref: @"bad cfstring ref"
000000000050b4f0	adrp	x3, 1233 ; 0x9dc000
000000000050b4f4	add	x3, x3, #0x7d0 ; Objc cfstring ref: @"bad cfstring ref"
000000000050b4f8	mov	x0, x19
000000000050b4fc	mov	w4, #0x400
000000000050b500	mov	x5, #0x0
000000000050b504	ldp	x29, x30, [sp, #0x10]
000000000050b508	ldp	x20, x19, [sp], #0x20
000000000050b50c	b	"_objc_msgSend$stringByReplacingOccurrencesOfString:withString:options:range:"
-[NSString(NSStringChemDrawAdditions) stringByRemovingWhitespaceAndNewlines]:
000000000050b510	stp	x20, x19, [sp, #-0x20]!
000000000050b514	stp	x29, x30, [sp, #0x10]
000000000050b518	add	x29, sp, #0x10
000000000050b51c	mov	x19, x0
000000000050b520	bl	_objc_msgSend$length
000000000050b524	mov	x6, x0
000000000050b528	adrp	x2, 1233 ; 0x9dc000
000000000050b52c	add	x2, x2, #0x7f0 ; Objc cfstring ref: @"bad cfstring ref"
000000000050b530	adrp	x3, 1233 ; 0x9dc000
000000000050b534	add	x3, x3, #0x7d0 ; Objc cfstring ref: @"bad cfstring ref"
000000000050b538	mov	x0, x19
000000000050b53c	mov	w4, #0x400
000000000050b540	mov	x5, #0x0
000000000050b544	ldp	x29, x30, [sp, #0x10]
000000000050b548	ldp	x20, x19, [sp], #0x20
000000000050b54c	b	"_objc_msgSend$stringByReplacingOccurrencesOfString:withString:options:range:"
-[NSString(NSStringChemDrawAdditions) lengthOfBytesUsingUTF8EncodingForSubstringWithRange:]:
000000000050b550	sub	sp, sp, #0x20
000000000050b554	stp	x29, x30, [sp, #0x10]
000000000050b558	add	x29, sp, #0x10
000000000050b55c	mov	x1, x2
000000000050b560	add	x8, sp, #0x8
000000000050b564	stp	x8, xzr, [sp]
000000000050b568	mov	x2, x3
000000000050b56c	mov	w3, #0x100
000000000050b570	movk	w3, #0x800, lsl #16
000000000050b574	mov	w4, #0x0
000000000050b578	mov	w5, #0x0
000000000050b57c	mov	x6, #0x0
000000000050b580	mov	x7, #0x0
000000000050b584	bl	0x888a40 ; symbol stub for: _CFStringGetBytes
000000000050b588	ldr	x0, [sp, #0x8]
000000000050b58c	ldp	x29, x30, [sp, #0x10]
000000000050b590	add	sp, sp, #0x20
000000000050b594	ret
+[NSString(NSStringChemDrawAdditions) stringWithUTIFromOSType:]:
; ... (truncated 116 instructions)
```

### `ccStatistics::AddDatum(double const&)`

- **符号原名**：`__ZN12ccStatistics8AddDatumERKd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：81 行

```asm
000000000050af9c	stp	x22, x21, [sp, #-0x30]!
000000000050afa0	stp	x20, x19, [sp, #0x10]
000000000050afa4	stp	x29, x30, [sp, #0x20]
000000000050afa8	add	x29, sp, #0x20
000000000050afac	mov	x20, x1
000000000050afb0	mov	x19, x0
000000000050afb4	ldrb	w8, [x0]
000000000050afb8	cbz	w8, 0x50b06c
000000000050afbc	mov	x8, x19
000000000050afc0	ldr	x9, [x8, #0x18]!
000000000050afc4	ldur	x10, [x8, #-0x8]
000000000050afc8	cmp	x10, x9
000000000050afcc	b.eq	0x50afe0
000000000050afd0	ldr	d0, [x20]
000000000050afd4	str	d0, [x10], #0x8
000000000050afd8	str	x10, [x19, #0x10]
000000000050afdc	b	0x50b06c
000000000050afe0	sub	x9, x8, #0x10
000000000050afe4	ldr	x0, [x9]
000000000050afe8	sub	x11, x10, x0
000000000050afec	asr	x21, x11, #3
000000000050aff0	add	x12, x21, #0x1
000000000050aff4	lsr	x13, x12, #61
000000000050aff8	cbnz	x13, 0x50b0d8
000000000050affc	asr	x9, x11, #2
000000000050b000	cmp	x9, x12
000000000050b004	csel	x9, x9, x12, hi
000000000050b008	mov	x12, #0x7ffffffffffffff8
000000000050b00c	mov	x13, #0x1fffffffffffffff
000000000050b010	cmp	x11, x12
000000000050b014	csel	x1, x9, x13, lo
000000000050b018	cbz	x1, 0x50b030
000000000050b01c	mov	x0, x8
000000000050b020	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIdEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000050b024	mov	x8, x0
000000000050b028	ldp	x0, x10, [x19, #0x8]
000000000050b02c	b	0x50b034
000000000050b030	mov	x8, #0x0
000000000050b034	add	x9, x8, x21, lsl #3
000000000050b038	add	x8, x8, x1, lsl #3
000000000050b03c	ldr	d0, [x20]
000000000050b040	mov	x11, x9
000000000050b044	str	d0, [x11], #0x8
000000000050b048	cmp	x10, x0
000000000050b04c	b.eq	0x50b05c
000000000050b050	ldr	d0, [x10, #-0x8]!
000000000050b054	str	d0, [x9, #-0x8]!
000000000050b058	b	0x50b048
000000000050b05c	stp	x9, x11, [x19, #0x8]
000000000050b060	str	x8, [x19, #0x18]
000000000050b064	cbz	x0, 0x50b06c
000000000050b068	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050b06c	ldr	d0, [x20]
000000000050b070	ldp	d1, d2, [x19, #0x20]
000000000050b074	fadd	d0, d0, d1
000000000050b078	str	d0, [x19, #0x20]
000000000050b07c	ldr	d0, [x20]
000000000050b080	fmadd	d0, d0, d0, d2
000000000050b084	str	d0, [x19, #0x28]
000000000050b088	ldr	w8, [x19, #0x40]
000000000050b08c	cbz	w8, 0x50b0b8
000000000050b090	ldr	d0, [x20]
000000000050b094	ldp	d1, d2, [x19, #0x30]
000000000050b098	fcmp	d0, d1
000000000050b09c	fcsel	d0, d0, d1, mi
000000000050b0a0	str	d0, [x19, #0x30]
000000000050b0a4	ldr	d0, [x20]
000000000050b0a8	fcmp	d2, d0
000000000050b0ac	fcsel	d0, d0, d2, mi
000000000050b0b0	str	d0, [x19, #0x38]
000000000050b0b4	b	0x50b0c0
000000000050b0b8	ld1r.2d	{ v0 }, [x20]
000000000050b0bc	str	q0, [x19, #0x30]
000000000050b0c0	add	w8, w8, #0x1
000000000050b0c4	str	w8, [x19, #0x40]
000000000050b0c8	ldp	x29, x30, [sp, #0x20]
000000000050b0cc	ldp	x20, x19, [sp, #0x10]
000000000050b0d0	ldp	x22, x21, [sp], #0x30
000000000050b0d4	ret
000000000050b0d8	mov	x0, x9
000000000050b0dc	bl	__ZNKSt3__16vectorIdNS_9allocatorIdEEE20__throw_length_errorB8ue170006Ev
```

### `ccStatistics::ccStatistics(std::__1::vector<double, std::__1::allocator<double>> const&)`

- **符号原名**：`__ZN12ccStatisticsC2ERKNSt3__16vectorIdNS0_9allocatorIdEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：41 行

```asm
000000000050aee8	stp	x24, x23, [sp, #-0x40]!
000000000050aeec	stp	x22, x21, [sp, #0x10]
000000000050aef0	stp	x20, x19, [sp, #0x20]
000000000050aef4	stp	x29, x30, [sp, #0x30]
000000000050aef8	add	x29, sp, #0x30
000000000050aefc	mov	x19, x0
000000000050af00	strb	wzr, [x0]
000000000050af04	movi.2d	v0, #0000000000000000
000000000050af08	mov	x21, x0
000000000050af0c	str	q0, [x21, #0x8]!
000000000050af10	stur	q0, [x0, #0x18]
000000000050af14	stur	q0, [x0, #0x28]
000000000050af18	stur	q0, [x0, #0x34]
000000000050af1c	ldp	x8, x9, [x1]
000000000050af20	cmp	x9, x8
000000000050af24	b.eq	0x50af58
000000000050af28	mov	x20, x1
000000000050af2c	mov	x22, #0x0
000000000050af30	mov	x23, #0x0
000000000050af34	add	x1, x8, x22
000000000050af38	mov	x0, x19
000000000050af3c	bl	__ZN12ccStatistics8AddDatumERKd
000000000050af40	add	x23, x23, #0x1
000000000050af44	ldp	x8, x9, [x20]
000000000050af48	sub	x9, x9, x8
000000000050af4c	add	x22, x22, #0x8
000000000050af50	cmp	x23, x9, asr #3
000000000050af54	b.lo	0x50af34
000000000050af58	mov	x0, x19
000000000050af5c	ldp	x29, x30, [sp, #0x30]
000000000050af60	ldp	x20, x19, [sp, #0x20]
000000000050af64	ldp	x22, x21, [sp, #0x10]
000000000050af68	ldp	x24, x23, [sp], #0x40
000000000050af6c	ret
000000000050af70	mov	x20, x0
000000000050af74	ldr	x0, [x21]
000000000050af78	cbz	x0, 0x50af84
000000000050af7c	str	x0, [x19, #0x10]
000000000050af80	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050af84	mov	x0, x20
000000000050af88	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccStatistics::Median() const`

- **符号原名**：`__ZNK12ccStatistics6MedianEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：39 行

```asm
000000000050b134	sub	sp, sp, #0x50
000000000050b138	stp	d9, d8, [sp, #0x20]
000000000050b13c	stp	x20, x19, [sp, #0x30]
000000000050b140	stp	x29, x30, [sp, #0x40]
000000000050b144	add	x29, sp, #0x40
000000000050b148	ldp	x1, x2, [x0, #0x8]
000000000050b14c	cmp	x1, x2
000000000050b150	b.eq	0x50b198
000000000050b154	stp	xzr, xzr, [sp]
000000000050b158	str	xzr, [sp, #0x10]
000000000050b15c	sub	x8, x2, x1
000000000050b160	asr	x3, x8, #3
000000000050b164	mov	x0, sp
000000000050b168	bl	__ZNSt3__16vectorIdNS_9allocatorIdEEE16__init_with_sizeB8ue170006IPdS5_EEvT_T0_m
000000000050b16c	ldp	x0, x1, [sp]
000000000050b170	add	x2, sp, #0x18
000000000050b174	bl	0x8890dc ; symbol stub for: __ZNSt3__16__sortIRNS_6__lessIddEEPdEEvT0_S5_T_
000000000050b178	ldp	x0, x8, [sp]
000000000050b17c	sub	x8, x8, x0
000000000050b180	asr	x8, x8, #1
000000000050b184	and	x8, x8, #0xfffffffffffffff8
000000000050b188	ldr	d8, [x0, x8]
000000000050b18c	str	x0, [sp, #0x8]
000000000050b190	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050b194	b	0x50b19c
000000000050b198	movi	d8, #0000000000000000
000000000050b19c	fmov	d0, d8
000000000050b1a0	ldp	x29, x30, [sp, #0x40]
000000000050b1a4	ldp	x20, x19, [sp, #0x30]
000000000050b1a8	ldp	d9, d8, [sp, #0x20]
000000000050b1ac	add	sp, sp, #0x50
000000000050b1b0	ret
000000000050b1b4	mov	x19, x0
000000000050b1b8	ldr	x0, [sp]
000000000050b1bc	cbz	x0, 0x50b1c8
000000000050b1c0	str	x0, [sp, #0x8]
000000000050b1c4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050b1c8	mov	x0, x19
000000000050b1cc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccStatistics::ccStatistics()`

- **符号原名**：`__ZN12ccStatisticsC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
00000000003efd90	stp	x20, x19, [sp, #-0x20]!
00000000003efd94	stp	x29, x30, [sp, #0x10]
00000000003efd98	add	x29, sp, #0x10
00000000003efd9c	mov	x19, x0
00000000003efda0	mov	x20, x0
00000000003efda4	str	xzr, [x20, #0x8]!
00000000003efda8	stp	xzr, xzr, [x0, #0x10]
00000000003efdac	bl	__ZN12ccStatistics4InitEv
00000000003efdb0	strb	wzr, [x19]
00000000003efdb4	mov	x0, x19
00000000003efdb8	ldp	x29, x30, [sp, #0x10]
00000000003efdbc	ldp	x20, x19, [sp], #0x20
00000000003efdc0	ret
00000000003efdc4	mov	x8, x20
00000000003efdc8	mov	x20, x0
00000000003efdcc	ldr	x0, [x8]
00000000003efdd0	cbz	x0, 0x3efddc
00000000003efdd4	str	x0, [x19, #0x10]
00000000003efdd8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003efddc	mov	x0, x20
00000000003efde0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccStatistics::StandardDeviation(int, double const&, double const&, bool)`

- **符号原名**：`__ZN12ccStatistics17StandardDeviationEiRKdS1_b`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
000000000050b0e4	movi	d0, #0000000000000000
000000000050b0e8	cmp	w0, #0x2
000000000050b0ec	b.lt	0x50b130
000000000050b0f0	scvtf	d0, w0
000000000050b0f4	ldr	d1, [x2]
000000000050b0f8	ldr	d2, [x1]
000000000050b0fc	fneg	d3, d2
000000000050b100	fmul	d2, d2, d3
000000000050b104	fmadd	d1, d0, d1, d2
000000000050b108	fabs	d1, d1
000000000050b10c	cbz	w3, 0x50b128
000000000050b110	fmov	d2, #-1.00000000
000000000050b114	fadd	d2, d0, d2
000000000050b118	fmul	d0, d2, d0
000000000050b11c	fdiv	d0, d1, d0
000000000050b120	fsqrt	d0, d0
000000000050b124	ret
000000000050b128	fsqrt	d1, d1
000000000050b12c	fdiv	d0, d1, d0
000000000050b130	ret
```


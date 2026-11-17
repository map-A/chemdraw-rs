# 类反汇编规范：`CwPictBase`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：24

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CwPictBase::BitmapData::BitmapData(unsigned long, unsigned long)` | 20 | Medium |
| `CwPictBase::BitmapData::BitmapData(unsigned long, unsigned long)` | 1 | Trivial/Inline |
| `CwPictBase::BitmapData::GetWidth() const` | 2 | Trivial/Inline |
| `CwPictBase::BitmapData::GetHeight() const` | 2 | Trivial/Inline |
| `CwPictBase::BitmapData::GetPixelData() const` | 2 | Trivial/Inline |
| `CwPictBase::BitmapData::GetPixelData()` | 2 | Trivial/Inline |
| `CwPictBase::CwPictBase()` | 11 | Medium |
| `CwPictBase::CwPictBase()` | 11 | Medium |
| `CwPictBase::~CwPictBase()` | 13 | Medium |
| `CwPictBase::~CwPictBase()` | 13 | Medium |
| `CwPictBase::~CwPictBase()` | 13 | Medium |
| `CwPictBase::GetBitmapData(cs::RectTemplate<int> const&, CDColor const&) const` | 4 | Trivial/Inline |
| `CwPictBase::HasFormatData(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 8 | Medium |
| `CwPictBase::GetFormatData(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 20 | Medium |
| `CwPictBase::GetFormatUncompressedSize(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 7 | Medium |
| `CwPictBase::SetFormatData(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 25 | Medium |
| `CwPictBase::SetFormatUncompressedSize(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned int const&)` | 17 | Medium |
| `CwPictBase::GetAvailableFormats() const` | 46 | Complex |
| `CwPictBase::CanDraw() const` | 2 | Trivial/Inline |
| `CwPictBase::LoadPicture()` | 169 | Complex |
| `CwPictBase::GetPictureBounds() const` | 4 | Trivial/Inline |
| `CwPictBase::SetPictureBounds(cs::RectTemplate<double>)` | 4 | Trivial/Inline |
| `CwPictBase::GeneratePNGRepresentation() const` | 3 | Trivial/Inline |
| `CwPictBase::LoadBitmap(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cs::RectTemplate<int>&)` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CwPictBase::LoadPicture()`

- **符号原名**：`__ZN10CwPictBase11LoadPictureEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：169 行

```asm
00000000003c3488	sub	sp, sp, #0x100
00000000003c348c	stp	x24, x23, [sp, #0xc0]
00000000003c3490	stp	x22, x21, [sp, #0xd0]
00000000003c3494	stp	x20, x19, [sp, #0xe0]
00000000003c3498	stp	x29, x30, [sp, #0xf0]
00000000003c349c	add	x29, sp, #0xf0
00000000003c34a0	mov	x19, x0
00000000003c34a4	adrp	x8, 695 ; 0x67a000
00000000003c34a8	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000003c34ac	ldr	x8, [x8]
00000000003c34b0	stur	x8, [x29, #-0x38]
00000000003c34b4	adrp	x1, 597 ; 0x618000
00000000003c34b8	add	x1, x1, #0x4ea ; literal pool for: "image/png"
00000000003c34bc	add	x20, sp, #0x28
00000000003c34c0	add	x0, sp, #0x28
00000000003c34c4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003c34c8	add	x20, x20, #0x18
00000000003c34cc	adrp	x1, 597 ; 0x618000
00000000003c34d0	add	x1, x1, #0x4c8 ; literal pool for: "image/tiff"
00000000003c34d4	mov	x0, x20
00000000003c34d8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003c34dc	add	x21, sp, #0x28
00000000003c34e0	add	x20, x21, #0x30
00000000003c34e4	adrp	x1, 597 ; 0x618000
00000000003c34e8	add	x1, x1, #0x4be ; literal pool for: "image/bmp"
00000000003c34ec	mov	x0, x20
00000000003c34f0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003c34f4	add	x20, x21, #0x48
00000000003c34f8	adrp	x1, 597 ; 0x618000
00000000003c34fc	add	x1, x1, #0x4d3 ; literal pool for: "image/jpeg"
00000000003c3500	mov	x0, x20
00000000003c3504	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003c3508	add	x21, sp, #0x28
00000000003c350c	add	x20, x21, #0x60
00000000003c3510	adrp	x1, 597 ; 0x618000
00000000003c3514	add	x1, x1, #0x4b4 ; literal pool for: "image/gif"
00000000003c3518	mov	x0, x20
00000000003c351c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003c3520	add	x20, x21, #0x78
00000000003c3524	adrp	x1, 598 ; 0x619000
00000000003c3528	add	x1, x1, #0x715 ; literal pool for: "image/x-pict"
00000000003c352c	mov	x0, x20
00000000003c3530	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003c3534	add	x20, sp, #0x28
00000000003c3538	add	x0, sp, #0x10
00000000003c353c	add	x1, sp, #0x28
00000000003c3540	mov	x3, sp
00000000003c3544	mov	w2, #0x6
00000000003c3548	bl	__ZNSt3__13setINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEEC2B8ue170006ESt16initializer_listIS6_ERKS8_
00000000003c354c	mov	x21, #0x0
00000000003c3550	add	x8, x20, x21
00000000003c3554	ldrsb	w9, [x8, #0x8f]
00000000003c3558	tbz	w9, #0x1f, 0x3c3564
00000000003c355c	ldr	x0, [x8, #0x78]
00000000003c3560	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c3564	sub	x21, x21, #0x18
00000000003c3568	cmn	x21, #0x90
00000000003c356c	b.ne	0x3c3550
00000000003c3570	ldr	x23, [sp, #0x10]
00000000003c3574	add	x8, sp, #0x10
00000000003c3578	add	x22, x8, #0x8
00000000003c357c	cmp	x23, x22
00000000003c3580	b.eq	0x3c3650
00000000003c3584	add	x20, x19, #0x28
00000000003c3588	add	x21, x23, #0x20
00000000003c358c	mov	x0, x20
00000000003c3590	mov	x1, x21
00000000003c3594	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN10CwPictBase10FormatInfoEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE14__count_uniqueIS7_EEmRKT_
00000000003c3598	cbnz	x0, 0x3c35d8
00000000003c359c	ldr	x9, [x23, #0x8]
00000000003c35a0	cbz	x9, 0x3c35b4
00000000003c35a4	mov	x8, x9
00000000003c35a8	ldr	x9, [x9]
00000000003c35ac	cbnz	x9, 0x3c35a4
00000000003c35b0	b	0x3c35c8
00000000003c35b4	ldr	x8, [x23, #0x10]
00000000003c35b8	ldr	x9, [x8]
00000000003c35bc	cmp	x9, x23
00000000003c35c0	mov	x23, x8
00000000003c35c4	b.ne	0x3c35b4
00000000003c35c8	mov	x23, x8
00000000003c35cc	cmp	x8, x22
00000000003c35d0	b.ne	0x3c3588
00000000003c35d4	b	0x3c3650
00000000003c35d8	add	x20, x19, #0x8
00000000003c35dc	mov	x8, sp
00000000003c35e0	mov	x0, x20
00000000003c35e4	bl	__Z18InternToScreenRectRKN2cs12RectTemplateIdEE
00000000003c35e8	add	x8, sp, #0x28
00000000003c35ec	mov	x0, x19
00000000003c35f0	mov	x1, x21
00000000003c35f4	bl	__ZNK10CwPictBase13GetFormatDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003c35f8	ldr	x8, [x19]
00000000003c35fc	ldr	x8, [x8, #0x30]
00000000003c3600	add	x1, sp, #0x28
00000000003c3604	mov	x2, sp
00000000003c3608	mov	x0, x19
00000000003c360c	blr	x8
00000000003c3610	mov	x19, x0
00000000003c3614	ldrsb	w8, [sp, #0x3f]
00000000003c3618	tbnz	w8, #0x1f, 0x3c362c
00000000003c361c	cbz	w19, 0x3c3638
00000000003c3620	movi.2d	v0, #0000000000000000
00000000003c3624	stp	q0, q0, [x20]
00000000003c3628	b	0x3c3650
00000000003c362c	ldr	x0, [sp, #0x28]
00000000003c3630	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c3634	cbnz	w19, 0x3c3620
00000000003c3638	add	x8, sp, #0x28
00000000003c363c	mov	x0, sp
00000000003c3640	bl	__Z18ScreenToInternRectRKN2cs12RectTemplateIiEE
00000000003c3644	ldur	q0, [sp, #0x28]
00000000003c3648	ldur	q1, [sp, #0x38]
00000000003c364c	stp	q0, q1, [x20]
00000000003c3650	ldr	x1, [sp, #0x18]
00000000003c3654	add	x0, sp, #0x10
00000000003c3658	bl	__ZNSt3__16__treeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000003c365c	ldur	x8, [x29, #-0x38]
00000000003c3660	adrp	x9, 695 ; 0x67a000
00000000003c3664	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000003c3668	ldr	x9, [x9]
00000000003c366c	cmp	x9, x8
00000000003c3670	b.ne	0x3c368c
00000000003c3674	ldp	x29, x30, [sp, #0xf0]
00000000003c3678	ldp	x20, x19, [sp, #0xe0]
00000000003c367c	ldp	x22, x21, [sp, #0xd0]
00000000003c3680	ldp	x24, x23, [sp, #0xc0]
00000000003c3684	add	sp, sp, #0x100
00000000003c3688	ret
00000000003c368c	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000003c3690	b	0x3c3714
00000000003c3694	mov	x19, x0
00000000003c3698	ldrsb	w8, [sp, #0x3f]
00000000003c369c	tbz	w8, #0x1f, 0x3c3718
00000000003c36a0	ldr	x0, [sp, #0x28]
00000000003c36a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c36a8	b	0x3c3718
00000000003c36ac	b	0x3c3714
00000000003c36b0	b	0x3c3714
00000000003c36b4	mov	x19, x0
00000000003c36b8	mov	x21, #0x0
00000000003c36bc	add	x8, x20, x21
00000000003c36c0	ldrsb	w9, [x8, #0x8f]
00000000003c36c4	tbz	w9, #0x1f, 0x3c36d0
00000000003c36c8	ldr	x0, [x8, #0x78]
00000000003c36cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c36d0	sub	x21, x21, #0x18
00000000003c36d4	cmn	x21, #0x90
00000000003c36d8	b.ne	0x3c36bc
00000000003c36dc	b	0x3c3724
00000000003c36e0	mov	x19, x0
00000000003c36e4	b	0x3c3724
00000000003c36e8	mov	x19, x0
00000000003c36ec	add	x21, sp, #0x28
00000000003c36f0	sub	x22, x20, #0x18
00000000003c36f4	ldursb	w8, [x20, #-0x1]
00000000003c36f8	tbz	w8, #0x1f, 0x3c3704
00000000003c36fc	ldur	x0, [x20, #-0x18]
00000000003c3700	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c3704	mov	x20, x22
00000000003c3708	cmp	x22, x21
00000000003c370c	b.ne	0x3c36f0
00000000003c3710	b	0x3c3724
00000000003c3714	mov	x19, x0
00000000003c3718	ldr	x1, [sp, #0x18]
00000000003c371c	add	x0, sp, #0x10
00000000003c3720	bl	__ZNSt3__16__treeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000003c3724	mov	x0, x19
00000000003c3728	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwPictBase::GetAvailableFormats() const`

- **符号原名**：`__ZNK10CwPictBase19GetAvailableFormatsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：46 行

```asm
00000000003c33c8	sub	sp, sp, #0x40
00000000003c33cc	stp	x22, x21, [sp, #0x10]
00000000003c33d0	stp	x20, x19, [sp, #0x20]
00000000003c33d4	stp	x29, x30, [sp, #0x30]
00000000003c33d8	add	x29, sp, #0x30
00000000003c33dc	stp	xzr, xzr, [x8]
00000000003c33e0	str	xzr, [x8, #0x10]
00000000003c33e4	ldr	x21, [x0, #0x28]
00000000003c33e8	add	x20, x0, #0x30
00000000003c33ec	cmp	x21, x20
00000000003c33f0	b.eq	0x3c3454
00000000003c33f4	mov	x19, x8
00000000003c33f8	add	x1, x21, #0x20
00000000003c33fc	ldp	x8, x9, [x19, #0x8]
00000000003c3400	cmp	x8, x9
00000000003c3404	b.eq	0x3c3414
00000000003c3408	mov	x0, x19
00000000003c340c	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE22__construct_one_at_endB8ue170006IJRKS6_EEEvDpOT_
00000000003c3410	b	0x3c341c
00000000003c3414	mov	x0, x19
00000000003c3418	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE21__push_back_slow_pathIRKS6_EEvOT_
00000000003c341c	ldr	x9, [x21, #0x8]
00000000003c3420	cbz	x9, 0x3c3434
00000000003c3424	mov	x8, x9
00000000003c3428	ldr	x9, [x9]
00000000003c342c	cbnz	x9, 0x3c3424
00000000003c3430	b	0x3c3448
00000000003c3434	ldr	x8, [x21, #0x10]
00000000003c3438	ldr	x9, [x8]
00000000003c343c	cmp	x9, x21
00000000003c3440	mov	x21, x8
00000000003c3444	b.ne	0x3c3434
00000000003c3448	mov	x21, x8
00000000003c344c	cmp	x8, x20
00000000003c3450	b.ne	0x3c33f8
00000000003c3454	ldp	x29, x30, [sp, #0x30]
00000000003c3458	ldp	x20, x19, [sp, #0x20]
00000000003c345c	ldp	x22, x21, [sp, #0x10]
00000000003c3460	add	sp, sp, #0x40
00000000003c3464	ret
00000000003c3468	mov	x20, x0
00000000003c346c	str	x19, [sp, #0x8]
00000000003c3470	add	x0, sp, #0x8
00000000003c3474	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000003c3478	mov	x0, x20
00000000003c347c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwPictBase::SetFormatData(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN10CwPictBase13SetFormatDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
00000000003c3320	sub	sp, sp, #0x30
00000000003c3324	stp	x20, x19, [sp, #0x10]
00000000003c3328	stp	x29, x30, [sp, #0x20]
00000000003c332c	add	x29, sp, #0x20
00000000003c3330	ldrb	w8, [x2, #0x17]
00000000003c3334	sxtb	w9, w8
00000000003c3338	ldr	x10, [x2, #0x8]
00000000003c333c	cmp	w9, #0x0
00000000003c3340	csel	x8, x10, x8, lt
00000000003c3344	cbz	x8, 0x3c3374
00000000003c3348	mov	x19, x2
00000000003c334c	add	x0, x0, #0x28
00000000003c3350	str	x1, [sp, #0x8]
00000000003c3354	adrp	x2, 695 ; 0x67a000
00000000003c3358	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003c335c	add	x3, sp, #0x8
00000000003c3360	mov	x4, sp
00000000003c3364	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN10CwPictBase10FormatInfoEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSL_IJEEEEEENS_4pairINS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
00000000003c3368	add	x0, x0, #0x38
00000000003c336c	mov	x1, x19
00000000003c3370	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000003c3374	ldp	x29, x30, [sp, #0x20]
00000000003c3378	ldp	x20, x19, [sp, #0x10]
00000000003c337c	add	sp, sp, #0x30
00000000003c3380	ret
```

### `CwPictBase::BitmapData::BitmapData(unsigned long, unsigned long)`

- **符号原名**：`__ZN10CwPictBase10BitmapDataC2Emm`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
00000000003c30b4	stp	x20, x19, [sp, #-0x20]!
00000000003c30b8	stp	x29, x30, [sp, #0x10]
00000000003c30bc	add	x29, sp, #0x10
00000000003c30c0	mov	x19, x0
00000000003c30c4	stp	xzr, xzr, [x0]
00000000003c30c8	stp	xzr, x1, [x0, #0x10]
00000000003c30cc	mul	x1, x2, x1
00000000003c30d0	str	x2, [x0, #0x20]
00000000003c30d4	bl	__ZNSt3__16vectorIN10CwPictBase10BitmapData11ARGB32PixelENS_9allocatorIS3_EEE6resizeEm
00000000003c30d8	mov	x0, x19
00000000003c30dc	ldp	x29, x30, [sp, #0x10]
00000000003c30e0	ldp	x20, x19, [sp], #0x20
00000000003c30e4	ret
00000000003c30e8	mov	x20, x0
00000000003c30ec	ldr	x0, [x19]
00000000003c30f0	cbz	x0, 0x3c30fc
00000000003c30f4	str	x0, [x19, #0x8]
00000000003c30f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c30fc	mov	x0, x20
00000000003c3100	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwPictBase::GetFormatData(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK10CwPictBase13GetFormatDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
00000000003c3278	stp	x20, x19, [sp, #-0x20]!
00000000003c327c	stp	x29, x30, [sp, #0x10]
00000000003c3280	add	x29, sp, #0x10
00000000003c3284	mov	x19, x8
00000000003c3288	add	x0, x0, #0x28
00000000003c328c	bl	__ZNKSt3__13mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN10CwPictBase10FormatInfoENS_4lessIS6_EENS4_INS_4pairIKS6_S8_EEEEE2atERSC_
00000000003c3290	ldrsb	w8, [x0, #0x17]
00000000003c3294	tbnz	w8, #0x1f, 0x3c32b4
00000000003c3298	ldr	q0, [x0]
00000000003c329c	str	q0, [x19]
00000000003c32a0	ldr	x8, [x0, #0x10]
00000000003c32a4	str	x8, [x19, #0x10]
00000000003c32a8	ldp	x29, x30, [sp, #0x10]
00000000003c32ac	ldp	x20, x19, [sp], #0x20
00000000003c32b0	ret
00000000003c32b4	ldp	x1, x2, [x0]
00000000003c32b8	mov	x0, x19
00000000003c32bc	ldp	x29, x30, [sp, #0x10]
00000000003c32c0	ldp	x20, x19, [sp], #0x20
00000000003c32c4	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
```

### `CwPictBase::SetFormatUncompressedSize(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned int const&)`

- **符号原名**：`__ZN10CwPictBase25SetFormatUncompressedSizeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKj`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000003c3384	sub	sp, sp, #0x30
00000000003c3388	stp	x20, x19, [sp, #0x10]
00000000003c338c	stp	x29, x30, [sp, #0x20]
00000000003c3390	add	x29, sp, #0x20
00000000003c3394	ldr	w19, [x2]
00000000003c3398	add	x0, x0, #0x28
00000000003c339c	str	x1, [sp, #0x8]
00000000003c33a0	adrp	x2, 695 ; 0x67a000
00000000003c33a4	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003c33a8	add	x3, sp, #0x8
00000000003c33ac	mov	x4, sp
00000000003c33b0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN10CwPictBase10FormatInfoEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSL_IJEEEEEENS_4pairINS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
00000000003c33b4	str	w19, [x0, #0x50]
00000000003c33b8	ldp	x29, x30, [sp, #0x20]
00000000003c33bc	ldp	x20, x19, [sp, #0x10]
00000000003c33c0	add	sp, sp, #0x30
00000000003c33c4	ret
```

### `CwPictBase::~CwPictBase()`

- **符号原名**：`__ZN10CwPictBaseD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
00000000003c31ac	stp	x20, x19, [sp, #-0x20]!
00000000003c31b0	stp	x29, x30, [sp, #0x10]
00000000003c31b4	add	x29, sp, #0x10
00000000003c31b8	mov	x19, x0
00000000003c31bc	adrp	x8, 737 ; 0x6a4000
00000000003c31c0	add	x8, x8, #0x2b8
00000000003c31c4	str	x8, [x0], #0x28
00000000003c31c8	ldr	x1, [x19, #0x30]
00000000003c31cc	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN10CwPictBase10FormatInfoEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
00000000003c31d0	mov	x0, x19
00000000003c31d4	ldp	x29, x30, [sp, #0x10]
00000000003c31d8	ldp	x20, x19, [sp], #0x20
00000000003c31dc	ret
```

### `CwPictBase::~CwPictBase()`

- **符号原名**：`__ZN10CwPictBaseD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
00000000003c31e0	stp	x20, x19, [sp, #-0x20]!
00000000003c31e4	stp	x29, x30, [sp, #0x10]
00000000003c31e8	add	x29, sp, #0x10
00000000003c31ec	mov	x19, x0
00000000003c31f0	adrp	x8, 737 ; 0x6a4000
00000000003c31f4	add	x8, x8, #0x2b8
00000000003c31f8	str	x8, [x0], #0x28
00000000003c31fc	ldr	x1, [x19, #0x30]
00000000003c3200	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN10CwPictBase10FormatInfoEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
00000000003c3204	mov	x0, x19
00000000003c3208	ldp	x29, x30, [sp, #0x10]
00000000003c320c	ldp	x20, x19, [sp], #0x20
00000000003c3210	ret
```

### `CwPictBase::~CwPictBase()`

- **符号原名**：`__ZN10CwPictBaseD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
00000000003c3214	stp	x20, x19, [sp, #-0x20]!
00000000003c3218	stp	x29, x30, [sp, #0x10]
00000000003c321c	add	x29, sp, #0x10
00000000003c3220	mov	x19, x0
00000000003c3224	adrp	x8, 737 ; 0x6a4000
00000000003c3228	add	x8, x8, #0x2b8
00000000003c322c	str	x8, [x0], #0x28
00000000003c3230	ldr	x1, [x19, #0x30]
00000000003c3234	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN10CwPictBase10FormatInfoEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
00000000003c3238	mov	x0, x19
00000000003c323c	ldp	x29, x30, [sp, #0x10]
00000000003c3240	ldp	x20, x19, [sp], #0x20
00000000003c3244	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `CwPictBase::CwPictBase()`

- **符号原名**：`__ZN10CwPictBaseC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
00000000003c3154	adrp	x8, 737 ; 0x6a4000
00000000003c3158	add	x8, x8, #0x2b8
00000000003c315c	str	x8, [x0]
00000000003c3160	movi.2d	v0, #0000000000000000
00000000003c3164	stur	q0, [x0, #0x8]
00000000003c3168	stur	q0, [x0, #0x18]
00000000003c316c	str	xzr, [x0, #0x38]
00000000003c3170	mov	x8, x0
00000000003c3174	str	xzr, [x8, #0x30]!
00000000003c3178	str	x8, [x0, #0x28]
00000000003c317c	ret
```

### `CwPictBase::CwPictBase()`

- **符号原名**：`__ZN10CwPictBaseC1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
00000000003c3180	adrp	x8, 737 ; 0x6a4000
00000000003c3184	add	x8, x8, #0x2b8
00000000003c3188	str	x8, [x0]
00000000003c318c	movi.2d	v0, #0000000000000000
00000000003c3190	stur	q0, [x0, #0x8]
00000000003c3194	stur	q0, [x0, #0x18]
00000000003c3198	str	xzr, [x0, #0x38]
00000000003c319c	mov	x8, x0
00000000003c31a0	str	xzr, [x8, #0x30]!
00000000003c31a4	str	x8, [x0, #0x28]
00000000003c31a8	ret
```

### `CwPictBase::HasFormatData(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK10CwPictBase13HasFormatDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
00000000003c3258	stp	x29, x30, [sp, #-0x10]!
00000000003c325c	mov	x29, sp
00000000003c3260	add	x0, x0, #0x28
00000000003c3264	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN10CwPictBase10FormatInfoEEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE14__count_uniqueIS7_EEmRKT_
00000000003c3268	cmp	x0, #0x0
00000000003c326c	cset	w0, ne
00000000003c3270	ldp	x29, x30, [sp], #0x10
00000000003c3274	ret
```

### `CwPictBase::GetFormatUncompressedSize(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK10CwPictBase25GetFormatUncompressedSizeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
00000000003c3304	stp	x29, x30, [sp, #-0x10]!
00000000003c3308	mov	x29, sp
00000000003c330c	add	x0, x0, #0x28
00000000003c3310	bl	__ZNKSt3__13mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN10CwPictBase10FormatInfoENS_4lessIS6_EENS4_INS_4pairIKS6_S8_EEEEE2atERSC_
00000000003c3314	ldr	w0, [x0, #0x18]
00000000003c3318	ldp	x29, x30, [sp], #0x10
00000000003c331c	ret
```


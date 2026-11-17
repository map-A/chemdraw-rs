# 类反汇编规范：`LigandNode`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：26

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `LigandNode::PurgeHeldStereo()` | 394 | Complex |
| `LigandNode::HasStashedLocant(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 23 | Medium |
| `LigandNode::HasAttachOut() const` | 16 | Medium |
| `LigandNode::HasAttachIn() const` | 21 | Medium |
| `LigandNode::TotalAttachOut() const` | 26 | Medium |
| `LigandNode::TotalAttachIn() const` | 27 | Medium |
| `LigandNode::FirstAttachOutOrder() const` | 20 | Medium |
| `LigandNode::HighestAttachOutOrder() const` | 26 | Medium |
| `LigandNode::TotalCharge() const` | 18 | Medium |
| `LigandNode::NumAcidTermini(bool) const` | 33 | Complex |
| `LigandNode::ZwitterionCount() const` | 32 | Medium |
| `LigandNode::AmbigValences() const` | 37 | Complex |
| `LigandNode::LigandNode(LigandNode const&)` | 77 | Complex |
| `LigandNode::LigandNode(LigandNode const&)` | 1 | Trivial/Inline |
| `LigandNode::LigandNode()` | 69 | Complex |
| `LigandNode::LigandNode()` | 1 | Trivial/Inline |
| `LigandNode::LigandNode(nomToken const&)` | 16 | Medium |
| `LigandNode::LigandNode(nomToken const&)` | 16 | Medium |
| `LigandNode::LigandNode(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 16 | Medium |
| `LigandNode::LigandNode(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 16 | Medium |
| `LigandNode::LigandNode(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, nomTokenType, nomTokenSubtype)` | 16 | Medium |
| `LigandNode::LigandNode(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, nomTokenType, nomTokenSubtype)` | 16 | Medium |
| `LigandNode::~LigandNode()` | 36 | Complex |
| `LigandNode::~LigandNode()` | 1 | Trivial/Inline |
| `LigandNode::~LigandNode()` | 5 | Medium |
| `LigandNode::HasSpaceBefore() const` | 4 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `LigandNode::PurgeHeldStereo()`

- **符号原名**：`__ZN10LigandNode15PurgeHeldStereoEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：394 行

```asm
00000000000083a0	sub	sp, sp, #0x90
00000000000083a4	stp	x28, x27, [sp, #0x30]
00000000000083a8	stp	x26, x25, [sp, #0x40]
00000000000083ac	stp	x24, x23, [sp, #0x50]
00000000000083b0	stp	x22, x21, [sp, #0x60]
00000000000083b4	stp	x20, x19, [sp, #0x70]
00000000000083b8	stp	x29, x30, [sp, #0x80]
00000000000083bc	add	x29, sp, #0x80
00000000000083c0	ldp	x8, x9, [x0, #0x1b0]
00000000000083c4	cmp	x8, x9
00000000000083c8	b.eq	0x88f4
00000000000083cc	mov	x20, x0
00000000000083d0	add	x27, x0, #0x1b0
00000000000083d4	mov	x1, x27
00000000000083d8	mov	x2, #0x0
00000000000083dc	mov	x3, #0x0
00000000000083e0	bl	__ZL16DekekIfNecessaryP10LigandNodeRKNSt3__16vectorI9StereoObjNS1_9allocatorIS3_EEEEPNS1_10unique_ptrI10ccMoleculeNS1_14default_deleteISA_EEEEPNS9_IS6_NSB_IS6_EEEE
00000000000083e4	mov	x0, x20
00000000000083e8	mov	w1, #0x0
00000000000083ec	mov	w2, #0x0
00000000000083f0	bl	__ZN8nomToken8CleanMolEbb
00000000000083f4	mov	w0, #0x178
00000000000083f8	bl	0x889298 ; symbol stub for: __Znwm
00000000000083fc	mov	x19, x0
0000000000008400	add	x22, x20, #0x48
0000000000008404	mov	x1, x22
0000000000008408	mov	w2, #0x1
000000000000840c	mov	w3, #0x1
0000000000008410	mov	w4, #0x0
0000000000008414	mov	w5, #0x0
0000000000008418	bl	__ZN11ccStereoCIPC1ERK10ccMoleculeNS_29ccCIPCalculateUnspecifiedTypeEbbb
000000000000841c	mov	x0, x19
0000000000008420	bl	__ZNK11ccStereoCIP20AnyItemsUndeterminedEv
0000000000008424	mov	x23, x0
0000000000008428	ldp	x25, x8, [x20, #0x1b0]
000000000000842c	cmp	x25, x8
0000000000008430	b.eq	0x8508
0000000000008434	mov	w21, #0x1
0000000000008438	mov	w26, #0xc
000000000000843c	movk	w26, #0x1, lsl #16
0000000000008440	ldr	w1, [x25, #0x4c]
0000000000008444	cmn	w1, #0x1
0000000000008448	b.eq	0x84f8
000000000000844c	ldr	w8, [x25, #0x48]
0000000000008450	cmp	w8, #0x10
0000000000008454	b.hi	0x84f8
0000000000008458	lsl	w8, w21, w8
000000000000845c	tst	w8, w26
0000000000008460	b.eq	0x8474
0000000000008464	mov	x0, x19
0000000000008468	mov	w2, #0x1
000000000000846c	bl	__ZNK11ccStereoCIP13GetAtomStereoEib
0000000000008470	b	0x84f0
0000000000008474	tst	w8, #0xc0
0000000000008478	b.eq	0x84f8
000000000000847c	mov	w24, #0x0
0000000000008480	ldr	w1, [x25, #0x4c]
0000000000008484	mov	x0, x20
0000000000008488	bl	__ZNK8nomToken5NatchEi
000000000000848c	cmp	w24, w0
0000000000008490	b.ge	0x8510
0000000000008494	ldr	w1, [x25, #0x4c]
0000000000008498	mov	x0, x20
000000000000849c	mov	x2, x24
00000000000084a0	bl	__ZNK8nomToken5BatchEii
00000000000084a4	ldr	x8, [x20, #0x140]
00000000000084a8	ldr	x8, [x8, w0, sxtw #3]
00000000000084ac	cbz	x8, 0x84d4
00000000000084b0	ldr	w8, [x8, #0x1c]
00000000000084b4	cmp	w8, #0x2
00000000000084b8	b.ne	0x84d4
00000000000084bc	ldr	w1, [x25, #0x4c]
00000000000084c0	mov	x0, x20
00000000000084c4	mov	x2, x24
00000000000084c8	bl	__ZNK8nomToken5BatchEii
00000000000084cc	mov	x1, x0
00000000000084d0	b	0x84d8
00000000000084d4	mov	w1, #-0x1
00000000000084d8	add	w24, w24, #0x1
00000000000084dc	cmn	w1, #0x1
00000000000084e0	b.eq	0x8480
00000000000084e4	mov	x0, x19
00000000000084e8	mov	w2, #0x1
00000000000084ec	bl	__ZNK11ccStereoCIP13GetBondStereoEib
00000000000084f0	cmp	w0, #0x1
00000000000084f4	b.eq	0x8510
00000000000084f8	add	x25, x25, #0xb8
00000000000084fc	ldr	x8, [x20, #0x1b8]
0000000000008500	cmp	x25, x8
0000000000008504	b.ne	0x8440
0000000000008508	ldr	x24, [x27]
000000000000850c	b	0x8534
0000000000008510	ldp	x24, x25, [x20, #0x1b0]
0000000000008514	cmp	x24, x25
0000000000008518	b.eq	0x85c4
000000000000851c	mov	w8, #-0x1
0000000000008520	mov	x9, x24
0000000000008524	str	w8, [x9, #0x4c]
0000000000008528	add	x9, x9, #0xb8
000000000000852c	cmp	x9, x25
0000000000008530	b.ne	0x8524
0000000000008534	cmp	x24, x25
0000000000008538	b.eq	0x85c0
000000000000853c	ldp	x9, x8, [x20, #0x128]
0000000000008540	sub	x8, x8, x9
0000000000008544	lsr	x21, x8, #3
0000000000008548	mov	x0, x24
000000000000854c	mov	x1, x20
0000000000008550	mov	x2, x19
0000000000008554	mov	w3, #0x1
0000000000008558	mov	w4, #0x1
000000000000855c	bl	__ZL14ApplyStereoObjRK9StereoObjP10LigandNodeRK11ccStereoCIPbb
0000000000008560	add	x24, x24, #0xb8
0000000000008564	ldr	x8, [x20, #0x1b8]
0000000000008568	cmp	x24, x8
000000000000856c	b.ne	0x8548
0000000000008570	ldp	x9, x8, [x20, #0x128]
0000000000008574	sub	x8, x8, x9
0000000000008578	lsr	x8, x8, #3
000000000000857c	cmp	w8, w21
0000000000008580	b.eq	0x85c4
0000000000008584	mov	w0, #0x178
0000000000008588	bl	0x889298 ; symbol stub for: __Znwm
000000000000858c	mov	x25, x0
0000000000008590	mov	x1, x22
0000000000008594	mov	w2, #0x1
0000000000008598	mov	w3, #0x1
000000000000859c	mov	w4, #0x0
00000000000085a0	mov	w5, #0x0
00000000000085a4	bl	__ZN11ccStereoCIPC1ERK10ccMoleculeNS_29ccCIPCalculateUnspecifiedTypeEbbb
00000000000085a8	mov	x0, x19
00000000000085ac	bl	__ZN11ccStereoCIPD1Ev
00000000000085b0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000085b4	ldr	x24, [x20, #0x1b8]
00000000000085b8	mov	x19, x25
00000000000085bc	b	0x85c4
00000000000085c0	mov	x24, x25
00000000000085c4	stp	x27, xzr, [sp, #0x8]
00000000000085c8	ldr	x8, [x27]
00000000000085cc	stp	xzr, xzr, [sp, #0x18]
00000000000085d0	subs	x26, x24, x8
00000000000085d4	b.eq	0x8708
00000000000085d8	mov	w27, #0x1
00000000000085dc	mov	w28, #0xc
00000000000085e0	movk	w28, #0x1, lsl #16
00000000000085e4	mov	x24, x8
00000000000085e8	ldr	w1, [x24, #0x4c]
00000000000085ec	cmn	w1, #0x1
00000000000085f0	b.eq	0x86bc
00000000000085f4	ldr	w8, [x24, #0x48]
00000000000085f8	cmp	w8, #0x10
00000000000085fc	b.hi	0x86bc
0000000000008600	lsl	w8, w27, w8
0000000000008604	tst	w8, w28
0000000000008608	b.eq	0x863c
000000000000860c	mov	x0, x19
0000000000008610	mov	w2, #0x1
0000000000008614	bl	__ZNK11ccStereoCIP13GetAtomStereoEib
0000000000008618	cbz	w0, 0x86d8
000000000000861c	ldr	w8, [x24, #0x48]
0000000000008620	cmp	w8, #0x10
0000000000008624	b.ne	0x86bc
0000000000008628	ldr	w1, [x24, #0x4c]
000000000000862c	mov	x0, x20
0000000000008630	mov	w2, #0x3
0000000000008634	bl	__ZN8nomToken13SetAtomStereoEi14ccStereoCodeNG
0000000000008638	b	0x86e4
000000000000863c	tst	w8, #0xc0
0000000000008640	b.eq	0x86bc
0000000000008644	mov	w25, #0x0
0000000000008648	ldr	w1, [x24, #0x4c]
000000000000864c	mov	x0, x20
0000000000008650	bl	__ZNK8nomToken5NatchEi
0000000000008654	cmp	w25, w0
0000000000008658	b.ge	0x86bc
000000000000865c	ldr	w1, [x24, #0x4c]
0000000000008660	mov	x0, x20
0000000000008664	mov	x2, x25
0000000000008668	bl	__ZNK8nomToken5BatchEii
000000000000866c	ldr	x8, [x20, #0x140]
0000000000008670	ldr	x8, [x8, w0, sxtw #3]
0000000000008674	cbz	x8, 0x869c
0000000000008678	ldr	w8, [x8, #0x1c]
000000000000867c	cmp	w8, #0x2
0000000000008680	b.ne	0x869c
0000000000008684	ldr	w1, [x24, #0x4c]
0000000000008688	mov	x0, x20
000000000000868c	mov	x2, x25
0000000000008690	bl	__ZNK8nomToken5BatchEii
0000000000008694	mov	x1, x0
0000000000008698	b	0x86a0
000000000000869c	mov	w1, #-0x1
00000000000086a0	add	w25, w25, #0x1
00000000000086a4	cmn	w1, #0x1
00000000000086a8	b.eq	0x8648
00000000000086ac	mov	x0, x19
00000000000086b0	mov	w2, #0x1
00000000000086b4	bl	__ZNK11ccStereoCIP13GetBondStereoEib
00000000000086b8	cbz	w0, 0x86f8
00000000000086bc	mov	x0, x24
00000000000086c0	mov	x1, x20
00000000000086c4	mov	x2, x19
00000000000086c8	mov	w3, #0x1
00000000000086cc	mov	w4, #0x0
00000000000086d0	bl	__ZL14ApplyStereoObjRK9StereoObjP10LigandNodeRK11ccStereoCIPbb
00000000000086d4	cbnz	w0, 0x86e4
00000000000086d8	add	x0, sp, #0x10
00000000000086dc	mov	x1, x24
00000000000086e0	bl	__ZNSt3__16vectorI9StereoObjNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
00000000000086e4	add	x24, x24, #0xb8
00000000000086e8	ldr	x8, [x20, #0x1b8]
00000000000086ec	cmp	x24, x8
00000000000086f0	b.ne	0x85e8
00000000000086f4	b	0x8708
00000000000086f8	add	x0, sp, #0x10
00000000000086fc	mov	x1, x24
0000000000008700	bl	__ZNSt3__16vectorI9StereoObjNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
0000000000008704	b	0x86e4
0000000000008708	add	x8, sp, #0x10
000000000000870c	ldr	x21, [sp, #0x8]
0000000000008710	cmp	x21, x8
0000000000008714	b.eq	0x8744
0000000000008718	ldp	x1, x2, [sp, #0x10]
000000000000871c	sub	x8, x2, x1
0000000000008720	asr	x8, x8, #3
0000000000008724	mov	x9, #0x37a7
0000000000008728	movk	x9, #0xe9bd, lsl #16
000000000000872c	movk	x9, #0x6f4d, lsl #32
0000000000008730	movk	x9, #0xd37a, lsl #48
0000000000008734	mul	x3, x8, x9
0000000000008738	mov	x0, x21
000000000000873c	bl	__ZNSt3__16vectorI9StereoObjNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
0000000000008740	ldr	x24, [x20, #0x1b8]
0000000000008744	ldr	x8, [x21]
0000000000008748	subs	x8, x24, x8
000000000000874c	b.eq	0x878c
0000000000008750	cmp	x8, x26
0000000000008754	b.eq	0x878c
0000000000008758	mov	w0, #0x178
000000000000875c	bl	0x889298 ; symbol stub for: __Znwm
0000000000008760	mov	x24, x0
0000000000008764	mov	x1, x22
0000000000008768	mov	w2, #0x1
000000000000876c	mov	w3, #0x1
0000000000008770	mov	w4, #0x0
0000000000008774	mov	w5, #0x0
0000000000008778	bl	__ZN11ccStereoCIPC1ERK10ccMoleculeNS_29ccCIPCalculateUnspecifiedTypeEbbb
000000000000877c	mov	x0, x19
0000000000008780	bl	__ZN11ccStereoCIPD1Ev
0000000000008784	bl	0x889280 ; symbol stub for: __ZdlPv
; ... (truncated 144 instructions)
```

### `LigandNode::LigandNode(LigandNode const&)`

- **符号原名**：`__ZN10LigandNodeC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：77 行

```asm
00000000002bca8c	stp	x26, x25, [sp, #-0x50]!
00000000002bca90	stp	x24, x23, [sp, #0x10]
00000000002bca94	stp	x22, x21, [sp, #0x20]
00000000002bca98	stp	x20, x19, [sp, #0x30]
00000000002bca9c	stp	x29, x30, [sp, #0x40]
00000000002bcaa0	add	x29, sp, #0x40
00000000002bcaa4	mov	x20, x1
00000000002bcaa8	mov	x19, x0
00000000002bcaac	bl	__ZN8nomTokenC2ERKS_
00000000002bcab0	adrp	x8, 1799 ; 0x9c3000
00000000002bcab4	add	x8, x8, #0xd68
00000000002bcab8	str	x8, [x0]
00000000002bcabc	movi.2d	v0, #0000000000000000
00000000002bcac0	str	q0, [x0, #0x370]
00000000002bcac4	ldrb	w8, [x20, #0x380]
00000000002bcac8	strb	w8, [x0, #0x380]
00000000002bcacc	ldrb	w8, [x20, #0x381]
00000000002bcad0	strb	w8, [x0, #0x381]
00000000002bcad4	add	x24, x0, #0x388
00000000002bcad8	add	x23, x0, #0x390
00000000002bcadc	str	q0, [x24]
00000000002bcae0	ldrb	w8, [x20, #0x398]
00000000002bcae4	strb	w8, [x0, #0x398]
00000000002bcae8	ldr	x21, [x20, #0x388]
00000000002bcaec	cbz	x21, 0x2bcb30
00000000002bcaf0	mov	x25, #0x0
00000000002bcaf4	mov	w0, #0x3a0
00000000002bcaf8	bl	0x889298 ; symbol stub for: __Znwm
00000000002bcafc	mov	x22, x0
00000000002bcb00	mov	x1, x21
00000000002bcb04	bl	__ZN10LigandNodeC2ERKS_
00000000002bcb08	add	x8, x25, #0x370
00000000002bcb0c	cmp	x25, #0x0
00000000002bcb10	csel	x8, x24, x8, eq
00000000002bcb14	str	x22, [x8]
00000000002bcb18	str	x25, [x22, #0x378]
00000000002bcb1c	ldr	x21, [x21, #0x370]
00000000002bcb20	mov	x25, x22
00000000002bcb24	cbnz	x21, 0x2bcaf4
00000000002bcb28	ldr	x22, [x23]
00000000002bcb2c	b	0x2bcb34
00000000002bcb30	mov	x22, #0x0
00000000002bcb34	ldr	x20, [x20, #0x390]
00000000002bcb38	cbz	x20, 0x2bcb70
00000000002bcb3c	mov	w0, #0x3a0
00000000002bcb40	bl	0x889298 ; symbol stub for: __Znwm
00000000002bcb44	mov	x21, x0
00000000002bcb48	mov	x1, x20
00000000002bcb4c	bl	__ZN10LigandNodeC2ERKS_
00000000002bcb50	add	x8, x22, #0x370
00000000002bcb54	cmp	x22, #0x0
00000000002bcb58	csel	x8, x23, x8, eq
00000000002bcb5c	str	x21, [x8]
00000000002bcb60	str	x22, [x21, #0x378]
00000000002bcb64	ldr	x20, [x20, #0x370]
00000000002bcb68	mov	x22, x21
00000000002bcb6c	cbnz	x20, 0x2bcb3c
00000000002bcb70	mov	x0, x19
00000000002bcb74	ldp	x29, x30, [sp, #0x40]
00000000002bcb78	ldp	x20, x19, [sp, #0x30]
00000000002bcb7c	ldp	x22, x21, [sp, #0x20]
00000000002bcb80	ldp	x24, x23, [sp, #0x10]
00000000002bcb84	ldp	x26, x25, [sp], #0x50
00000000002bcb88	ret
00000000002bcb8c	mov	x20, x0
00000000002bcb90	mov	x0, x21
00000000002bcb94	b	0x2bcba4
00000000002bcb98	b	0x2bcbac
00000000002bcb9c	mov	x20, x0
00000000002bcba0	mov	x0, x22
00000000002bcba4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bcba8	b	0x2bcbb0
00000000002bcbac	mov	x20, x0
00000000002bcbb0	mov	x0, x19
00000000002bcbb4	bl	__ZN8nomTokenD2Ev
00000000002bcbb8	mov	x0, x20
00000000002bcbbc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `LigandNode::LigandNode()`

- **符号原名**：`__ZN10LigandNodeC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：69 行

```asm
00000000002bcbc4	sub	sp, sp, #0x70
00000000002bcbc8	stp	x20, x19, [sp, #0x50]
00000000002bcbcc	stp	x29, x30, [sp, #0x60]
00000000002bcbd0	add	x29, sp, #0x60
00000000002bcbd4	mov	x19, x0
00000000002bcbd8	adrp	x20, 1628 ; 0x918000
00000000002bcbdc	add	x20, x20, #0x2c2 ; literal pool for: "unknown"
00000000002bcbe0	sub	x0, x29, #0x28
00000000002bcbe4	mov	x1, x20
00000000002bcbe8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002bcbec	add	x0, sp, #0x20
00000000002bcbf0	mov	x1, x20
00000000002bcbf4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002bcbf8	adrp	x1, 1628 ; 0x918000
00000000002bcbfc	add	x1, x1, #0x2c2 ; literal pool for: "unknown"
00000000002bcc00	add	x0, sp, #0x8
00000000002bcc04	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002bcc08	sub	x1, x29, #0x28
00000000002bcc0c	add	x2, sp, #0x20
00000000002bcc10	add	x3, sp, #0x8
00000000002bcc14	mov	x0, x19
00000000002bcc18	bl	__ZN8nomTokenC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_S8_
00000000002bcc1c	ldrsb	w8, [sp, #0x1f]
00000000002bcc20	tbz	w8, #0x1f, 0x2bcc2c
00000000002bcc24	ldr	x0, [sp, #0x8]
00000000002bcc28	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bcc2c	ldrsb	w8, [sp, #0x37]
00000000002bcc30	tbz	w8, #0x1f, 0x2bcc3c
00000000002bcc34	ldr	x0, [sp, #0x20]
00000000002bcc38	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bcc3c	ldursb	w8, [x29, #-0x11]
00000000002bcc40	tbz	w8, #0x1f, 0x2bcc4c
00000000002bcc44	ldur	x0, [x29, #-0x28]
00000000002bcc48	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bcc4c	adrp	x8, 1799 ; 0x9c3000
00000000002bcc50	add	x8, x8, #0xd68
00000000002bcc54	str	x8, [x19]
00000000002bcc58	movi.2d	v0, #0000000000000000
00000000002bcc5c	str	q0, [x19, #0x370]
00000000002bcc60	mov	w8, #0x2020
00000000002bcc64	strh	w8, [x19, #0x380]
00000000002bcc68	add	x8, x19, #0x388
00000000002bcc6c	str	q0, [x8]
00000000002bcc70	mov	w8, #0x1
00000000002bcc74	strb	w8, [x19, #0x398]
00000000002bcc78	mov	x0, x19
00000000002bcc7c	ldp	x29, x30, [sp, #0x60]
00000000002bcc80	ldp	x20, x19, [sp, #0x50]
00000000002bcc84	add	sp, sp, #0x70
00000000002bcc88	ret
00000000002bcc8c	mov	x19, x0
00000000002bcc90	ldrsb	w8, [sp, #0x1f]
00000000002bcc94	tbz	w8, #0x1f, 0x2bcca8
00000000002bcc98	ldr	x0, [sp, #0x8]
00000000002bcc9c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bcca0	b	0x2bcca8
00000000002bcca4	mov	x19, x0
00000000002bcca8	ldrsb	w8, [sp, #0x37]
00000000002bccac	tbz	w8, #0x1f, 0x2bccc0
00000000002bccb0	ldr	x0, [sp, #0x20]
00000000002bccb4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bccb8	b	0x2bccc0
00000000002bccbc	mov	x19, x0
00000000002bccc0	ldursb	w8, [x29, #-0x11]
00000000002bccc4	tbz	w8, #0x1f, 0x2bccd0
00000000002bccc8	ldur	x0, [x29, #-0x28]
00000000002bcccc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bccd0	mov	x0, x19
00000000002bccd4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `LigandNode::AmbigValences() const`

- **符号原名**：`__ZNK10LigandNode13AmbigValencesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：37 行

```asm
000000000021863c	stp	x20, x19, [sp, #-0x20]!
0000000000218640	stp	x29, x30, [sp, #0x10]
0000000000218644	add	x29, sp, #0x10
0000000000218648	ldr	x19, [x0, #0x390]
000000000021864c	cbz	x19, 0x2186bc
0000000000218650	mov	w20, #0x0
0000000000218654	ldr	w8, [x19, #0x30]
0000000000218658	cmp	w8, #0x4
000000000021865c	b.ne	0x218684
0000000000218660	ldr	w8, [x19, #0x34]
0000000000218664	cmp	w8, #0xe
0000000000218668	b.eq	0x218698
000000000021866c	cmp	w8, #0x10
0000000000218670	b.ne	0x218684
0000000000218674	ldr	w8, [x19, #0x38]
0000000000218678	ldr	w9, [x19, #0x40]
000000000021867c	mul	w0, w9, w8
0000000000218680	b	0x2186ac
0000000000218684	ldr	x8, [x19]
0000000000218688	ldr	x8, [x8, #0x20]
000000000021868c	mov	x0, x19
0000000000218690	blr	x8
0000000000218694	b	0x2186ac
0000000000218698	ldr	w8, [x19, #0x38]
000000000021869c	ldr	w9, [x19, #0x40]
00000000002186a0	sub	w9, w9, #0x1
00000000002186a4	mul	w8, w8, w9
00000000002186a8	lsl	w0, w8, #1
00000000002186ac	add	w20, w0, w20
00000000002186b0	ldr	x19, [x19, #0x370]
00000000002186b4	cbnz	x19, 0x218654
00000000002186b8	b	0x2186c0
00000000002186bc	mov	w20, #0x0
00000000002186c0	mov	x0, x20
00000000002186c4	ldp	x29, x30, [sp, #0x10]
00000000002186c8	ldp	x20, x19, [sp], #0x20
00000000002186cc	ret
```

### `LigandNode::~LigandNode()`

- **符号原名**：`__ZN10LigandNodeD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
00000000002bce5c	stp	x20, x19, [sp, #-0x20]!
00000000002bce60	stp	x29, x30, [sp, #0x10]
00000000002bce64	add	x29, sp, #0x10
00000000002bce68	mov	x19, x0
00000000002bce6c	adrp	x8, 1799 ; 0x9c3000
00000000002bce70	add	x8, x8, #0xd68
00000000002bce74	str	x8, [x0]
00000000002bce78	ldr	x8, [x0, #0x378]
00000000002bce7c	cbz	x8, 0x2bce88
00000000002bce80	ldr	x9, [x19, #0x370]
00000000002bce84	str	x9, [x8, #0x370]
00000000002bce88	ldr	x9, [x19, #0x370]
00000000002bce8c	cbz	x9, 0x2bce94
00000000002bce90	str	x8, [x9, #0x378]
00000000002bce94	ldr	x0, [x19, #0x388]
00000000002bce98	cbz	x0, 0x2bceb8
00000000002bce9c	ldr	x20, [x0, #0x370]
00000000002bcea0	ldr	x8, [x0]
00000000002bcea4	ldr	x8, [x8, #0x8]
00000000002bcea8	blr	x8
00000000002bceac	str	x20, [x19, #0x388]
00000000002bceb0	mov	x0, x20
00000000002bceb4	cbnz	x20, 0x2bce9c
00000000002bceb8	ldr	x0, [x19, #0x390]
00000000002bcebc	cbz	x0, 0x2bcedc
00000000002bcec0	ldr	x20, [x0, #0x370]
00000000002bcec4	ldr	x8, [x0]
00000000002bcec8	ldr	x8, [x8, #0x8]
00000000002bcecc	blr	x8
00000000002bced0	str	x20, [x19, #0x390]
00000000002bced4	mov	x0, x20
00000000002bced8	cbnz	x20, 0x2bcec0
00000000002bcedc	mov	x0, x19
00000000002bcee0	ldp	x29, x30, [sp, #0x10]
00000000002bcee4	ldp	x20, x19, [sp], #0x20
00000000002bcee8	b	__ZN8nomTokenD2Ev
```

### `LigandNode::NumAcidTermini(bool) const`

- **符号原名**：`__ZNK10LigandNode14NumAcidTerminiEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：33 行

```asm
0000000000218538	stp	x22, x21, [sp, #-0x30]!
000000000021853c	stp	x20, x19, [sp, #0x10]
0000000000218540	stp	x29, x30, [sp, #0x20]
0000000000218544	add	x29, sp, #0x20
0000000000218548	mov	x19, x1
000000000021854c	mov	x21, x0
0000000000218550	bl	__ZNK8nomToken14HasAcidTerminiEb
0000000000218554	mov	x20, x0
0000000000218558	ldr	x22, [x21, #0x390]
000000000021855c	cbz	x22, 0x218580
0000000000218560	ldr	x8, [x22]
0000000000218564	ldr	x8, [x8, #0x70]
0000000000218568	mov	x0, x22
000000000021856c	mov	x1, x19
0000000000218570	blr	x8
0000000000218574	add	w20, w0, w20
0000000000218578	ldr	x22, [x22, #0x370]
000000000021857c	cbnz	x22, 0x218560
0000000000218580	ldr	x21, [x21, #0x388]
0000000000218584	cbz	x21, 0x2185a8
0000000000218588	ldr	x8, [x21]
000000000021858c	ldr	x8, [x8, #0x70]
0000000000218590	mov	x0, x21
0000000000218594	mov	x1, x19
0000000000218598	blr	x8
000000000021859c	add	w20, w0, w20
00000000002185a0	ldr	x21, [x21, #0x370]
00000000002185a4	cbnz	x21, 0x218588
00000000002185a8	mov	x0, x20
00000000002185ac	ldp	x29, x30, [sp, #0x20]
00000000002185b0	ldp	x20, x19, [sp, #0x10]
00000000002185b4	ldp	x22, x21, [sp], #0x30
00000000002185b8	ret
```

### `LigandNode::ZwitterionCount() const`

- **符号原名**：`__ZNK10LigandNode15ZwitterionCountEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
00000000002185bc	stp	x20, x19, [sp, #-0x20]!
00000000002185c0	stp	x29, x30, [sp, #0x10]
00000000002185c4	add	x29, sp, #0x10
00000000002185c8	mov	x19, x0
00000000002185cc	bl	__ZNK8nomToken15ZwitterionCountEv
00000000002185d0	ldr	x8, [x19, #0x390]
00000000002185d4	cbz	x8, 0x21861c
00000000002185d8	mov	w9, #0x0
00000000002185dc	mov	w10, #0x0
00000000002185e0	ldr	w11, [x8, #0x30]
00000000002185e4	cmp	w11, #0x22
00000000002185e8	b.ne	0x218610
00000000002185ec	ldr	w11, [x8, #0x40]
00000000002185f0	cmp	w11, #0x1
00000000002185f4	b.lt	0x218604
00000000002185f8	ldr	w12, [x8, #0x38]
00000000002185fc	madd	w10, w12, w11, w10
0000000000218600	b	0x218610
0000000000218604	tbz	w11, #0x1f, 0x218610
0000000000218608	ldr	w12, [x8, #0x38]
000000000021860c	msub	w9, w12, w11, w9
0000000000218610	ldr	x8, [x8, #0x370]
0000000000218614	cbnz	x8, 0x2185e0
0000000000218618	b	0x218624
000000000021861c	mov	w10, #0x0
0000000000218620	mov	w9, #0x0
0000000000218624	cmp	w9, w10
0000000000218628	csel	w8, w9, w10, lt
000000000021862c	add	w0, w8, w0
0000000000218630	ldp	x29, x30, [sp, #0x10]
0000000000218634	ldp	x20, x19, [sp], #0x20
0000000000218638	ret
```

### `LigandNode::TotalAttachIn() const`

- **符号原名**：`__ZNK10LigandNode13TotalAttachInEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
000000000021839c	stp	x20, x19, [sp, #-0x20]!
00000000002183a0	stp	x29, x30, [sp, #0x10]
00000000002183a4	add	x29, sp, #0x10
00000000002183a8	ldp	x8, x9, [x0, #0x180]
00000000002183ac	cmp	x8, x9
00000000002183b0	b.eq	0x2183d0
00000000002183b4	mov	w19, #0x0
00000000002183b8	ldrsh	w10, [x8, #0x4]
00000000002183bc	add	w19, w19, w10
00000000002183c0	add	x8, x8, #0x8
00000000002183c4	cmp	x8, x9
00000000002183c8	b.ne	0x2183b8
00000000002183cc	b	0x2183d4
00000000002183d0	mov	w19, #0x0
00000000002183d4	ldr	x20, [x0, #0x390]
00000000002183d8	cbz	x20, 0x2183f8
00000000002183dc	ldr	x8, [x20]
00000000002183e0	ldr	x8, [x8, #0x28]
00000000002183e4	mov	x0, x20
00000000002183e8	blr	x8
00000000002183ec	add	w19, w0, w19
00000000002183f0	ldr	x20, [x20, #0x370]
00000000002183f4	cbnz	x20, 0x2183dc
00000000002183f8	mov	x0, x19
00000000002183fc	ldp	x29, x30, [sp, #0x10]
0000000000218400	ldp	x20, x19, [sp], #0x20
0000000000218404	ret
```

### `LigandNode::TotalAttachOut() const`

- **符号原名**：`__ZNK10LigandNode14TotalAttachOutEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：26 行

```asm
0000000000218334	mov	x8, x0
0000000000218338	ldp	x9, x10, [x0, #0x198]
000000000021833c	cmp	x9, x10
0000000000218340	b.eq	0x218360
0000000000218344	mov	w0, #0x0
0000000000218348	ldrsh	w11, [x9, #0x4]
000000000021834c	add	w0, w0, w11
0000000000218350	add	x9, x9, #0x8
0000000000218354	cmp	x9, x10
0000000000218358	b.ne	0x218348
000000000021835c	b	0x218364
0000000000218360	mov	w0, #0x0
0000000000218364	ldr	x8, [x8, #0x390]
0000000000218368	cbz	x8, 0x218398
000000000021836c	ldr	w9, [x8, #0x30]
0000000000218370	cmp	w9, #0x4
0000000000218374	b.ne	0x218390
0000000000218378	ldr	w9, [x8, #0x34]
000000000021837c	cmp	w9, #0x10
0000000000218380	b.ne	0x218390
0000000000218384	ldr	w9, [x8, #0x38]
0000000000218388	ldr	w10, [x8, #0x40]
000000000021838c	madd	w0, w10, w9, w0
0000000000218390	ldr	x8, [x8, #0x370]
0000000000218394	cbnz	x8, 0x21836c
0000000000218398	ret
```

### `LigandNode::HighestAttachOutOrder() const`

- **符号原名**：`__ZNK10LigandNode21HighestAttachOutOrderEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：26 行

```asm
0000000000218488	ldp	x9, x10, [x0, #0x198]
000000000021848c	mov	w8, #0x1
0000000000218490	cmp	x9, x10
0000000000218494	b.eq	0x2184b0
0000000000218498	ldrsh	w11, [x9, #0x4]
000000000021849c	sxth	w8, w8
00000000002184a0	cmp	w8, w11
00000000002184a4	csel	w8, w8, w11, gt
00000000002184a8	add	x9, x9, #0x8
00000000002184ac	b	0x218490
00000000002184b0	ldr	x9, [x0, #0x390]
00000000002184b4	cbz	x9, 0x2184e8
00000000002184b8	ldr	w10, [x9, #0x30]
00000000002184bc	cmp	w10, #0x4
00000000002184c0	b.ne	0x2184e0
00000000002184c4	ldr	w10, [x9, #0x34]
00000000002184c8	cmp	w10, #0x10
00000000002184cc	b.ne	0x2184e0
00000000002184d0	ldrsh	w10, [x9, #0x40]
00000000002184d4	sxth	w8, w8
00000000002184d8	cmp	w8, w10
00000000002184dc	csel	w8, w8, w10, gt
00000000002184e0	ldr	x9, [x9, #0x370]
00000000002184e4	cbnz	x9, 0x2184b8
00000000002184e8	sxth	w0, w8
00000000002184ec	ret
```

### `LigandNode::HasStashedLocant(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK10LigandNode16HasStashedLocantERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
00000000001fd094	stp	x20, x19, [sp, #-0x20]!
00000000001fd098	stp	x29, x30, [sp, #0x10]
00000000001fd09c	add	x29, sp, #0x10
00000000001fd0a0	ldr	x20, [x0, #0x390]
00000000001fd0a4	cbz	x20, 0x1fd0e0
00000000001fd0a8	mov	x19, x1
00000000001fd0ac	mov	x0, x20
00000000001fd0b0	mov	x1, x19
00000000001fd0b4	mov	w2, #0x0
00000000001fd0b8	mov	w3, #0x0
00000000001fd0bc	mov	x4, #0x0
00000000001fd0c0	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
00000000001fd0c4	cmn	w0, #0x1
00000000001fd0c8	b.ne	0x1fd0d4
00000000001fd0cc	ldr	x20, [x20, #0x370]
00000000001fd0d0	cbnz	x20, 0x1fd0ac
00000000001fd0d4	cmn	w0, #0x1
00000000001fd0d8	cset	w0, ne
00000000001fd0dc	b	0x1fd0e4
00000000001fd0e0	mov	w0, #0x0
00000000001fd0e4	ldp	x29, x30, [sp, #0x10]
00000000001fd0e8	ldp	x20, x19, [sp], #0x20
00000000001fd0ec	ret
```

### `LigandNode::HasAttachIn() const`

- **符号原名**：`__ZNK10LigandNode11HasAttachInEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
00000000002182e0	stp	x20, x19, [sp, #-0x20]!
00000000002182e4	stp	x29, x30, [sp, #0x10]
00000000002182e8	add	x29, sp, #0x10
00000000002182ec	cbz	x0, 0x218300
00000000002182f0	ldp	x8, x9, [x0, #0x180]
00000000002182f4	cmp	x8, x9
00000000002182f8	b.eq	0x21830c
00000000002182fc	mov	w0, #0x1
0000000000218300	ldp	x29, x30, [sp, #0x10]
0000000000218304	ldp	x20, x19, [sp], #0x20
0000000000218308	ret
000000000021830c	ldr	x19, [x0, #0x390]
0000000000218310	cbz	x19, 0x21832c
0000000000218314	mov	x0, x19
0000000000218318	bl	__ZNK10LigandNode11HasAttachInEv
000000000021831c	cbnz	w0, 0x218300
0000000000218320	ldr	x19, [x19, #0x370]
0000000000218324	cbnz	x19, 0x218314
0000000000218328	b	0x218300
000000000021832c	mov	w0, #0x0
0000000000218330	b	0x218300
```

### `LigandNode::FirstAttachOutOrder() const`

- **符号原名**：`__ZNK10LigandNode19FirstAttachOutOrderEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
0000000000218408	ldp	x8, x9, [x0, #0x198]
000000000021840c	cmp	x8, x9
0000000000218410	b.eq	0x21841c
0000000000218414	ldrh	w8, [x8, #0x4]
0000000000218418	b	0x218450
000000000021841c	ldr	x8, [x0, #0x390]
0000000000218420	cbz	x8, 0x218444
0000000000218424	ldr	w9, [x8, #0x30]
0000000000218428	cmp	w9, #0x4
000000000021842c	b.ne	0x21843c
0000000000218430	ldr	w9, [x8, #0x34]
0000000000218434	cmp	w9, #0x10
0000000000218438	b.eq	0x21844c
000000000021843c	ldr	x8, [x8, #0x370]
0000000000218440	cbnz	x8, 0x218424
0000000000218444	mov	w8, #0x1
0000000000218448	b	0x218450
000000000021844c	ldr	w8, [x8, #0x40]
0000000000218450	sxth	w0, w8
0000000000218454	ret
```

### `LigandNode::TotalCharge() const`

- **符号原名**：`__ZNK10LigandNode11TotalChargeEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
00000000002184f0	stp	x20, x19, [sp, #-0x20]!
00000000002184f4	stp	x29, x30, [sp, #0x10]
00000000002184f8	add	x29, sp, #0x10
00000000002184fc	mov	x19, x0
0000000000218500	bl	__ZNK8nomToken11TotalChargeEv
0000000000218504	ldr	x8, [x19, #0x390]
0000000000218508	cbz	x8, 0x21852c
000000000021850c	ldr	w9, [x8, #0x30]
0000000000218510	cmp	w9, #0x22
0000000000218514	b.ne	0x218524
0000000000218518	ldr	w9, [x8, #0x38]
000000000021851c	ldr	w10, [x8, #0x40]
0000000000218520	madd	w0, w10, w9, w0
0000000000218524	ldr	x8, [x8, #0x370]
0000000000218528	cbnz	x8, 0x21850c
000000000021852c	ldp	x29, x30, [sp, #0x10]
0000000000218530	ldp	x20, x19, [sp], #0x20
0000000000218534	ret
```

### `LigandNode::HasAttachOut() const`

- **符号原名**：`__ZNK10LigandNode12HasAttachOutEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000002182a0	stp	x29, x30, [sp, #-0x10]!
00000000002182a4	mov	x29, sp
00000000002182a8	cbz	x0, 0x2182d8
00000000002182ac	ldp	x8, x9, [x0, #0x198]
00000000002182b0	cmp	x8, x9
00000000002182b4	b.eq	0x2182c0
00000000002182b8	mov	w0, #0x1
00000000002182bc	b	0x2182d8
00000000002182c0	ldr	x0, [x0, #0x390]
00000000002182c4	mov	w1, #0x4
00000000002182c8	mov	w2, #0x10
00000000002182cc	bl	__ZN7Segment18FindNextTypedChunkEP10LigandNodeii
00000000002182d0	cmp	x0, #0x0
00000000002182d4	cset	w0, ne
00000000002182d8	ldp	x29, x30, [sp], #0x10
00000000002182dc	ret
```

### `LigandNode::LigandNode(nomToken const&)`

- **符号原名**：`__ZN10LigandNodeC2ERK8nomToken`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000002bccdc	stp	x29, x30, [sp, #-0x10]!
00000000002bcce0	mov	x29, sp
00000000002bcce4	bl	__ZN8nomTokenC2ERKS_
00000000002bcce8	adrp	x8, 1799 ; 0x9c3000
00000000002bccec	add	x8, x8, #0xd68
00000000002bccf0	str	x8, [x0]
00000000002bccf4	movi.2d	v0, #0000000000000000
00000000002bccf8	str	q0, [x0, #0x370]
00000000002bccfc	mov	w8, #0x6161
00000000002bcd00	strh	w8, [x0, #0x380]
00000000002bcd04	add	x8, x0, #0x388
00000000002bcd08	str	q0, [x8]
00000000002bcd0c	mov	w8, #0x1
00000000002bcd10	strb	w8, [x0, #0x398]
00000000002bcd14	ldp	x29, x30, [sp], #0x10
00000000002bcd18	ret
```

### `LigandNode::LigandNode(nomToken const&)`

- **符号原名**：`__ZN10LigandNodeC1ERK8nomToken`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000002bcd1c	stp	x29, x30, [sp, #-0x10]!
00000000002bcd20	mov	x29, sp
00000000002bcd24	bl	__ZN8nomTokenC2ERKS_
00000000002bcd28	adrp	x8, 1799 ; 0x9c3000
00000000002bcd2c	add	x8, x8, #0xd68
00000000002bcd30	str	x8, [x0]
00000000002bcd34	movi.2d	v0, #0000000000000000
00000000002bcd38	str	q0, [x0, #0x370]
00000000002bcd3c	mov	w8, #0x6161
00000000002bcd40	strh	w8, [x0, #0x380]
00000000002bcd44	add	x8, x0, #0x388
00000000002bcd48	str	q0, [x8]
00000000002bcd4c	mov	w8, #0x1
00000000002bcd50	strb	w8, [x0, #0x398]
00000000002bcd54	ldp	x29, x30, [sp], #0x10
00000000002bcd58	ret
```

### `LigandNode::LigandNode(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN10LigandNodeC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_S8_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000002bcd5c	stp	x29, x30, [sp, #-0x10]!
00000000002bcd60	mov	x29, sp
00000000002bcd64	bl	__ZN8nomTokenC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_S8_
00000000002bcd68	adrp	x8, 1799 ; 0x9c3000
00000000002bcd6c	add	x8, x8, #0xd68
00000000002bcd70	str	x8, [x0]
00000000002bcd74	movi.2d	v0, #0000000000000000
00000000002bcd78	str	q0, [x0, #0x370]
00000000002bcd7c	mov	w8, #0x6161
00000000002bcd80	strh	w8, [x0, #0x380]
00000000002bcd84	add	x8, x0, #0x388
00000000002bcd88	str	q0, [x8]
00000000002bcd8c	mov	w8, #0x1
00000000002bcd90	strb	w8, [x0, #0x398]
00000000002bcd94	ldp	x29, x30, [sp], #0x10
00000000002bcd98	ret
```

### `LigandNode::LigandNode(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN10LigandNodeC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_S8_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000002bcd9c	stp	x29, x30, [sp, #-0x10]!
00000000002bcda0	mov	x29, sp
00000000002bcda4	bl	__ZN8nomTokenC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_S8_
00000000002bcda8	adrp	x8, 1799 ; 0x9c3000
00000000002bcdac	add	x8, x8, #0xd68
00000000002bcdb0	str	x8, [x0]
00000000002bcdb4	movi.2d	v0, #0000000000000000
00000000002bcdb8	str	q0, [x0, #0x370]
00000000002bcdbc	mov	w8, #0x6161
00000000002bcdc0	strh	w8, [x0, #0x380]
00000000002bcdc4	add	x8, x0, #0x388
00000000002bcdc8	str	q0, [x8]
00000000002bcdcc	mov	w8, #0x1
00000000002bcdd0	strb	w8, [x0, #0x398]
00000000002bcdd4	ldp	x29, x30, [sp], #0x10
00000000002bcdd8	ret
```

### `LigandNode::LigandNode(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, nomTokenType, nomTokenSubtype)`

- **符号原名**：`__ZN10LigandNodeC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE12nomTokenType15nomTokenSubtype`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000002bcddc	stp	x29, x30, [sp, #-0x10]!
00000000002bcde0	mov	x29, sp
00000000002bcde4	bl	__ZN8nomTokenC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE12nomTokenType15nomTokenSubtype
00000000002bcde8	adrp	x8, 1799 ; 0x9c3000
00000000002bcdec	add	x8, x8, #0xd68
00000000002bcdf0	str	x8, [x0]
00000000002bcdf4	movi.2d	v0, #0000000000000000
00000000002bcdf8	str	q0, [x0, #0x370]
00000000002bcdfc	mov	w8, #0x6161
00000000002bce00	strh	w8, [x0, #0x380]
00000000002bce04	add	x8, x0, #0x388
00000000002bce08	str	q0, [x8]
00000000002bce0c	mov	w8, #0x1
00000000002bce10	strb	w8, [x0, #0x398]
00000000002bce14	ldp	x29, x30, [sp], #0x10
00000000002bce18	ret
```

### `LigandNode::LigandNode(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, nomTokenType, nomTokenSubtype)`

- **符号原名**：`__ZN10LigandNodeC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE12nomTokenType15nomTokenSubtype`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000002bce1c	stp	x29, x30, [sp, #-0x10]!
00000000002bce20	mov	x29, sp
00000000002bce24	bl	__ZN8nomTokenC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE12nomTokenType15nomTokenSubtype
00000000002bce28	adrp	x8, 1799 ; 0x9c3000
00000000002bce2c	add	x8, x8, #0xd68
00000000002bce30	str	x8, [x0]
00000000002bce34	movi.2d	v0, #0000000000000000
00000000002bce38	str	q0, [x0, #0x370]
00000000002bce3c	mov	w8, #0x6161
00000000002bce40	strh	w8, [x0, #0x380]
00000000002bce44	add	x8, x0, #0x388
00000000002bce48	str	q0, [x8]
00000000002bce4c	mov	w8, #0x1
00000000002bce50	strb	w8, [x0, #0x398]
00000000002bce54	ldp	x29, x30, [sp], #0x10
00000000002bce58	ret
```

### `LigandNode::~LigandNode()`

- **符号原名**：`__ZN10LigandNodeD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000002bcef0	stp	x29, x30, [sp, #-0x10]!
00000000002bcef4	mov	x29, sp
00000000002bcef8	bl	__ZN10LigandNodeD2Ev
00000000002bcefc	ldp	x29, x30, [sp], #0x10
00000000002bcf00	b	0x889280 ; symbol stub for: __ZdlPv
```


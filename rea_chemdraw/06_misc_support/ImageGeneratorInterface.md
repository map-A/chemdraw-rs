# 类反汇编规范：`ImageGeneratorInterface`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：26

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ImageGeneratorInterface::ImageGeneratorInterface()` | 15 | Medium |
| `ImageGeneratorInterface::ImageGeneratorInterface()` | 15 | Medium |
| `ImageGeneratorInterface::~ImageGeneratorInterface()` | 1 | Trivial/Inline |
| `ImageGeneratorInterface::~ImageGeneratorInterface()` | 1 | Trivial/Inline |
| `ImageGeneratorInterface::~ImageGeneratorInterface()` | 1 | Trivial/Inline |
| `ImageGeneratorInterface::SetScaleMultiplier(double)` | 26 | Medium |
| `ImageGeneratorInterface::SetFitSize(int, int)` | 2 | Trivial/Inline |
| `ImageGeneratorInterface::GenerateSVGFromObjects(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const` | 306 | Complex |
| `ImageGeneratorInterface::GetScaleMultiplierForObjects(CdSelection const&) const` | 59 | Complex |
| `ImageGeneratorInterface::GetImageBoundsFromObjects(CdSelection const&) const` | 54 | Complex |
| `ImageGeneratorInterface::GetCDXMLFromObjects(CdSelection const&) const` | 53 | Complex |
| `ImageGeneratorInterface::GenerateTIFFFromObjects(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const` | 3 | Trivial/Inline |
| `ImageGeneratorInterface::GeneratePNGFromObjects(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const` | 3 | Trivial/Inline |
| `ImageGeneratorInterface::GenerateJPEGFromObjects(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const` | 3 | Trivial/Inline |
| `ImageGeneratorInterface::GenerateBMPFromObjects(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const` | 3 | Trivial/Inline |
| `ImageGeneratorInterface::GenerateGIFFromObjects(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const` | 3 | Trivial/Inline |
| `ImageGeneratorInterface::GenerateEPSFromObjects(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const` | 281 | Complex |
| `ImageGeneratorInterface::GenerateEMFFromObjects(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const` | 20 | Medium |
| `ImageGeneratorInterface::GeneratePDFFromObjects(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const` | 20 | Medium |
| `ImageGeneratorInterface::GeneratePNGFromObjectsSelf(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const` | 20 | Medium |
| `ImageGeneratorInterface::GenerateJPEGFromObjectsSelf(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const` | 20 | Medium |
| `ImageGeneratorInterface::GenerateGIFFromObjectsSelf(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const` | 20 | Medium |
| `ImageGeneratorInterface::GenerateBMPFromObjectsSelf(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const` | 20 | Medium |
| `ImageGeneratorInterface::GenerateTIFFFromObjectsSelf(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const` | 20 | Medium |
| `ImageGeneratorInterface::GetScaleInInternCoords() const` | 6 | Medium |
| `ImageGeneratorInterface::GetScaleInInternCoordsForObjects(CdSelection const&) const` | 11 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ImageGeneratorInterface::GenerateSVGFromObjects(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const`

- **符号原名**：`__ZNK23ImageGeneratorInterface22GenerateSVGFromObjectsERK11CdSelectionRNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：306 行

```asm
0000000000188490	stp	d11, d10, [sp, #-0x70]!
0000000000188494	stp	d9, d8, [sp, #0x10]
0000000000188498	stp	x26, x25, [sp, #0x20]
000000000018849c	stp	x24, x23, [sp, #0x30]
00000000001884a0	stp	x22, x21, [sp, #0x40]
00000000001884a4	stp	x20, x19, [sp, #0x50]
00000000001884a8	stp	x29, x30, [sp, #0x60]
00000000001884ac	add	x29, sp, #0x60
00000000001884b0	sub	sp, sp, #0x1e0
00000000001884b4	mov	x19, x2
00000000001884b8	mov	x20, x1
00000000001884bc	mov	x21, x0
00000000001884c0	sub	x8, x29, #0x70
00000000001884c4	add	x0, sp, #0xe0
00000000001884c8	bl	__ZNSt3__115allocate_sharedB8ue170006I9SVGCanvasNS_9allocatorIS1_EEJEvEENS_10shared_ptrIT_EERKT0_DpOT1_
00000000001884cc	ldp	x9, x8, [x29, #-0x70]
00000000001884d0	stp	x9, x8, [sp, #0xd0]
00000000001884d4	cbz	x8, 0x1884e4
00000000001884d8	add	x8, x8, #0x8
00000000001884dc	mov	w9, #0x1
00000000001884e0	ldadd	x9, x8, [x8]
00000000001884e4	add	x0, sp, #0xe0
00000000001884e8	add	x1, sp, #0xd0
00000000001884ec	bl	__ZN17DrawingCanvasPortC1ENSt3__110shared_ptrI13DrawingCanvasEE
00000000001884f0	ldr	x22, [sp, #0xd8]
00000000001884f4	cbz	x22, 0x188520
00000000001884f8	add	x8, x22, #0x8
00000000001884fc	mov	x9, #-0x1
0000000000188500	ldaddal	x9, x8, [x8]
0000000000188504	cbnz	x8, 0x188520
0000000000188508	ldr	x8, [x22]
000000000018850c	ldr	x8, [x8, #0x10]
0000000000188510	mov	x0, x22
0000000000188514	blr	x8
0000000000188518	mov	x0, x22
000000000018851c	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
0000000000188520	ldr	x22, [x20, #0x10]
0000000000188524	add	x0, sp, #0xa0
0000000000188528	mov	x1, x22
000000000018852c	bl	__ZN19SaveAndRestoreScaleC1EP4Page
0000000000188530	mov	x0, x21
0000000000188534	mov	x1, x20
0000000000188538	bl	__ZNK23ImageGeneratorInterface28GetScaleMultiplierForObjectsERK11CdSelection
000000000018853c	fmov	d1, #1.00000000
0000000000188540	fdiv	d0, d1, d0
0000000000188544	mov	x0, x22
0000000000188548	bl	__ZN4Page11ChangeScaleEd
000000000018854c	add	x8, sp, #0x90
0000000000188550	mov	x0, x21
0000000000188554	mov	x1, x20
0000000000188558	bl	__ZNK23ImageGeneratorInterface25GetImageBoundsFromObjectsERK11CdSelection
000000000018855c	ldp	w8, w9, [sp, #0x90]
0000000000188560	scvtf	d0, w8
0000000000188564	scvtf	d1, w9
0000000000188568	ldp	w8, w9, [sp, #0x98]
000000000018856c	scvtf	d2, w8
0000000000188570	scvtf	d3, w9
0000000000188574	adrp	x23, 1346 ; 0x6ca000
0000000000188578	add	x23, x23, #0xb18
000000000018857c	ldr	d4, [x23]
0000000000188580	fdiv	d0, d0, d4
0000000000188584	fdiv	d1, d1, d4
0000000000188588	fdiv	d3, d3, d4
000000000018858c	frintm	d9, d1
0000000000188590	frintm	d8, d0
0000000000188594	frintp	d11, d3
0000000000188598	fdiv	d0, d2, d4
000000000018859c	frintp	d10, d0
00000000001885a0	ldr	w1, [x21, #0x30]
00000000001885a4	cmp	w1, #0x1
00000000001885a8	b.lt	0x18860c
00000000001885ac	ldr	w2, [x21, #0x34]
00000000001885b0	cmp	w2, #0x1
00000000001885b4	b.lt	0x18860c
00000000001885b8	ldur	x0, [x29, #-0x70]
00000000001885bc	ldr	x8, [x0]
00000000001885c0	ldr	x8, [x8, #0x18]
00000000001885c4	blr	x8
00000000001885c8	ldp	w8, w9, [x21, #0x30]
00000000001885cc	scvtf	d0, w8
00000000001885d0	fsub	d1, d9, d11
00000000001885d4	fadd	d0, d1, d0
00000000001885d8	fmov	d1, #0.50000000
00000000001885dc	fmul	d0, d0, d1
00000000001885e0	scvtf	d2, w9
00000000001885e4	fsub	d3, d8, d10
00000000001885e8	fadd	d2, d3, d2
00000000001885ec	fmul	d1, d2, d1
00000000001885f0	ldur	x0, [x29, #-0x70]
00000000001885f4	fsub	d0, d0, d9
00000000001885f8	fsub	d1, d1, d8
00000000001885fc	ldr	x8, [x0]
0000000000188600	ldr	x8, [x8, #0x100]
0000000000188604	blr	x8
0000000000188608	b	0x188644
000000000018860c	fsub	d0, d11, d9
0000000000188610	fcvtzu	w1, d0
0000000000188614	ldur	x0, [x29, #-0x70]
0000000000188618	fsub	d0, d10, d8
000000000018861c	fcvtzu	w2, d0
0000000000188620	ldr	x8, [x0]
0000000000188624	ldr	x8, [x8, #0x18]
0000000000188628	blr	x8
000000000018862c	ldur	x0, [x29, #-0x70]
0000000000188630	fneg	d0, d9
0000000000188634	fneg	d1, d8
0000000000188638	ldr	x8, [x0]
000000000018863c	ldr	x8, [x8, #0x100]
0000000000188640	blr	x8
0000000000188644	ldur	x0, [x29, #-0x70]
0000000000188648	ldr	d0, [x23]
000000000018864c	fmov	d1, #1.00000000
0000000000188650	fdiv	d0, d1, d0
0000000000188654	ldr	x8, [x0]
0000000000188658	ldr	x8, [x8, #0x108]
000000000018865c	fmov	d1, d0
0000000000188660	blr	x8
0000000000188664	ldr	x0, [x22, #0x8]
0000000000188668	add	x8, sp, #0x80
000000000018866c	bl	__ZNK12DocumentBase18GetForegroundColorEv
0000000000188670	add	x0, sp, #0xe0
0000000000188674	add	x1, sp, #0x80
0000000000188678	bl	__ZN10CwPortBase17SetDefaultFGColorERK7CDColor
000000000018867c	add	x0, sp, #0x40
0000000000188680	mov	w1, #0x3
0000000000188684	bl	__ZN7CDColorC1E11ColorMethod
0000000000188688	add	x0, sp, #0xe0
000000000018868c	add	x1, sp, #0x40
0000000000188690	bl	__ZN10CwPortBase12SetForeColorERK7CDColor
0000000000188694	ldr	x0, [x22, #0x8]
0000000000188698	add	x8, sp, #0x70
000000000018869c	bl	__ZNK12DocumentBase18GetBackgroundColorEv
00000000001886a0	add	x0, sp, #0xe0
00000000001886a4	add	x1, sp, #0x70
00000000001886a8	bl	__ZN10CwPortBase17SetDefaultBGColorERK7CDColor
00000000001886ac	add	x0, sp, #0x40
00000000001886b0	mov	w1, #0x2
00000000001886b4	bl	__ZN7CDColorC1E11ColorMethod
00000000001886b8	add	x0, sp, #0xe0
00000000001886bc	add	x1, sp, #0x40
00000000001886c0	bl	__ZN10CwPortBase12SetBackColorERK7CDColor
00000000001886c4	ldrb	w8, [x21, #0x8]
00000000001886c8	cbz	w8, 0x1886d0
00000000001886cc	str	wzr, [sp, #0x7c]
00000000001886d0	ldur	x0, [x29, #-0x70]
00000000001886d4	add	x1, sp, #0x70
00000000001886d8	bl	__ZN9SVGCanvas18SetBackgroundColorERK7CDColor
00000000001886dc	adrp	x23, 1412 ; 0x70c000
00000000001886e0	add	x23, x23, #0x76c
00000000001886e4	ldrb	w24, [x23]
00000000001886e8	mov	w25, #0x1
00000000001886ec	strb	w25, [x23]
00000000001886f0	mov	x0, x20
00000000001886f4	bl	__ZNK11CdSelection18ValidateAllObjectsEv
00000000001886f8	strb	w25, [sp, #0x44]
00000000001886fc	mov	x8, #0x10000000000000
0000000000188700	dup.2d	v0, x8
0000000000188704	mov	x8, #0x7fefffffffffffff
0000000000188708	dup.2d	v1, x8
000000000018870c	stur	q0, [sp, #0x48]
0000000000188710	stur	q1, [sp, #0x58]
0000000000188714	str	xzr, [sp, #0x68]
0000000000188718	str	w25, [sp, #0x40]
000000000018871c	ldr	x8, [x20]
0000000000188720	ldr	x9, [x8, #0x78]
0000000000188724	add	x8, sp, #0x20
0000000000188728	mov	x0, x20
000000000018872c	blr	x9
0000000000188730	add	x8, sp, #0x40
0000000000188734	add	x8, x8, #0x8
0000000000188738	ldp	q0, q1, [sp, #0x20]
000000000018873c	stp	q0, q1, [x8]
0000000000188740	add	x1, sp, #0xe0
0000000000188744	add	x3, sp, #0x40
0000000000188748	mov	x0, x22
000000000018874c	mov	x2, x20
0000000000188750	bl	__ZN4Page11DrawObjectsER10CwPortBaseRK11CdSelectionRK11DrawOptions
0000000000188754	ldrb	w8, [x21, #0x21]
0000000000188758	cbz	w8, 0x1887ac
000000000018875c	ldur	x21, [x29, #-0x70]
0000000000188760	adrp	x1, 1168 ; 0x618000
0000000000188764	add	x1, x1, #0x6bb ; literal pool for: "cdxml"
0000000000188768	add	x0, sp, #0x20
000000000018876c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000188770	add	x8, sp, #0x8
0000000000188774	mov	x1, x20
0000000000188778	bl	__ZNK23ImageGeneratorInterface19GetCDXMLFromObjectsERK11CdSelection
000000000018877c	add	x1, sp, #0x20
0000000000188780	add	x2, sp, #0x8
0000000000188784	mov	x0, x21
0000000000188788	bl	__ZN9SVGCanvas16AddForeignObjectERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
000000000018878c	ldrsb	w8, [sp, #0x1f]
0000000000188790	tbz	w8, #0x1f, 0x18879c
0000000000188794	ldr	x0, [sp, #0x8]
0000000000188798	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000018879c	ldrsb	w8, [sp, #0x37]
00000000001887a0	tbz	w8, #0x1f, 0x1887ac
00000000001887a4	ldr	x0, [sp, #0x20]
00000000001887a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001887ac	ldur	x0, [x29, #-0x70]
00000000001887b0	add	x20, sp, #0x20
00000000001887b4	add	x8, sp, #0x20
00000000001887b8	bl	__ZNK9SVGCanvas6GetSVGEv
00000000001887bc	ldrb	w8, [sp, #0x37]
00000000001887c0	sxtb	w9, w8
00000000001887c4	ldp	x10, x11, [sp, #0x20]
00000000001887c8	cmp	w9, #0x0
00000000001887cc	csel	x1, x10, x20, lt
00000000001887d0	csel	x2, x11, x8, lt
00000000001887d4	mov	x0, x19
00000000001887d8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001887dc	ldrsb	w8, [sp, #0x37]
00000000001887e0	tbz	w8, #0x1f, 0x1887ec
00000000001887e4	ldr	x0, [sp, #0x20]
00000000001887e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001887ec	strb	w24, [x23]
00000000001887f0	add	x0, sp, #0xa0
00000000001887f4	bl	__ZN19SaveAndRestoreScale7ReleaseEv
00000000001887f8	adrp	x8, 1275 ; 0x683000
00000000001887fc	add	x8, x8, #0x850
0000000000188800	add	x8, x8, #0x10
0000000000188804	str	x8, [sp, #0xe0]
0000000000188808	add	x8, sp, #0xe0
000000000018880c	add	x8, x8, #0xd8
0000000000188810	str	x8, [sp, #0xa0]
0000000000188814	add	x0, sp, #0xa0
0000000000188818	bl	__ZNSt3__16vectorINS_4pairINS0_I16GraphicPrimitiveNS_9allocatorIS2_EEEEN2cs12RectTemplateIiEEEENS3_IS9_EEE16__destroy_vectorclB8ue170006Ev
000000000018881c	ldr	x19, [sp, #0x170]
0000000000188820	cbz	x19, 0x18884c
0000000000188824	add	x8, x19, #0x8
0000000000188828	mov	x9, #-0x1
000000000018882c	ldaddal	x9, x8, [x8]
0000000000188830	cbnz	x8, 0x18884c
0000000000188834	ldr	x8, [x19]
0000000000188838	ldr	x8, [x8, #0x10]
000000000018883c	mov	x0, x19
0000000000188840	blr	x8
0000000000188844	mov	x0, x19
0000000000188848	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
000000000018884c	add	x0, sp, #0xe0
0000000000188850	bl	__ZN10CwPortBaseD2Ev
0000000000188854	ldur	x19, [x29, #-0x68]
0000000000188858	cbz	x19, 0x188884
000000000018885c	add	x8, x19, #0x8
0000000000188860	mov	x9, #-0x1
0000000000188864	ldaddal	x9, x8, [x8]
0000000000188868	cbnz	x8, 0x188884
000000000018886c	ldr	x8, [x19]
0000000000188870	ldr	x8, [x8, #0x10]
0000000000188874	mov	x0, x19
; ... (truncated 56 instructions)
```

### `ImageGeneratorInterface::GenerateEPSFromObjects(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const`

- **符号原名**：`__ZNK23ImageGeneratorInterface22GenerateEPSFromObjectsERK11CdSelectionRNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：281 行

```asm
0000000000188c2c	stp	d11, d10, [sp, #-0x70]!
0000000000188c30	stp	d9, d8, [sp, #0x10]
0000000000188c34	stp	x26, x25, [sp, #0x20]
0000000000188c38	stp	x24, x23, [sp, #0x30]
0000000000188c3c	stp	x22, x21, [sp, #0x40]
0000000000188c40	stp	x20, x19, [sp, #0x50]
0000000000188c44	stp	x29, x30, [sp, #0x60]
0000000000188c48	add	x29, sp, #0x60
0000000000188c4c	sub	sp, sp, #0x1e0
0000000000188c50	mov	x19, x2
0000000000188c54	mov	x20, x1
0000000000188c58	mov	x21, x0
0000000000188c5c	sub	x8, x29, #0x70
0000000000188c60	add	x0, sp, #0xe0
0000000000188c64	bl	__ZNSt3__115allocate_sharedB8ue170006I16PostScriptCanvasNS_9allocatorIS1_EEJEvEENS_10shared_ptrIT_EERKT0_DpOT1_
0000000000188c68	ldp	x9, x8, [x29, #-0x70]
0000000000188c6c	stp	x9, x8, [sp, #0xd0]
0000000000188c70	cbz	x8, 0x188c80
0000000000188c74	add	x8, x8, #0x8
0000000000188c78	mov	w9, #0x1
0000000000188c7c	ldadd	x9, x8, [x8]
0000000000188c80	add	x0, sp, #0xe0
0000000000188c84	add	x1, sp, #0xd0
0000000000188c88	bl	__ZN17DrawingCanvasPortC1ENSt3__110shared_ptrI13DrawingCanvasEE
0000000000188c8c	ldr	x22, [sp, #0xd8]
0000000000188c90	cbz	x22, 0x188cbc
0000000000188c94	add	x8, x22, #0x8
0000000000188c98	mov	x9, #-0x1
0000000000188c9c	ldaddal	x9, x8, [x8]
0000000000188ca0	cbnz	x8, 0x188cbc
0000000000188ca4	ldr	x8, [x22]
0000000000188ca8	ldr	x8, [x8, #0x10]
0000000000188cac	mov	x0, x22
0000000000188cb0	blr	x8
0000000000188cb4	mov	x0, x22
0000000000188cb8	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
0000000000188cbc	ldr	x22, [x20, #0x10]
0000000000188cc0	add	x0, sp, #0xa0
0000000000188cc4	mov	x1, x22
0000000000188cc8	bl	__ZN19SaveAndRestoreScaleC1EP4Page
0000000000188ccc	mov	x0, x21
0000000000188cd0	mov	x1, x20
0000000000188cd4	bl	__ZNK23ImageGeneratorInterface28GetScaleMultiplierForObjectsERK11CdSelection
0000000000188cd8	fmov	d1, #1.00000000
0000000000188cdc	fdiv	d0, d1, d0
0000000000188ce0	mov	x0, x22
0000000000188ce4	bl	__ZN4Page11ChangeScaleEd
0000000000188ce8	ldr	x8, [x22, #0x2b0]
0000000000188cec	stp	xzr, xzr, [x8, #0x20]
0000000000188cf0	add	x8, sp, #0x90
0000000000188cf4	mov	x0, x21
0000000000188cf8	mov	x1, x20
0000000000188cfc	bl	__ZNK23ImageGeneratorInterface25GetImageBoundsFromObjectsERK11CdSelection
0000000000188d00	ldp	w8, w9, [sp, #0x90]
0000000000188d04	scvtf	d0, w8
0000000000188d08	scvtf	d1, w9
0000000000188d0c	ldp	w8, w9, [sp, #0x98]
0000000000188d10	scvtf	d2, w8
0000000000188d14	scvtf	d3, w9
0000000000188d18	fmov	d4, #20.00000000
0000000000188d1c	fdiv	d0, d0, d4
0000000000188d20	fdiv	d1, d1, d4
0000000000188d24	fdiv	d3, d3, d4
0000000000188d28	frintm	d9, d1
0000000000188d2c	frintm	d8, d0
0000000000188d30	frintp	d11, d3
0000000000188d34	fdiv	d0, d2, d4
0000000000188d38	frintp	d10, d0
0000000000188d3c	ldr	w1, [x21, #0x30]
0000000000188d40	cmp	w1, #0x1
0000000000188d44	b.lt	0x188da8
0000000000188d48	ldr	w2, [x21, #0x34]
0000000000188d4c	cmp	w2, #0x1
0000000000188d50	b.lt	0x188da8
0000000000188d54	ldur	x0, [x29, #-0x70]
0000000000188d58	ldr	x8, [x0]
0000000000188d5c	ldr	x8, [x8, #0x18]
0000000000188d60	blr	x8
0000000000188d64	ldp	w8, w9, [x21, #0x30]
0000000000188d68	scvtf	d0, w8
0000000000188d6c	fsub	d1, d9, d11
0000000000188d70	fadd	d0, d1, d0
0000000000188d74	fmov	d1, #0.50000000
0000000000188d78	fmul	d0, d0, d1
0000000000188d7c	scvtf	d2, w9
0000000000188d80	fsub	d3, d8, d10
0000000000188d84	fadd	d2, d3, d2
0000000000188d88	fmul	d1, d2, d1
0000000000188d8c	ldur	x0, [x29, #-0x70]
0000000000188d90	fsub	d0, d0, d9
0000000000188d94	fsub	d1, d1, d8
0000000000188d98	ldr	x8, [x0]
0000000000188d9c	ldr	x8, [x8, #0x100]
0000000000188da0	blr	x8
0000000000188da4	b	0x188de0
0000000000188da8	fsub	d0, d11, d9
0000000000188dac	fcvtzu	w1, d0
0000000000188db0	ldur	x0, [x29, #-0x70]
0000000000188db4	fsub	d0, d10, d8
0000000000188db8	fcvtzu	w2, d0
0000000000188dbc	ldr	x8, [x0]
0000000000188dc0	ldr	x8, [x8, #0x18]
0000000000188dc4	blr	x8
0000000000188dc8	ldur	x0, [x29, #-0x70]
0000000000188dcc	fneg	d0, d9
0000000000188dd0	fneg	d1, d8
0000000000188dd4	ldr	x8, [x0]
0000000000188dd8	ldr	x8, [x8, #0x100]
0000000000188ddc	blr	x8
0000000000188de0	ldur	x0, [x29, #-0x70]
0000000000188de4	ldr	x8, [x0]
0000000000188de8	ldr	x8, [x8, #0x108]
0000000000188dec	adrp	x9, 1026 ; 0x58a000
0000000000188df0	ldr	d0, [x9, #0xe60]
0000000000188df4	fmov	d1, d0
0000000000188df8	blr	x8
0000000000188dfc	ldur	x0, [x29, #-0x70]
0000000000188e00	ldr	w1, [x21, #0x2c]
0000000000188e04	bl	__ZN16PostScriptCanvas21SetImageResolutionDPIEm
0000000000188e08	ldur	x0, [x29, #-0x70]
0000000000188e0c	ldr	w1, [x21, #0x28]
0000000000188e10	bl	__ZN16PostScriptCanvas13SetColorSpaceE10ColorSpace
0000000000188e14	ldr	x0, [x22, #0x8]
0000000000188e18	add	x8, sp, #0x80
0000000000188e1c	bl	__ZNK12DocumentBase18GetBackgroundColorEv
0000000000188e20	add	x0, sp, #0xe0
0000000000188e24	add	x1, sp, #0x80
0000000000188e28	bl	__ZN10CwPortBase17SetDefaultBGColorERK7CDColor
0000000000188e2c	add	x0, sp, #0x20
0000000000188e30	mov	w1, #0x2
0000000000188e34	bl	__ZN7CDColorC1E11ColorMethod
0000000000188e38	add	x0, sp, #0xe0
0000000000188e3c	add	x1, sp, #0x20
0000000000188e40	bl	__ZN10CwPortBase12SetBackColorERK7CDColor
0000000000188e44	add	x0, sp, #0xe0
0000000000188e48	add	x1, sp, #0x80
0000000000188e4c	bl	__ZN10CwPortBase12SetForeColorERK7CDColor
0000000000188e50	ldr	x0, [x22, #0x2b0]
0000000000188e54	add	x8, sp, #0x60
0000000000188e58	add	x1, sp, #0x90
0000000000188e5c	bl	__ZNK8DocScale15CurToInternRectERKN2cs12RectTemplateIiEE
0000000000188e60	add	x0, sp, #0xe0
0000000000188e64	add	x1, sp, #0x60
0000000000188e68	bl	__ZN17DrawingCanvasPort9PaintRectERKN2cs12RectTemplateIdEE
0000000000188e6c	ldr	x0, [x22, #0x8]
0000000000188e70	add	x8, sp, #0x50
0000000000188e74	bl	__ZNK12DocumentBase18GetForegroundColorEv
0000000000188e78	add	x0, sp, #0xe0
0000000000188e7c	add	x1, sp, #0x50
0000000000188e80	bl	__ZN10CwPortBase17SetDefaultFGColorERK7CDColor
0000000000188e84	add	x0, sp, #0x20
0000000000188e88	mov	w1, #0x3
0000000000188e8c	bl	__ZN7CDColorC1E11ColorMethod
0000000000188e90	add	x0, sp, #0xe0
0000000000188e94	add	x1, sp, #0x20
0000000000188e98	bl	__ZN10CwPortBase12SetForeColorERK7CDColor
0000000000188e9c	adrp	x23, 1412 ; 0x70c000
0000000000188ea0	add	x23, x23, #0x76c
0000000000188ea4	ldrb	w24, [x23]
0000000000188ea8	mov	w25, #0x1
0000000000188eac	strb	w25, [x23]
0000000000188eb0	mov	x0, x20
0000000000188eb4	bl	__ZNK11CdSelection18ValidateAllObjectsEv
0000000000188eb8	ldr	w8, [x21, #0x24]
0000000000188ebc	str	w8, [sp, #0x164]
0000000000188ec0	strb	w25, [sp, #0x24]
0000000000188ec4	str	xzr, [sp, #0x48]
0000000000188ec8	str	w25, [sp, #0x20]
0000000000188ecc	ldr	x8, [x20]
0000000000188ed0	ldr	x9, [x8, #0x78]
0000000000188ed4	mov	x8, sp
0000000000188ed8	mov	x0, x20
0000000000188edc	blr	x9
0000000000188ee0	ldp	q0, q1, [sp]
0000000000188ee4	stur	q0, [sp, #0x28]
0000000000188ee8	stur	q1, [sp, #0x38]
0000000000188eec	add	x1, sp, #0xe0
0000000000188ef0	add	x3, sp, #0x20
0000000000188ef4	mov	x0, x22
0000000000188ef8	mov	x2, x20
0000000000188efc	bl	__ZN4Page11DrawObjectsER10CwPortBaseRK11CdSelectionRK11DrawOptions
0000000000188f00	ldur	x0, [x29, #-0x70]
0000000000188f04	mov	x20, sp
0000000000188f08	mov	x8, sp
0000000000188f0c	bl	__ZNK16PostScriptCanvas6GetEPSEv
0000000000188f10	ldrb	w8, [sp, #0x17]
0000000000188f14	sxtb	w9, w8
0000000000188f18	ldp	x10, x11, [sp]
0000000000188f1c	cmp	w9, #0x0
0000000000188f20	csel	x1, x10, x20, lt
0000000000188f24	csel	x2, x11, x8, lt
0000000000188f28	mov	x0, x19
0000000000188f2c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000188f30	ldrsb	w8, [sp, #0x17]
0000000000188f34	tbz	w8, #0x1f, 0x188f40
0000000000188f38	ldr	x0, [sp]
0000000000188f3c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000188f40	strb	w24, [x23]
0000000000188f44	add	x0, sp, #0xa0
0000000000188f48	bl	__ZN19SaveAndRestoreScale7ReleaseEv
0000000000188f4c	adrp	x8, 1275 ; 0x683000
0000000000188f50	add	x8, x8, #0x850
0000000000188f54	add	x8, x8, #0x10
0000000000188f58	str	x8, [sp, #0xe0]
0000000000188f5c	add	x8, sp, #0xe0
0000000000188f60	add	x8, x8, #0xd8
0000000000188f64	str	x8, [sp, #0xa0]
0000000000188f68	add	x0, sp, #0xa0
0000000000188f6c	bl	__ZNSt3__16vectorINS_4pairINS0_I16GraphicPrimitiveNS_9allocatorIS2_EEEEN2cs12RectTemplateIiEEEENS3_IS9_EEE16__destroy_vectorclB8ue170006Ev
0000000000188f70	ldr	x19, [sp, #0x170]
0000000000188f74	cbz	x19, 0x188fa0
0000000000188f78	add	x8, x19, #0x8
0000000000188f7c	mov	x9, #-0x1
0000000000188f80	ldaddal	x9, x8, [x8]
0000000000188f84	cbnz	x8, 0x188fa0
0000000000188f88	ldr	x8, [x19]
0000000000188f8c	ldr	x8, [x8, #0x10]
0000000000188f90	mov	x0, x19
0000000000188f94	blr	x8
0000000000188f98	mov	x0, x19
0000000000188f9c	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
0000000000188fa0	add	x0, sp, #0xe0
0000000000188fa4	bl	__ZN10CwPortBaseD2Ev
0000000000188fa8	ldur	x19, [x29, #-0x68]
0000000000188fac	cbz	x19, 0x188fd8
0000000000188fb0	add	x8, x19, #0x8
0000000000188fb4	mov	x9, #-0x1
0000000000188fb8	ldaddal	x9, x8, [x8]
0000000000188fbc	cbnz	x8, 0x188fd8
0000000000188fc0	ldr	x8, [x19]
0000000000188fc4	ldr	x8, [x8, #0x10]
0000000000188fc8	mov	x0, x19
0000000000188fcc	blr	x8
0000000000188fd0	mov	x0, x19
0000000000188fd4	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
0000000000188fd8	add	sp, sp, #0x1e0
0000000000188fdc	ldp	x29, x30, [sp, #0x60]
0000000000188fe0	ldp	x20, x19, [sp, #0x50]
0000000000188fe4	ldp	x22, x21, [sp, #0x40]
0000000000188fe8	ldp	x24, x23, [sp, #0x30]
0000000000188fec	ldp	x26, x25, [sp, #0x20]
0000000000188ff0	ldp	d9, d8, [sp, #0x10]
0000000000188ff4	ldp	d11, d10, [sp], #0x70
0000000000188ff8	ret
0000000000188ffc	b	0x189068
0000000000189000	bl	___clang_call_terminate
0000000000189004	mov	x19, x0
0000000000189008	ldrsb	w8, [sp, #0x17]
000000000018900c	tbz	w8, #0x1f, 0x18902c
0000000000189010	ldr	x0, [sp]
; ... (truncated 31 instructions)
```

### `ImageGeneratorInterface::GetScaleMultiplierForObjects(CdSelection const&) const`

- **符号原名**：`__ZNK23ImageGeneratorInterface28GetScaleMultiplierForObjectsERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
0000000000188958	sub	sp, sp, #0x90
000000000018895c	stp	d11, d10, [sp, #0x40]
0000000000188960	stp	d9, d8, [sp, #0x50]
0000000000188964	stp	x22, x21, [sp, #0x60]
0000000000188968	stp	x20, x19, [sp, #0x70]
000000000018896c	stp	x29, x30, [sp, #0x80]
0000000000188970	add	x29, sp, #0x80
0000000000188974	mov	x19, x0
0000000000188978	ldr	w8, [x0, #0x30]
000000000018897c	cmp	w8, #0x1
0000000000188980	b.lt	0x188a04
0000000000188984	ldr	w8, [x19, #0x34]
0000000000188988	cmp	w8, #0x0
000000000018898c	b.le	0x188a04
0000000000188990	mov	x20, x1
0000000000188994	ldr	x21, [x1, #0x10]
0000000000188998	add	x0, sp, #0x10
000000000018899c	mov	x1, x21
00000000001889a0	bl	__ZN19SaveAndRestoreScaleC1EP4Page
00000000001889a4	adrp	x8, 1346 ; 0x6ca000
00000000001889a8	add	x8, x8, #0xb18
00000000001889ac	ldr	d0, [x8]
00000000001889b0	mov	x0, x21
00000000001889b4	bl	__ZN4Page11ChangeScaleEd
00000000001889b8	mov	x8, sp
00000000001889bc	mov	x0, x19
00000000001889c0	mov	x1, x20
00000000001889c4	bl	__ZNK23ImageGeneratorInterface25GetImageBoundsFromObjectsERK11CdSelection
00000000001889c8	ldr	d10, [x19, #0x30]
00000000001889cc	ldp	d9, d8, [sp]
00000000001889d0	add	x0, sp, #0x10
00000000001889d4	bl	__ZN19SaveAndRestoreScale7ReleaseEv
00000000001889d8	sshll.2d	v0, v10, #0x0
00000000001889dc	scvtf.2d	v0, v0
00000000001889e0	ext.16b	v0, v0, v0, #0x8
00000000001889e4	sub.2s	v1, v8, v9
00000000001889e8	sshll.2d	v1, v1, #0x0
00000000001889ec	scvtf.2d	v1, v1
00000000001889f0	fdiv.2d	v0, v0, v1
00000000001889f4	mov	d1, v0[1]
00000000001889f8	fcmp	d0, d1
00000000001889fc	fcsel	d0, d0, d1, mi
0000000000188a00	b	0x188a08
0000000000188a04	ldr	d0, [x19, #0x10]
0000000000188a08	ldp	x29, x30, [sp, #0x80]
0000000000188a0c	ldp	x20, x19, [sp, #0x70]
0000000000188a10	ldp	x22, x21, [sp, #0x60]
0000000000188a14	ldp	d9, d8, [sp, #0x50]
0000000000188a18	ldp	d11, d10, [sp, #0x40]
0000000000188a1c	add	sp, sp, #0x90
0000000000188a20	ret
0000000000188a24	bl	___clang_call_terminate
0000000000188a28	b	0x188a2c
0000000000188a2c	mov	x19, x0
0000000000188a30	add	x0, sp, #0x10
0000000000188a34	bl	__ZN19SaveAndRestoreScale7ReleaseEv
0000000000188a38	mov	x0, x19
0000000000188a3c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
0000000000188a40	bl	___clang_call_terminate
```

### `ImageGeneratorInterface::GetImageBoundsFromObjects(CdSelection const&) const`

- **符号原名**：`__ZNK23ImageGeneratorInterface25GetImageBoundsFromObjectsERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：54 行

```asm
0000000000188a44	sub	sp, sp, #0x70
0000000000188a48	stp	x22, x21, [sp, #0x40]
0000000000188a4c	stp	x20, x19, [sp, #0x50]
0000000000188a50	stp	x29, x30, [sp, #0x60]
0000000000188a54	add	x29, sp, #0x60
0000000000188a58	mov	x20, x1
0000000000188a5c	mov	x21, x0
0000000000188a60	mov	x19, x8
0000000000188a64	ldr	x8, [x1]
0000000000188a68	ldr	x9, [x8, #0x78]
0000000000188a6c	mov	x8, sp
0000000000188a70	mov	x0, x1
0000000000188a74	blr	x9
0000000000188a78	add	x8, x21, #0x18
0000000000188a7c	ld1r.2d	{ v0 }, [x8]
0000000000188a80	ldp	q1, q2, [sp]
0000000000188a84	fsub.2d	v1, v1, v0
0000000000188a88	fadd.2d	v0, v0, v2
0000000000188a8c	stp	q1, q0, [sp, #0x20]
0000000000188a90	ldr	x8, [x20, #0x10]
0000000000188a94	ldr	x0, [x8, #0x2b0]
0000000000188a98	add	x1, sp, #0x20
0000000000188a9c	mov	x8, x19
0000000000188aa0	bl	__ZNK8DocScale15InternToCurRectERKN2cs12RectTemplateIdEE
0000000000188aa4	ldr	w8, [x19, #0xc]
0000000000188aa8	ldr	w9, [x19, #0x4]
0000000000188aac	cmp	w8, w9
0000000000188ab0	b.eq	0x188ad8
0000000000188ab4	ldr	w8, [x19, #0x8]
0000000000188ab8	ldr	w9, [x19]
0000000000188abc	cmp	w8, w9
0000000000188ac0	b.eq	0x188ad8
0000000000188ac4	ldp	x29, x30, [sp, #0x60]
0000000000188ac8	ldp	x20, x19, [sp, #0x50]
0000000000188acc	ldp	x22, x21, [sp, #0x40]
0000000000188ad0	add	sp, sp, #0x70
0000000000188ad4	ret
0000000000188ad8	mov	w0, #0x10
0000000000188adc	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000188ae0	mov	x19, x0
0000000000188ae4	adrp	x1, 1171 ; 0x61b000
0000000000188ae8	add	x1, x1, #0xf71 ; literal pool for: "There are no objects in the image or the resulting image would be too small"
0000000000188aec	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000188af0	adrp	x1, 1266 ; 0x67a000
0000000000188af4	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
0000000000188af8	adrp	x2, 1266 ; 0x67a000
0000000000188afc	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000188b00	mov	x0, x19
0000000000188b04	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000188b08	mov	x20, x0
0000000000188b0c	mov	x0, x19
0000000000188b10	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000188b14	mov	x0, x20
0000000000188b18	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ImageGeneratorInterface::GetCDXMLFromObjects(CdSelection const&) const`

- **符号原名**：`__ZNK23ImageGeneratorInterface19GetCDXMLFromObjectsERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：53 行

```asm
0000000000188b1c	sub	sp, sp, #0x140
0000000000188b20	stp	x22, x21, [sp, #0x110]
0000000000188b24	stp	x20, x19, [sp, #0x120]
0000000000188b28	stp	x29, x30, [sp, #0x130]
0000000000188b2c	add	x29, sp, #0x130
0000000000188b30	mov	x0, x1
0000000000188b34	mov	x20, x8
0000000000188b38	bl	__ZNK11CdSelection20GetCDXDocumentObjectEv
0000000000188b3c	mov	x19, x0
0000000000188b40	add	x21, sp, #0x8
0000000000188b44	add	x0, sp, #0x8
0000000000188b48	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
0000000000188b4c	str	x21, [sp]
0000000000188b50	mov	x1, sp
0000000000188b54	mov	x0, x19
0000000000188b58	bl	0x57529c ; symbol stub for: __ZNK9CDXObject8XMLWriteER11XMLDataSink
0000000000188b5c	add	x19, x21, #0x8
0000000000188b60	mov	x8, x20
0000000000188b64	mov	x0, x19
0000000000188b68	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
0000000000188b6c	adrp	x20, 1266 ; 0x67a000
0000000000188b70	ldr	x20, [x20, #0x9f0] ; literal pool symbol address: __ZTTNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
0000000000188b74	ldr	x8, [x20]
0000000000188b78	str	x8, [sp, #0x8]
0000000000188b7c	ldr	x9, [x20, #0x18]
0000000000188b80	ldur	x8, [x8, #-0x18]
0000000000188b84	add	x21, sp, #0x8
0000000000188b88	str	x9, [x21, x8]
0000000000188b8c	adrp	x8, 1266 ; 0x67a000
0000000000188b90	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
0000000000188b94	add	x8, x8, #0x10
0000000000188b98	str	x8, [sp, #0x10]
0000000000188b9c	ldrsb	w8, [sp, #0x67]
0000000000188ba0	tbz	w8, #0x1f, 0x188bac
0000000000188ba4	ldr	x0, [sp, #0x50]
0000000000188ba8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000188bac	mov	x0, x19
0000000000188bb0	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
0000000000188bb4	add	x1, x20, #0x8
0000000000188bb8	add	x0, sp, #0x8
0000000000188bbc	bl	0x57568c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
0000000000188bc0	add	x0, x21, #0x70
0000000000188bc4	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
0000000000188bc8	ldp	x29, x30, [sp, #0x130]
0000000000188bcc	ldp	x20, x19, [sp, #0x120]
0000000000188bd0	ldp	x22, x21, [sp, #0x110]
0000000000188bd4	add	sp, sp, #0x140
0000000000188bd8	ret
0000000000188bdc	mov	x19, x0
0000000000188be0	add	x0, sp, #0x8
0000000000188be4	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
0000000000188be8	mov	x0, x19
0000000000188bec	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ImageGeneratorInterface::SetScaleMultiplier(double)`

- **符号原名**：`__ZN23ImageGeneratorInterface18SetScaleMultiplierEd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：26 行

```asm
0000000000188420	stp	x20, x19, [sp, #-0x20]!
0000000000188424	stp	x29, x30, [sp, #0x10]
0000000000188428	add	x29, sp, #0x10
000000000018842c	fcmp	d0, #0.0
0000000000188430	b.ls	0x188444
0000000000188434	str	d0, [x0, #0x10]
0000000000188438	ldp	x29, x30, [sp, #0x10]
000000000018843c	ldp	x20, x19, [sp], #0x20
0000000000188440	ret
0000000000188444	mov	w0, #0x10
0000000000188448	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000018844c	mov	x19, x0
0000000000188450	adrp	x1, 1171 ; 0x61b000
0000000000188454	add	x1, x1, #0xdca ; literal pool for: "The scale value must be greater than zero"
0000000000188458	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
000000000018845c	adrp	x1, 1266 ; 0x67a000
0000000000188460	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
0000000000188464	adrp	x2, 1266 ; 0x67a000
0000000000188468	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
000000000018846c	mov	x0, x19
0000000000188470	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000188474	mov	x20, x0
0000000000188478	mov	x0, x19
000000000018847c	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000188480	mov	x0, x20
0000000000188484	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ImageGeneratorInterface::GenerateEMFFromObjects(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const`

- **符号原名**：`__ZNK23ImageGeneratorInterface22GenerateEMFFromObjectsERK11CdSelectionRNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
0000000000189090	stp	x20, x19, [sp, #-0x20]!
0000000000189094	stp	x29, x30, [sp, #0x10]
0000000000189098	add	x29, sp, #0x10
000000000018909c	mov	w0, #0x10
00000000001890a0	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000001890a4	mov	x19, x0
00000000001890a8	adrp	x1, 1170 ; 0x61b000
00000000001890ac	add	x1, x1, #0xdf4 ; literal pool for: "EMF image generation is not supported on this platform"
00000000001890b0	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000001890b4	adrp	x1, 1265 ; 0x67a000
00000000001890b8	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
00000000001890bc	adrp	x2, 1265 ; 0x67a000
00000000001890c0	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000001890c4	mov	x0, x19
00000000001890c8	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000001890cc	mov	x20, x0
00000000001890d0	mov	x0, x19
00000000001890d4	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000001890d8	mov	x0, x20
00000000001890dc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ImageGeneratorInterface::GeneratePDFFromObjects(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const`

- **符号原名**：`__ZNK23ImageGeneratorInterface22GeneratePDFFromObjectsERK11CdSelectionRNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
00000000001890e0	stp	x20, x19, [sp, #-0x20]!
00000000001890e4	stp	x29, x30, [sp, #0x10]
00000000001890e8	add	x29, sp, #0x10
00000000001890ec	mov	w0, #0x10
00000000001890f0	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000001890f4	mov	x19, x0
00000000001890f8	adrp	x1, 1170 ; 0x61b000
00000000001890fc	add	x1, x1, #0xe2b ; literal pool for: "PDF generation is not supported on this platform"
0000000000189100	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000189104	adrp	x1, 1265 ; 0x67a000
0000000000189108	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
000000000018910c	adrp	x2, 1265 ; 0x67a000
0000000000189110	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000189114	mov	x0, x19
0000000000189118	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000018911c	mov	x20, x0
0000000000189120	mov	x0, x19
0000000000189124	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000189128	mov	x0, x20
000000000018912c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ImageGeneratorInterface::GeneratePNGFromObjectsSelf(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const`

- **符号原名**：`__ZNK23ImageGeneratorInterface26GeneratePNGFromObjectsSelfERK11CdSelectionRNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
0000000000189130	stp	x20, x19, [sp, #-0x20]!
0000000000189134	stp	x29, x30, [sp, #0x10]
0000000000189138	add	x29, sp, #0x10
000000000018913c	mov	w0, #0x10
0000000000189140	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000189144	mov	x19, x0
0000000000189148	adrp	x1, 1170 ; 0x61b000
000000000018914c	add	x1, x1, #0xe5c ; literal pool for: "PNG image generation is not supported on this platform"
0000000000189150	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000189154	adrp	x1, 1265 ; 0x67a000
0000000000189158	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
000000000018915c	adrp	x2, 1265 ; 0x67a000
0000000000189160	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000189164	mov	x0, x19
0000000000189168	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000018916c	mov	x20, x0
0000000000189170	mov	x0, x19
0000000000189174	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000189178	mov	x0, x20
000000000018917c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ImageGeneratorInterface::GenerateJPEGFromObjectsSelf(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const`

- **符号原名**：`__ZNK23ImageGeneratorInterface27GenerateJPEGFromObjectsSelfERK11CdSelectionRNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
0000000000189180	stp	x20, x19, [sp, #-0x20]!
0000000000189184	stp	x29, x30, [sp, #0x10]
0000000000189188	add	x29, sp, #0x10
000000000018918c	mov	w0, #0x10
0000000000189190	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000189194	mov	x19, x0
0000000000189198	adrp	x1, 1170 ; 0x61b000
000000000018919c	add	x1, x1, #0xe93 ; literal pool for: "JPEG image generation is not supported on this platform"
00000000001891a0	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000001891a4	adrp	x1, 1265 ; 0x67a000
00000000001891a8	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
00000000001891ac	adrp	x2, 1265 ; 0x67a000
00000000001891b0	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000001891b4	mov	x0, x19
00000000001891b8	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000001891bc	mov	x20, x0
00000000001891c0	mov	x0, x19
00000000001891c4	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000001891c8	mov	x0, x20
00000000001891cc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ImageGeneratorInterface::GenerateGIFFromObjectsSelf(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const`

- **符号原名**：`__ZNK23ImageGeneratorInterface26GenerateGIFFromObjectsSelfERK11CdSelectionRNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
00000000001891d0	stp	x20, x19, [sp, #-0x20]!
00000000001891d4	stp	x29, x30, [sp, #0x10]
00000000001891d8	add	x29, sp, #0x10
00000000001891dc	mov	w0, #0x10
00000000001891e0	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000001891e4	mov	x19, x0
00000000001891e8	adrp	x1, 1170 ; 0x61b000
00000000001891ec	add	x1, x1, #0xecb ; literal pool for: "GIF image generation is not supported on this platform"
00000000001891f0	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000001891f4	adrp	x1, 1265 ; 0x67a000
00000000001891f8	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
00000000001891fc	adrp	x2, 1265 ; 0x67a000
0000000000189200	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000189204	mov	x0, x19
0000000000189208	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000018920c	mov	x20, x0
0000000000189210	mov	x0, x19
0000000000189214	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000189218	mov	x0, x20
000000000018921c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ImageGeneratorInterface::GenerateBMPFromObjectsSelf(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const`

- **符号原名**：`__ZNK23ImageGeneratorInterface26GenerateBMPFromObjectsSelfERK11CdSelectionRNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
0000000000189220	stp	x20, x19, [sp, #-0x20]!
0000000000189224	stp	x29, x30, [sp, #0x10]
0000000000189228	add	x29, sp, #0x10
000000000018922c	mov	w0, #0x10
0000000000189230	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000189234	mov	x19, x0
0000000000189238	adrp	x1, 1170 ; 0x61b000
000000000018923c	add	x1, x1, #0xf02 ; literal pool for: "BMP image generation is not supported on this platform"
0000000000189240	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000189244	adrp	x1, 1265 ; 0x67a000
0000000000189248	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
000000000018924c	adrp	x2, 1265 ; 0x67a000
0000000000189250	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000189254	mov	x0, x19
0000000000189258	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000018925c	mov	x20, x0
0000000000189260	mov	x0, x19
0000000000189264	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000189268	mov	x0, x20
000000000018926c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ImageGeneratorInterface::GenerateTIFFFromObjectsSelf(CdSelection const&, std::__1::basic_ostream<char, std::__1::char_traits<char>>&) const`

- **符号原名**：`__ZNK23ImageGeneratorInterface27GenerateTIFFFromObjectsSelfERK11CdSelectionRNSt3__113basic_ostreamIcNS3_11char_traitsIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
0000000000189270	stp	x20, x19, [sp, #-0x20]!
0000000000189274	stp	x29, x30, [sp, #0x10]
0000000000189278	add	x29, sp, #0x10
000000000018927c	mov	w0, #0x10
0000000000189280	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000189284	mov	x19, x0
0000000000189288	adrp	x1, 1170 ; 0x61b000
000000000018928c	add	x1, x1, #0xf39 ; literal pool for: "TIFF image generation is not supported on this platform"
0000000000189290	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000189294	adrp	x1, 1265 ; 0x67a000
0000000000189298	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
000000000018929c	adrp	x2, 1265 ; 0x67a000
00000000001892a0	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000001892a4	mov	x0, x19
00000000001892a8	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000001892ac	mov	x20, x0
00000000001892b0	mov	x0, x19
00000000001892b4	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000001892b8	mov	x0, x20
00000000001892bc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ImageGeneratorInterface::ImageGeneratorInterface()`

- **符号原名**：`__ZN23ImageGeneratorInterfaceC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
000000000018839c	adrp	x8, 1281 ; 0x689000
00000000001883a0	add	x8, x8, #0x4d8
00000000001883a4	str	x8, [x0]
00000000001883a8	mov	w8, #0x1
00000000001883ac	strb	w8, [x0, #0x8]
00000000001883b0	adrp	x9, 1024 ; 0x588000
00000000001883b4	ldr	q0, [x9, #0xd70]
00000000001883b8	str	q0, [x0, #0x10]
00000000001883bc	strh	wzr, [x0, #0x20]
00000000001883c0	adrp	x9, 1030 ; 0x58e000
00000000001883c4	ldr	q0, [x9, #0x8b0]
00000000001883c8	stur	q0, [x0, #0x24]
00000000001883cc	str	wzr, [x0, #0x34]
00000000001883d0	strb	w8, [x0, #0x38]
00000000001883d4	ret
```

### `ImageGeneratorInterface::ImageGeneratorInterface()`

- **符号原名**：`__ZN23ImageGeneratorInterfaceC1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
00000000001883d8	adrp	x8, 1281 ; 0x689000
00000000001883dc	add	x8, x8, #0x4d8
00000000001883e0	str	x8, [x0]
00000000001883e4	mov	w8, #0x1
00000000001883e8	strb	w8, [x0, #0x8]
00000000001883ec	adrp	x9, 1024 ; 0x588000
00000000001883f0	ldr	q0, [x9, #0xd70]
00000000001883f4	str	q0, [x0, #0x10]
00000000001883f8	strh	wzr, [x0, #0x20]
00000000001883fc	adrp	x9, 1030 ; 0x58e000
0000000000188400	ldr	q0, [x9, #0x8b0]
0000000000188404	stur	q0, [x0, #0x24]
0000000000188408	str	wzr, [x0, #0x34]
000000000018840c	strb	w8, [x0, #0x38]
0000000000188410	ret
```

### `ImageGeneratorInterface::GetScaleInInternCoordsForObjects(CdSelection const&) const`

- **符号原名**：`__ZNK23ImageGeneratorInterface32GetScaleInInternCoordsForObjectsERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
00000000001892d8	stp	d9, d8, [sp, #-0x20]!
00000000001892dc	stp	x29, x30, [sp, #0x10]
00000000001892e0	add	x29, sp, #0x10
00000000001892e4	adrp	x8, 1345 ; 0x6ca000
00000000001892e8	add	x8, x8, #0xb18
00000000001892ec	ldr	d8, [x8]
00000000001892f0	bl	__ZNK23ImageGeneratorInterface28GetScaleMultiplierForObjectsERK11CdSelection
00000000001892f4	fdiv	d0, d8, d0
00000000001892f8	ldp	x29, x30, [sp, #0x10]
00000000001892fc	ldp	d9, d8, [sp], #0x20
0000000000189300	ret
```

### `ImageGeneratorInterface::GetScaleInInternCoords() const`

- **符号原名**：`__ZNK23ImageGeneratorInterface22GetScaleInInternCoordsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
00000000001892c0	adrp	x8, 1345 ; 0x6ca000
00000000001892c4	add	x8, x8, #0xb18
00000000001892c8	ldr	d0, [x8]
00000000001892cc	ldr	d1, [x0, #0x10]
00000000001892d0	fdiv	d0, d0, d1
00000000001892d4	ret
```


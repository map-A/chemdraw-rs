# 类反汇编规范：`Ter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：14

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `Ter::SCreate(CDText*)` | 21 | Medium |
| `Ter::Ter(CDText*)` | 206 | Complex |
| `Ter::~Ter()` | 47 | Complex |
| `Ter::~Ter()` | 1 | Trivial/Inline |
| `Ter::~Ter()` | 1 | Trivial/Inline |
| `Ter::GetCDText() const` | 2 | Trivial/Inline |
| `Ter::GetOriginalText() const` | 2 | Trivial/Inline |
| `Ter::GetOriginalParser() const` | 2 | Trivial/Inline |
| `Ter::RestoreOriginalParser()` | 4 | Trivial/Inline |
| `Ter::WillUpdateTextObject()` | 18 | Medium |
| `Ter::SetModifiedSuperSubScripting(bool)` | 2 | Trivial/Inline |
| `Ter::IsModifiedSuperSubScripting() const` | 2 | Trivial/Inline |
| `Ter::CaptureTextAnchor()` | 68 | Complex |
| `Ter::ApplyTextAnchor()` | 109 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `Ter::Ter(CDText*)`

- **符号原名**：`__ZN3TerC2EP6CDText`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：206 行

```asm
00000000003af484	sub	sp, sp, #0x90
00000000003af488	stp	x22, x21, [sp, #0x60]
00000000003af48c	stp	x20, x19, [sp, #0x70]
00000000003af490	stp	x29, x30, [sp, #0x80]
00000000003af494	add	x29, sp, #0x80
00000000003af498	mov	x22, x1
00000000003af49c	mov	x19, x0
00000000003af4a0	adrp	x8, 756 ; 0x6a3000
00000000003af4a4	add	x8, x8, #0x678
00000000003af4a8	stp	x8, x1, [x0]
00000000003af4ac	mov	x21, x0
00000000003af4b0	str	xzr, [x21, #0x10]!
00000000003af4b4	strb	wzr, [x0, #0x18]
00000000003af4b8	strb	wzr, [x0, #0x40]
00000000003af4bc	strb	wzr, [x0, #0x48]
00000000003af4c0	add	x20, x0, #0x50
00000000003af4c4	stp	xzr, xzr, [x0, #0x28]
00000000003af4c8	str	xzr, [x0, #0x20]
00000000003af4cc	strb	wzr, [x0, #0x38]
00000000003af4d0	ldrsb	w8, [x1, #0x107]
00000000003af4d4	tbnz	w8, #0x1f, 0x3af4f0
00000000003af4d8	add	x8, x22, #0xf0
00000000003af4dc	ldr	q0, [x8]
00000000003af4e0	ldr	x8, [x8, #0x10]
00000000003af4e4	str	x8, [x20, #0x10]
00000000003af4e8	str	q0, [x20]
00000000003af4ec	b	0x3af4fc
00000000003af4f0	ldp	x1, x2, [x22, #0xf0]
00000000003af4f4	mov	x0, x20
00000000003af4f8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003af4fc	mov	x0, x22
00000000003af500	bl	__ZNK6CDText10IsSelectedEv
00000000003af504	cbz	w0, 0x3af6f4
00000000003af508	ldrh	w8, [x22, #0x198]
00000000003af50c	cbz	w8, 0x3af6f4
00000000003af510	ldr	x8, [x22]
00000000003af514	ldr	x9, [x8, #0x1f8]
00000000003af518	add	x8, sp, #0x20
00000000003af51c	mov	x0, x22
00000000003af520	blr	x9
00000000003af524	ldr	q0, [sp, #0x20]
00000000003af528	str	q0, [x19, #0x20]
00000000003af52c	ldr	d0, [sp, #0x30]
00000000003af530	str	d0, [x19, #0x30]
00000000003af534	mov	w8, #0x1
00000000003af538	strb	w8, [x19, #0x18]
00000000003af53c	ldr	x8, [x22]
00000000003af540	ldr	x9, [x8, #0x1f8]
00000000003af544	add	x8, sp, #0x40
00000000003af548	mov	x0, x22
00000000003af54c	blr	x9
00000000003af550	ldr	x8, [x22]
00000000003af554	ldr	x9, [x8, #0x1d0]
00000000003af558	add	x8, sp, #0x20
00000000003af55c	mov	x0, x22
00000000003af560	blr	x9
00000000003af564	ldr	d0, [sp, #0x20]
00000000003af568	str	d0, [sp, #0x48]
00000000003af56c	add	x1, sp, #0x40
00000000003af570	mov	x0, x22
00000000003af574	bl	__ZNK6CDText14SetRawPositionERKN2cs15PointTemplate3DIdEE
00000000003af578	ldr	x8, [x22]
00000000003af57c	ldr	x9, [x8, #0x1f8]
00000000003af580	add	x8, sp, #0x20
00000000003af584	mov	x0, x22
00000000003af588	blr	x9
00000000003af58c	ldr	q0, [sp, #0x20]
00000000003af590	str	q0, [sp, #0x40]
00000000003af594	ldr	d0, [sp, #0x30]
00000000003af598	str	d0, [sp, #0x50]
00000000003af59c	ldr	x8, [x22, #0x190]
00000000003af5a0	ldr	x9, [x22]
00000000003af5a4	ldr	x9, [x9, #0x50]
00000000003af5a8	cmp	x8, #0x0
00000000003af5ac	mov	w8, #0x823
00000000003af5b0	mov	w10, #0x80c
00000000003af5b4	csel	w1, w10, w8, eq
00000000003af5b8	mov	x0, x22
00000000003af5bc	blr	x9
00000000003af5c0	bl	__ZNK9CDVariant5AsIntEv
00000000003af5c4	cmp	w0, #0x1
00000000003af5c8	b.ne	0x3af608
00000000003af5cc	ldr	x8, [x22]
00000000003af5d0	ldr	x9, [x8, #0x1d0]
00000000003af5d4	add	x8, sp, #0x20
00000000003af5d8	mov	x0, x22
00000000003af5dc	blr	x9
00000000003af5e0	ldr	d0, [sp, #0x28]
00000000003af5e4	ldr	d1, [sp, #0x38]
00000000003af5e8	fadd	d0, d0, d1
00000000003af5ec	fmov	d1, #0.50000000
00000000003af5f0	fmul	d0, d0, d1
00000000003af5f4	str	d0, [sp, #0x40]
00000000003af5f8	add	x1, sp, #0x40
00000000003af5fc	mov	x0, x22
00000000003af600	bl	__ZNK6CDText14SetRawPositionERKN2cs15PointTemplate3DIdEE
00000000003af604	b	0x3af670
00000000003af608	ldr	x8, [x22, #0x190]
00000000003af60c	ldr	x9, [x22]
00000000003af610	ldr	x9, [x9, #0x50]
00000000003af614	cmp	x8, #0x0
00000000003af618	mov	w8, #0x823
00000000003af61c	mov	w10, #0x80c
00000000003af620	csel	w1, w10, w8, eq
00000000003af624	mov	x0, x22
00000000003af628	blr	x9
00000000003af62c	bl	__ZNK9CDVariant5AsIntEv
00000000003af630	cmn	w0, #0x1
00000000003af634	b.eq	0x3af654
00000000003af638	ldr	x8, [x22]
00000000003af63c	ldr	x9, [x8, #0x1d0]
00000000003af640	add	x8, sp, #0x20
00000000003af644	mov	x0, x22
00000000003af648	blr	x9
00000000003af64c	ldr	d0, [sp, #0x28]
00000000003af650	b	0x3af66c
00000000003af654	ldr	x8, [x22]
00000000003af658	ldr	x9, [x8, #0x1d0]
00000000003af65c	add	x8, sp, #0x20
00000000003af660	mov	x0, x22
00000000003af664	blr	x9
00000000003af668	ldr	d0, [sp, #0x38]
00000000003af66c	str	d0, [sp, #0x40]
00000000003af670	add	x1, sp, #0x40
00000000003af674	mov	x0, x22
00000000003af678	bl	__ZNK6CDText14SetRawPositionERKN2cs15PointTemplate3DIdEE
00000000003af67c	ldp	x8, x9, [x22, #0x120]
00000000003af680	cmp	x8, x9
00000000003af684	b.eq	0x3af6d4
00000000003af688	ldr	x8, [x22]
00000000003af68c	ldr	x9, [x8, #0x1f8]
00000000003af690	add	x8, sp, #0x8
00000000003af694	mov	x0, x22
00000000003af698	blr	x9
00000000003af69c	ldr	x0, [x22, #0x70]
00000000003af6a0	add	x8, sp, #0x20
00000000003af6a4	bl	__ZNK4Page28GetPageInternRectInOwnCoordsEv
00000000003af6a8	ldr	d0, [sp, #0x20]
00000000003af6ac	ldr	x8, [x22, #0x120]
00000000003af6b0	ldr	d1, [x8]
00000000003af6b4	fadd	d0, d0, d1
00000000003af6b8	ldr	d1, [sp, #0x10]
00000000003af6bc	fcmp	d1, d0
00000000003af6c0	fcsel	d0, d0, d1, mi
00000000003af6c4	str	d0, [sp, #0x10]
00000000003af6c8	add	x1, sp, #0x8
00000000003af6cc	mov	x0, x22
00000000003af6d0	bl	__ZNK6CDText14SetRawPositionERKN2cs15PointTemplate3DIdEE
00000000003af6d4	ldr	x8, [x22]
00000000003af6d8	ldr	x8, [x8, #0xb0]
00000000003af6dc	mov	x0, x22
00000000003af6e0	blr	x8
00000000003af6e4	ldr	x8, [x22]
00000000003af6e8	ldr	x8, [x8, #0xb8]
00000000003af6ec	mov	x0, x22
00000000003af6f0	blr	x8
00000000003af6f4	ldr	x8, [x19, #0x8]
00000000003af6f8	ldr	x9, [x8, #0x18]
00000000003af6fc	cbz	x9, 0x3af708
00000000003af700	mov	w9, #0x1
00000000003af704	b	0x3af714
00000000003af708	ldrb	w9, [x8, #0x20]
00000000003af70c	cmp	w9, #0x0
00000000003af710	cset	w9, ne
00000000003af714	strb	w9, [x19, #0x68]
00000000003af718	ldr	x0, [x8, #0x70]
00000000003af71c	bl	__ZNK4Page10InvalLassoEv
00000000003af720	ldr	x0, [x19, #0x8]
00000000003af724	ldr	x8, [x0]
00000000003af728	ldr	x8, [x8, #0x10]
00000000003af72c	mov	w1, #0x0
00000000003af730	blr	x8
00000000003af734	ldr	x0, [x19, #0x8]
00000000003af738	strb	wzr, [x0, #0x1a8]
00000000003af73c	mov	x1, x21
00000000003af740	bl	__ZN6CDText10SwapParserEPP11LabelParser
00000000003af744	ldr	x0, [x19, #0x8]
00000000003af748	ldr	x8, [x0]
00000000003af74c	ldr	x8, [x8, #0xb0]
00000000003af750	blr	x8
00000000003af754	ldr	x0, [x19, #0x8]
00000000003af758	ldr	x8, [x0]
00000000003af75c	ldr	x8, [x8, #0xb8]
00000000003af760	blr	x8
00000000003af764	mov	x0, x19
00000000003af768	ldp	x29, x30, [sp, #0x80]
00000000003af76c	ldp	x20, x19, [sp, #0x70]
00000000003af770	ldp	x22, x21, [sp, #0x60]
00000000003af774	add	sp, sp, #0x90
00000000003af778	ret
00000000003af77c	b	0x3af7a0
00000000003af780	b	0x3af7a0
00000000003af784	b	0x3af7a0
00000000003af788	b	0x3af7a0
00000000003af78c	b	0x3af7a0
00000000003af790	b	0x3af7a0
00000000003af794	b	0x3af7a0
00000000003af798	b	0x3af7a0
00000000003af79c	b	0x3af7a0
00000000003af7a0	mov	x21, x0
00000000003af7a4	ldrsb	w8, [x19, #0x67]
00000000003af7a8	tbz	w8, #0x1f, 0x3af7b4
00000000003af7ac	ldr	x0, [x20]
00000000003af7b0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003af7b4	mov	x0, x21
00000000003af7b8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `Ter::ApplyTextAnchor()`

- **符号原名**：`__ZN3Ter15ApplyTextAnchorEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：109 行

```asm
00000000003afa10	sub	sp, sp, #0xa0
00000000003afa14	stp	d11, d10, [sp, #0x50]
00000000003afa18	stp	d9, d8, [sp, #0x60]
00000000003afa1c	stp	x22, x21, [sp, #0x70]
00000000003afa20	stp	x20, x19, [sp, #0x80]
00000000003afa24	stp	x29, x30, [sp, #0x90]
00000000003afa28	add	x29, sp, #0x90
00000000003afa2c	ldrb	w8, [x0, #0x48]
00000000003afa30	cbz	w8, 0x3afb74
00000000003afa34	mov	x20, x0
00000000003afa38	ldr	x19, [x0, #0x8]
00000000003afa3c	stp	xzr, xzr, [sp, #0x40]
00000000003afa40	ldp	x1, x8, [x19, #0x108]
00000000003afa44	cmp	x1, x8
00000000003afa48	b.eq	0x3afb74
00000000003afa4c	ldr	x8, [x19, #0x70]
00000000003afa50	ldr	x0, [x8, #0x2b0]
00000000003afa54	add	x2, sp, #0x48
00000000003afa58	add	x3, sp, #0x40
00000000003afa5c	bl	__Z22GetFontHeightAndAscentPK8DocScaleNSt3__111__wrap_iterIPK19CaptionStyleElementEEPdS8_
00000000003afa60	ldr	d0, [sp, #0x48]
00000000003afa64	fcmp	d0, #0.0
00000000003afa68	b.ls	0x3afb74
00000000003afa6c	ldr	x8, [x20]
00000000003afa70	ldr	x9, [x8, #0x28]
00000000003afa74	add	x21, sp, #0x28
00000000003afa78	add	x8, sp, #0x28
00000000003afa7c	mov	x0, x20
00000000003afa80	blr	x9
00000000003afa84	ldrb	w9, [sp, #0x3f]
00000000003afa88	sxtb	w8, w9
00000000003afa8c	ldp	x10, x11, [sp, #0x28]
00000000003afa90	cmp	w8, #0x0
00000000003afa94	csel	x8, x10, x21, lt
00000000003afa98	csel	x9, x11, x9, lt
00000000003afa9c	cbz	x9, 0x3afac4
00000000003afaa0	mov	x10, #0x0
00000000003afaa4	ldrb	w11, [x8], #0x1
00000000003afaa8	cmp	w11, #0xd
00000000003afaac	cinc	x10, x10, eq
00000000003afab0	subs	x9, x9, #0x1
00000000003afab4	b.ne	0x3afaa4
00000000003afab8	add	x8, x10, #0x1
00000000003afabc	scvtf	d8, x8
00000000003afac0	b	0x3afac8
00000000003afac4	fmov	d8, #1.00000000
00000000003afac8	mov	x0, x19
00000000003afacc	bl	__ZNK6CDText16GetGrowDirectionEv
00000000003afad0	mov	x21, x0
00000000003afad4	ldr	d9, [x20, #0x40]
00000000003afad8	ldr	d10, [sp, #0x48]
00000000003afadc	ldr	x8, [x19]
00000000003afae0	ldr	x9, [x8, #0x1f8]
00000000003afae4	add	x8, sp, #0x10
00000000003afae8	mov	x0, x19
00000000003afaec	blr	x9
00000000003afaf0	cmp	w21, #0x2
00000000003afaf4	fmov	d0, #1.00000000
00000000003afaf8	fmov	d1, #2.00000000
00000000003afafc	fcsel	d1, d1, d0, eq
00000000003afb00	fsub	d0, d0, d8
00000000003afb04	fmul	d0, d0, d10
00000000003afb08	fdiv	d0, d0, d1
00000000003afb0c	fadd	d0, d9, d0
00000000003afb10	ldr	d1, [sp, #0x18]
00000000003afb14	fsub	d8, d0, d1
00000000003afb18	fcmp	d8, #0.0
00000000003afb1c	b.eq	0x3afb64
00000000003afb20	ldr	x8, [x19, #0x70]
00000000003afb24	ldr	x1, [x8, #0x8]
00000000003afb28	mov	x0, sp
00000000003afb2c	bl	__ZN12UndoDisablerC1EP12DocumentBase
00000000003afb30	ldr	x8, [x19]
00000000003afb34	ldr	x9, [x8, #0x1f8]
00000000003afb38	add	x8, sp, #0x10
00000000003afb3c	mov	x0, x19
00000000003afb40	blr	x9
00000000003afb44	ldr	d0, [sp, #0x18]
00000000003afb48	fadd	d0, d8, d0
00000000003afb4c	str	d0, [sp, #0x18]
00000000003afb50	add	x1, sp, #0x10
00000000003afb54	mov	x0, x19
00000000003afb58	bl	__ZNK6CDText14SetRawPositionERKN2cs15PointTemplate3DIdEE
00000000003afb5c	mov	x0, sp
00000000003afb60	bl	__ZN12UndoDisablerD1Ev
00000000003afb64	ldrsb	w8, [sp, #0x3f]
00000000003afb68	tbz	w8, #0x1f, 0x3afb74
00000000003afb6c	ldr	x0, [sp, #0x28]
00000000003afb70	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003afb74	ldp	x29, x30, [sp, #0x90]
00000000003afb78	ldp	x20, x19, [sp, #0x80]
00000000003afb7c	ldp	x22, x21, [sp, #0x70]
00000000003afb80	ldp	d9, d8, [sp, #0x60]
00000000003afb84	ldp	d11, d10, [sp, #0x50]
00000000003afb88	add	sp, sp, #0xa0
00000000003afb8c	ret
00000000003afb90	b	0x3afb98
00000000003afb94	b	0x3afb98
00000000003afb98	mov	x19, x0
00000000003afb9c	b	0x3afbac
00000000003afba0	mov	x19, x0
00000000003afba4	mov	x0, sp
00000000003afba8	bl	__ZN12UndoDisablerD1Ev
00000000003afbac	ldrsb	w8, [sp, #0x3f]
00000000003afbb0	tbz	w8, #0x1f, 0x3afbbc
00000000003afbb4	ldr	x0, [sp, #0x28]
00000000003afbb8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003afbbc	mov	x0, x19
00000000003afbc0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `Ter::CaptureTextAnchor()`

- **符号原名**：`__ZN3Ter17CaptureTextAnchorEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：68 行

```asm
00000000003af900	sub	sp, sp, #0x70
00000000003af904	stp	d9, d8, [sp, #0x30]
00000000003af908	stp	x22, x21, [sp, #0x40]
00000000003af90c	stp	x20, x19, [sp, #0x50]
00000000003af910	stp	x29, x30, [sp, #0x60]
00000000003af914	add	x29, sp, #0x60
00000000003af918	mov	x19, x0
00000000003af91c	ldr	x20, [x0, #0x8]
00000000003af920	mov	x0, x20
00000000003af924	bl	__ZNK6CDText16GetGrowDirectionEv
00000000003af928	tst	w0, #0xfffffffd
00000000003af92c	b.eq	0x3af948
00000000003af930	ldp	x29, x30, [sp, #0x60]
00000000003af934	ldp	x20, x19, [sp, #0x50]
00000000003af938	ldp	x22, x21, [sp, #0x40]
00000000003af93c	ldp	d9, d8, [sp, #0x30]
00000000003af940	add	sp, sp, #0x70
00000000003af944	ret
00000000003af948	stp	xzr, xzr, [sp, #0x20]
00000000003af94c	ldp	x1, x8, [x20, #0x108]
00000000003af950	cmp	x1, x8
00000000003af954	b.eq	0x3af930
00000000003af958	mov	x21, x0
00000000003af95c	ldr	x8, [x20, #0x70]
00000000003af960	ldr	x0, [x8, #0x2b0]
00000000003af964	add	x2, sp, #0x28
00000000003af968	add	x3, sp, #0x20
00000000003af96c	bl	__Z22GetFontHeightAndAscentPK8DocScaleNSt3__111__wrap_iterIPK19CaptionStyleElementEEPdS8_
00000000003af970	ldr	d0, [sp, #0x28]
00000000003af974	fcmp	d0, #0.0
00000000003af978	b.ls	0x3af930
00000000003af97c	ldrsb	w9, [x20, #0x107]
00000000003af980	tbnz	w9, #0x1f, 0x3af9bc
00000000003af984	add	x8, x20, #0xf0
00000000003af988	and	x9, x9, #0xff
00000000003af98c	cbz	x9, 0x3af9c4
00000000003af990	mov	x10, #0x0
00000000003af994	ldrb	w11, [x8], #0x1
00000000003af998	cmp	w11, #0xd
00000000003af99c	cinc	x10, x10, eq
00000000003af9a0	subs	x9, x9, #0x1
00000000003af9a4	b.ne	0x3af994
00000000003af9a8	add	x8, x10, #0x1
00000000003af9ac	scvtf	d0, x8
00000000003af9b0	fmov	d1, #-1.00000000
00000000003af9b4	fadd	d8, d0, d1
00000000003af9b8	b	0x3af9c8
00000000003af9bc	ldp	x8, x9, [x20, #0xf0]
00000000003af9c0	cbnz	x9, 0x3af990
00000000003af9c4	movi	d8, #0000000000000000
00000000003af9c8	cmp	w21, #0x2
00000000003af9cc	fmov	d0, #1.00000000
00000000003af9d0	fmov	d1, #2.00000000
00000000003af9d4	fcsel	d9, d1, d0, eq
00000000003af9d8	ldr	x8, [x20]
00000000003af9dc	ldr	x9, [x8, #0x1f8]
00000000003af9e0	add	x8, sp, #0x8
00000000003af9e4	mov	x0, x20
00000000003af9e8	blr	x9
00000000003af9ec	ldr	d0, [sp, #0x10]
00000000003af9f0	ldr	d1, [sp, #0x28]
00000000003af9f4	fmul	d1, d8, d1
00000000003af9f8	fdiv	d1, d1, d9
00000000003af9fc	fadd	d0, d0, d1
00000000003afa00	str	d0, [x19, #0x40]
00000000003afa04	mov	w8, #0x1
00000000003afa08	strb	w8, [x19, #0x48]
00000000003afa0c	b	0x3af930
```

### `Ter::~Ter()`

- **符号原名**：`__ZN3TerD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：47 行

```asm
00000000003af7bc	stp	x20, x19, [sp, #-0x20]!
00000000003af7c0	stp	x29, x30, [sp, #0x10]
00000000003af7c4	add	x29, sp, #0x10
00000000003af7c8	mov	x19, x0
00000000003af7cc	adrp	x8, 756 ; 0x6a3000
00000000003af7d0	add	x8, x8, #0x678
00000000003af7d4	str	x8, [x0]
00000000003af7d8	ldrb	w8, [x0, #0x18]
00000000003af7dc	cbz	w8, 0x3af7ec
00000000003af7e0	ldr	x0, [x19, #0x8]
00000000003af7e4	add	x1, x19, #0x20
00000000003af7e8	bl	__ZNK6CDText14SetRawPositionERKN2cs15PointTemplate3DIdEE
00000000003af7ec	ldr	x0, [x19, #0x8]
00000000003af7f0	ldrb	w1, [x19, #0x68]
00000000003af7f4	ldr	x8, [x0]
00000000003af7f8	ldr	x8, [x8, #0x10]
00000000003af7fc	blr	x8
00000000003af800	ldr	x8, [x19, #0x8]
00000000003af804	ldr	x8, [x8, #0x70]
00000000003af808	ldr	x0, [x8, #0x8]
00000000003af80c	bl	__ZN32MouseSelectionTrackingStatistics27SUpdateSelectionForDocumentEPK11DocumentMac
00000000003af810	ldr	x0, [x19, #0x8]
00000000003af814	mov	w8, #0x1
00000000003af818	strb	w8, [x0, #0x1a8]
00000000003af81c	ldr	x8, [x0]
00000000003af820	ldr	x8, [x8, #0xb0]
00000000003af824	blr	x8
00000000003af828	mov	x20, x19
00000000003af82c	ldr	x8, [x20, #0x10]!
00000000003af830	cbz	x8, 0x3af854
00000000003af834	ldr	x0, [x19, #0x8]
00000000003af838	mov	x1, x20
00000000003af83c	bl	__ZN6CDText10SwapParserEPP11LabelParser
00000000003af840	ldr	x0, [x19, #0x8]
00000000003af844	bl	__ZN6CDText11ClearParserEv
00000000003af848	ldr	x0, [x19, #0x8]
00000000003af84c	mov	x1, x20
00000000003af850	bl	__ZN6CDText10SwapParserEPP11LabelParser
00000000003af854	ldrsb	w8, [x19, #0x67]
00000000003af858	tbz	w8, #0x1f, 0x3af864
00000000003af85c	ldr	x0, [x19, #0x50]
00000000003af860	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003af864	mov	x0, x19
00000000003af868	ldp	x29, x30, [sp, #0x10]
00000000003af86c	ldp	x20, x19, [sp], #0x20
00000000003af870	ret
00000000003af874	bl	___clang_call_terminate
```

### `Ter::SCreate(CDText*)`

- **符号原名**：`__ZN3Ter7SCreateEP6CDText`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
000000000034b364	stp	x22, x21, [sp, #-0x30]!
000000000034b368	stp	x20, x19, [sp, #0x10]
000000000034b36c	stp	x29, x30, [sp, #0x20]
000000000034b370	add	x29, sp, #0x20
000000000034b374	mov	x21, x0
000000000034b378	mov	x19, x8
000000000034b37c	mov	w0, #0x98
000000000034b380	bl	0x5759bc ; symbol stub for: __Znwm
000000000034b384	mov	x20, x0
000000000034b388	mov	x1, x21
000000000034b38c	bl	__ZN6TerMacC2EP6CDText
000000000034b390	str	x20, [x19]
000000000034b394	ldp	x29, x30, [sp, #0x20]
000000000034b398	ldp	x20, x19, [sp, #0x10]
000000000034b39c	ldp	x22, x21, [sp], #0x30
000000000034b3a0	ret
000000000034b3a4	mov	x19, x0
000000000034b3a8	mov	x0, x20
000000000034b3ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034b3b0	mov	x0, x19
000000000034b3b4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `Ter::WillUpdateTextObject()`

- **符号原名**：`__ZN3Ter20WillUpdateTextObjectEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
00000000003af8a8	stp	x20, x19, [sp, #-0x20]!
00000000003af8ac	stp	x29, x30, [sp, #0x10]
00000000003af8b0	add	x29, sp, #0x10
00000000003af8b4	ldrb	w8, [x0, #0x18]
00000000003af8b8	cbz	w8, 0x3af8e4
00000000003af8bc	mov	x19, x0
00000000003af8c0	ldr	x0, [x0, #0x8]
00000000003af8c4	add	x1, x19, #0x20
00000000003af8c8	bl	__ZNK6CDText14SetRawPositionERKN2cs15PointTemplate3DIdEE
00000000003af8cc	ldr	x0, [x19, #0x8]
00000000003af8d0	ldr	x8, [x0]
00000000003af8d4	ldr	x1, [x8, #0xb0]
00000000003af8d8	ldp	x29, x30, [sp, #0x10]
00000000003af8dc	ldp	x20, x19, [sp], #0x20
00000000003af8e0	br	x1
00000000003af8e4	ldp	x29, x30, [sp, #0x10]
00000000003af8e8	ldp	x20, x19, [sp], #0x20
00000000003af8ec	ret
```


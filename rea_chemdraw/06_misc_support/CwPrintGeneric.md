# 类反汇编规范：`CwPrintGeneric`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：21

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CwPrintGeneric::CwPrintGeneric()` | 16 | Medium |
| `CwPrintGeneric::CwPrintGeneric()` | 16 | Medium |
| `CwPrintGeneric::CwPrintGeneric(cs::RectTemplate<double> const&, double, double)` | 16 | Medium |
| `CwPrintGeneric::CwPrintGeneric(cs::RectTemplate<double> const&, double, double)` | 16 | Medium |
| `CwPrintGeneric::CwPrintGeneric(CwPrintInterface::TPrint const&)` | 24 | Medium |
| `CwPrintGeneric::SetupFromClassicMacPrintRecord(CwPrintInterface::TPrint const&)` | 70 | Complex |
| `CwPrintGeneric::CwPrintGeneric(CwPrintInterface::TPrint const&)` | 24 | Medium |
| `CwPrintGeneric::CwPrintGeneric(char const*)` | 48 | Complex |
| `CwPrintGeneric::CwPrintGeneric(char const*)` | 1 | Trivial/Inline |
| `CwPrintGeneric::GetPaperRectWithResolution(double, double) const` | 59 | Complex |
| `CwPrintGeneric::SetDefaults()` | 12 | Medium |
| `CwPrintGeneric::MyPrOpen() const` | 2 | Trivial/Inline |
| `CwPrintGeneric::MyPrClose() const` | 1 | Trivial/Inline |
| `CwPrintGeneric::~CwPrintGeneric()` | 1 | Trivial/Inline |
| `CwPrintGeneric::~CwPrintGeneric()` | 5 | Medium |
| `CwPrintGeneric::GetPageRect() const` | 4 | Trivial/Inline |
| `CwPrintGeneric::GetPaperRect() const` | 4 | Trivial/Inline |
| `CwPrintGeneric::GetVRes() const` | 2 | Trivial/Inline |
| `CwPrintGeneric::GetHRes() const` | 2 | Trivial/Inline |
| `CwPrintGeneric::GetScaleFactor() const` | 2 | Trivial/Inline |
| `CwPrintGeneric::Validate()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CwPrintGeneric::SetupFromClassicMacPrintRecord(CwPrintInterface::TPrint const&)`

- **符号原名**：`__ZN14CwPrintGeneric30SetupFromClassicMacPrintRecordERKN16CwPrintInterface6TPrintE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：70 行

```asm
000000000013748c	ldrsh	w8, [x1]
0000000000137490	cmn	w8, #0x1
0000000000137494	b.eq	0x1375a0
0000000000137498	ldrsh	w8, [x1, #0x8]
000000000013749c	scvtf	d5, w8
00000000001374a0	ldrsh	w8, [x1, #0xc]
00000000001374a4	scvtf	d4, w8
00000000001374a8	ldrsh	w8, [x1, #0xa]
00000000001374ac	scvtf	d16, w8
00000000001374b0	stp	d5, d16, [x0, #0x8]
00000000001374b4	ldrsh	w8, [x1, #0xe]
00000000001374b8	scvtf	d6, w8
00000000001374bc	stp	d4, d6, [x0, #0x18]
00000000001374c0	ldrsh	w8, [x1, #0x10]
00000000001374c4	scvtf	d0, w8
00000000001374c8	ldrsh	w8, [x1, #0x14]
00000000001374cc	scvtf	d1, w8
00000000001374d0	ldrsh	w8, [x1, #0x12]
00000000001374d4	scvtf	d2, w8
00000000001374d8	ldrsh	w8, [x1, #0x16]
00000000001374dc	scvtf	d3, w8
00000000001374e0	stp	d0, d2, [x0, #0x28]
00000000001374e4	stp	d1, d3, [x0, #0x38]
00000000001374e8	fsub	d17, d6, d16
00000000001374ec	fsub	d7, d4, d5
00000000001374f0	ldrb	w8, [x1, #0x18]
00000000001374f4	tbnz	w8, #0x1, 0x137528
00000000001374f8	fcmp	d17, d7
00000000001374fc	cset	w8, pl
0000000000137500	ldrsh	w9, [x1, #0x1c]
0000000000137504	ldrsh	w10, [x1, #0x1a]
0000000000137508	cmp	w9, w10
000000000013750c	cset	w9, lt
0000000000137510	cmp	w8, w9
0000000000137514	b.eq	0x137528
0000000000137518	stp	d16, d5, [x0, #0x8]
000000000013751c	fmov	d5, d17
0000000000137520	stp	d6, d4, [x0, #0x18]
0000000000137524	b	0x137530
0000000000137528	fmov	d5, d7
000000000013752c	fmov	d7, d17
0000000000137530	fsub	d4, d3, d2
0000000000137534	fsub	d6, d1, d0
0000000000137538	fcmp	d4, d6
000000000013753c	cset	w8, pl
0000000000137540	fcmp	d7, d5
0000000000137544	cset	w9, mi
0000000000137548	eor	w8, w8, w9
000000000013754c	tbnz	w8, #0x0, 0x137558
0000000000137550	stp	d2, d0, [x0, #0x28]
0000000000137554	stp	d3, d1, [x0, #0x38]
0000000000137558	ldrsh	w8, [x1, #0x4]
000000000013755c	scvtf	d0, w8
0000000000137560	ldrsh	w8, [x1, #0x6]
0000000000137564	scvtf	d1, w8
0000000000137568	stp	d0, d1, [x0, #0x48]
000000000013756c	ldrh	w8, [x1, #0x30]
0000000000137570	ldrh	w9, [x1, #0x32]
0000000000137574	cmp	w8, #0x0
0000000000137578	csel	w8, w9, w8, eq
000000000013757c	sxth	w9, w8
0000000000137580	scvtf	d0, w9
0000000000137584	sub	w8, w8, #0x191
0000000000137588	mov	w9, #0xfe87
000000000013758c	cmp	w9, w8, uxth
0000000000137590	mov	x8, #0x4059000000000000
0000000000137594	fmov	d1, x8
0000000000137598	fcsel	d0, d1, d0, hi
000000000013759c	str	d0, [x0, #0x58]
00000000001375a0	ret
```

### `CwPrintGeneric::GetPaperRectWithResolution(double, double) const`

- **符号原名**：`__ZNK14CwPrintGeneric26GetPaperRectWithResolutionEdd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
00000000001376c8	stp	d11, d10, [sp, #-0x40]!
00000000001376cc	stp	d9, d8, [sp, #0x10]
00000000001376d0	stp	x20, x19, [sp, #0x20]
00000000001376d4	stp	x29, x30, [sp, #0x30]
00000000001376d8	add	x29, sp, #0x30
00000000001376dc	fmov	d8, d1
00000000001376e0	fmov	d9, d0
00000000001376e4	mov	x20, x0
00000000001376e8	mov	x19, x8
00000000001376ec	ldr	x8, [x0]
00000000001376f0	ldr	x9, [x8, #0x18]
00000000001376f4	mov	x8, x19
00000000001376f8	blr	x9
00000000001376fc	ldr	d10, [x19, #0x8]
0000000000137700	ldr	x8, [x20]
0000000000137704	ldr	x8, [x8, #0x28]
0000000000137708	mov	x0, x20
000000000013770c	blr	x8
0000000000137710	fdiv	d0, d9, d0
0000000000137714	fmul	d0, d10, d0
0000000000137718	str	d0, [x19, #0x8]
000000000013771c	ldr	d10, [x19, #0x18]
0000000000137720	ldr	x8, [x20]
0000000000137724	ldr	x8, [x8, #0x28]
0000000000137728	mov	x0, x20
000000000013772c	blr	x8
0000000000137730	fdiv	d0, d9, d0
0000000000137734	fmul	d0, d10, d0
0000000000137738	str	d0, [x19, #0x18]
000000000013773c	ldr	d9, [x19]
0000000000137740	ldr	x8, [x20]
0000000000137744	ldr	x8, [x8, #0x20]
0000000000137748	mov	x0, x20
000000000013774c	blr	x8
0000000000137750	fdiv	d0, d8, d0
0000000000137754	fmul	d0, d9, d0
0000000000137758	str	d0, [x19]
000000000013775c	ldr	d9, [x19, #0x10]
0000000000137760	ldr	x8, [x20]
0000000000137764	ldr	x8, [x8, #0x20]
0000000000137768	mov	x0, x20
000000000013776c	blr	x8
0000000000137770	fdiv	d0, d8, d0
0000000000137774	fmul	d0, d9, d0
0000000000137778	str	d0, [x19, #0x10]
000000000013777c	ldr	x8, [x20]
0000000000137780	ldr	x8, [x8, #0x40]
0000000000137784	mov	x0, x20
0000000000137788	blr	x8
000000000013778c	cbz	w0, 0x1377a0
0000000000137790	ldp	q0, q1, [x19]
0000000000137794	ext.16b	v0, v0, v0, #0x8
0000000000137798	ext.16b	v1, v1, v1, #0x8
000000000013779c	stp	q0, q1, [x19]
00000000001377a0	ldp	x29, x30, [sp, #0x30]
00000000001377a4	ldp	x20, x19, [sp, #0x20]
00000000001377a8	ldp	d9, d8, [sp, #0x10]
00000000001377ac	ldp	d11, d10, [sp], #0x40
00000000001377b0	ret
```

### `CwPrintGeneric::CwPrintGeneric(char const*)`

- **符号原名**：`__ZN14CwPrintGenericC2EPKc`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：48 行

```asm
0000000000137604	sub	sp, sp, #0xa0
0000000000137608	stp	x20, x19, [sp, #0x80]
000000000013760c	stp	x29, x30, [sp, #0x90]
0000000000137610	add	x29, sp, #0x90
0000000000137614	mov	x19, x0
0000000000137618	adrp	x8, 1347 ; 0x67a000
000000000013761c	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000137620	ldr	x8, [x8]
0000000000137624	stur	x8, [x29, #-0x18]
0000000000137628	adrp	x8, 1357 ; 0x684000
000000000013762c	add	x8, x8, #0xfb8
0000000000137630	add	x8, x8, #0x10
0000000000137634	stp	xzr, xzr, [x0, #0x8]
0000000000137638	str	x8, [x0]
000000000013763c	adrp	x8, 1108 ; 0x58b000
0000000000137640	ldr	q0, [x8, #0xde0]
0000000000137644	stur	q0, [x0, #0x18]
0000000000137648	stp	xzr, xzr, [x0, #0x28]
000000000013764c	stur	q0, [x0, #0x38]
0000000000137650	mov	x8, #0x4052000000000000
0000000000137654	dup.2d	v0, x8
0000000000137658	stur	q0, [x0, #0x48]
000000000013765c	mov	x8, #0x4059000000000000
0000000000137660	str	x8, [x0, #0x58]
0000000000137664	cbz	x1, 0x137680
0000000000137668	mov	x8, sp
000000000013766c	mov	x0, x1
0000000000137670	bl	__ZN16CwPrintInterface35ReadClassicMacPrintRecordFromBufferEPKc
0000000000137674	mov	x1, sp
0000000000137678	mov	x0, x19
000000000013767c	bl	__ZN14CwPrintGeneric30SetupFromClassicMacPrintRecordERKN16CwPrintInterface6TPrintE
0000000000137680	ldur	x8, [x29, #-0x18]
0000000000137684	adrp	x9, 1347 ; 0x67a000
0000000000137688	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000013768c	ldr	x9, [x9]
0000000000137690	cmp	x9, x8
0000000000137694	b.ne	0x1376ac
0000000000137698	mov	x0, x19
000000000013769c	ldp	x29, x30, [sp, #0x90]
00000000001376a0	ldp	x20, x19, [sp, #0x80]
00000000001376a4	add	sp, sp, #0xa0
00000000001376a8	ret
00000000001376ac	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000001376b0	mov	x20, x0
00000000001376b4	mov	x0, x19
00000000001376b8	bl	__ZN16CwPrintInterfaceD2Ev
00000000001376bc	mov	x0, x20
00000000001376c0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwPrintGeneric::CwPrintGeneric(CwPrintInterface::TPrint const&)`

- **符号原名**：`__ZN14CwPrintGenericC2ERKN16CwPrintInterface6TPrintE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
000000000013742c	stp	x20, x19, [sp, #-0x20]!
0000000000137430	stp	x29, x30, [sp, #0x10]
0000000000137434	add	x29, sp, #0x10
0000000000137438	mov	x19, x0
000000000013743c	adrp	x8, 1357 ; 0x684000
0000000000137440	add	x8, x8, #0xfb8
0000000000137444	add	x8, x8, #0x10
0000000000137448	stp	xzr, xzr, [x0, #0x8]
000000000013744c	str	x8, [x0]
0000000000137450	adrp	x8, 1108 ; 0x58b000
0000000000137454	ldr	q0, [x8, #0xde0]
0000000000137458	stur	q0, [x0, #0x18]
000000000013745c	stp	xzr, xzr, [x0, #0x28]
0000000000137460	stur	q0, [x0, #0x38]
0000000000137464	mov	x8, #0x4052000000000000
0000000000137468	dup.2d	v0, x8
000000000013746c	stur	q0, [x0, #0x48]
0000000000137470	mov	x8, #0x4059000000000000
0000000000137474	str	x8, [x0, #0x58]
0000000000137478	bl	__ZN14CwPrintGeneric30SetupFromClassicMacPrintRecordERKN16CwPrintInterface6TPrintE
000000000013747c	mov	x0, x19
0000000000137480	ldp	x29, x30, [sp, #0x10]
0000000000137484	ldp	x20, x19, [sp], #0x20
0000000000137488	ret
```

### `CwPrintGeneric::CwPrintGeneric(CwPrintInterface::TPrint const&)`

- **符号原名**：`__ZN14CwPrintGenericC1ERKN16CwPrintInterface6TPrintE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
00000000001375a4	stp	x20, x19, [sp, #-0x20]!
00000000001375a8	stp	x29, x30, [sp, #0x10]
00000000001375ac	add	x29, sp, #0x10
00000000001375b0	mov	x19, x0
00000000001375b4	adrp	x8, 1357 ; 0x684000
00000000001375b8	add	x8, x8, #0xfb8
00000000001375bc	add	x8, x8, #0x10
00000000001375c0	stp	xzr, xzr, [x0, #0x8]
00000000001375c4	str	x8, [x0]
00000000001375c8	adrp	x8, 1108 ; 0x58b000
00000000001375cc	ldr	q0, [x8, #0xde0]
00000000001375d0	stur	q0, [x0, #0x18]
00000000001375d4	stp	xzr, xzr, [x0, #0x28]
00000000001375d8	stur	q0, [x0, #0x38]
00000000001375dc	mov	x8, #0x4052000000000000
00000000001375e0	dup.2d	v0, x8
00000000001375e4	stur	q0, [x0, #0x48]
00000000001375e8	mov	x8, #0x4059000000000000
00000000001375ec	str	x8, [x0, #0x58]
00000000001375f0	bl	__ZN14CwPrintGeneric30SetupFromClassicMacPrintRecordERKN16CwPrintInterface6TPrintE
00000000001375f4	mov	x0, x19
00000000001375f8	ldp	x29, x30, [sp, #0x10]
00000000001375fc	ldp	x20, x19, [sp], #0x20
0000000000137600	ret
```

### `CwPrintGeneric::CwPrintGeneric()`

- **符号原名**：`__ZN14CwPrintGenericC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
000000000013732c	adrp	x8, 1357 ; 0x684000
0000000000137330	add	x8, x8, #0xfb8
0000000000137334	add	x8, x8, #0x10
0000000000137338	stp	xzr, xzr, [x0, #0x8]
000000000013733c	str	x8, [x0]
0000000000137340	adrp	x8, 1108 ; 0x58b000
0000000000137344	ldr	q0, [x8, #0xde0]
0000000000137348	stur	q0, [x0, #0x18]
000000000013734c	stp	xzr, xzr, [x0, #0x28]
0000000000137350	stur	q0, [x0, #0x38]
0000000000137354	mov	x8, #0x4052000000000000
0000000000137358	dup.2d	v0, x8
000000000013735c	stur	q0, [x0, #0x48]
0000000000137360	mov	x8, #0x4059000000000000
0000000000137364	str	x8, [x0, #0x58]
0000000000137368	ret
```

### `CwPrintGeneric::CwPrintGeneric()`

- **符号原名**：`__ZN14CwPrintGenericC1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
000000000013736c	adrp	x8, 1357 ; 0x684000
0000000000137370	add	x8, x8, #0xfb8
0000000000137374	add	x8, x8, #0x10
0000000000137378	stp	xzr, xzr, [x0, #0x8]
000000000013737c	str	x8, [x0]
0000000000137380	adrp	x8, 1108 ; 0x58b000
0000000000137384	ldr	q0, [x8, #0xde0]
0000000000137388	stur	q0, [x0, #0x18]
000000000013738c	stp	xzr, xzr, [x0, #0x28]
0000000000137390	stur	q0, [x0, #0x38]
0000000000137394	mov	x8, #0x4052000000000000
0000000000137398	dup.2d	v0, x8
000000000013739c	stur	q0, [x0, #0x48]
00000000001373a0	mov	x8, #0x4059000000000000
00000000001373a4	str	x8, [x0, #0x58]
00000000001373a8	ret
```

### `CwPrintGeneric::CwPrintGeneric(cs::RectTemplate<double> const&, double, double)`

- **符号原名**：`__ZN14CwPrintGenericC2ERKN2cs12RectTemplateIdEEdd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000001373ac	adrp	x8, 1357 ; 0x684000
00000000001373b0	add	x8, x8, #0xfb8
00000000001373b4	add	x8, x8, #0x10
00000000001373b8	str	x8, [x0]
00000000001373bc	ldr	q2, [x1]
00000000001373c0	stur	q2, [x0, #0x8]
00000000001373c4	ldr	q2, [x1, #0x10]
00000000001373c8	stur	q2, [x0, #0x18]
00000000001373cc	ldr	q2, [x1]
00000000001373d0	stur	q2, [x0, #0x28]
00000000001373d4	ldr	q2, [x1, #0x10]
00000000001373d8	stur	q2, [x0, #0x38]
00000000001373dc	stp	d0, d1, [x0, #0x48]
00000000001373e0	mov	x8, #0x4059000000000000
00000000001373e4	str	x8, [x0, #0x58]
00000000001373e8	ret
```

### `CwPrintGeneric::CwPrintGeneric(cs::RectTemplate<double> const&, double, double)`

- **符号原名**：`__ZN14CwPrintGenericC1ERKN2cs12RectTemplateIdEEdd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000001373ec	adrp	x8, 1357 ; 0x684000
00000000001373f0	add	x8, x8, #0xfb8
00000000001373f4	add	x8, x8, #0x10
00000000001373f8	str	x8, [x0]
00000000001373fc	ldr	q2, [x1]
0000000000137400	stur	q2, [x0, #0x8]
0000000000137404	ldr	q2, [x1, #0x10]
0000000000137408	stur	q2, [x0, #0x18]
000000000013740c	ldr	q2, [x1]
0000000000137410	stur	q2, [x0, #0x28]
0000000000137414	ldr	q2, [x1, #0x10]
0000000000137418	stur	q2, [x0, #0x38]
000000000013741c	stp	d0, d1, [x0, #0x48]
0000000000137420	mov	x8, #0x4059000000000000
0000000000137424	str	x8, [x0, #0x58]
0000000000137428	ret
```

### `CwPrintGeneric::SetDefaults()`

- **符号原名**：`__ZN14CwPrintGeneric11SetDefaultsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
00000000001377b4	stp	xzr, xzr, [x0, #0x8]
00000000001377b8	adrp	x8, 1108 ; 0x58b000
00000000001377bc	ldr	q0, [x8, #0xde0]
00000000001377c0	stur	q0, [x0, #0x18]
00000000001377c4	stp	xzr, xzr, [x0, #0x28]
00000000001377c8	stur	q0, [x0, #0x38]
00000000001377cc	mov	x8, #0x4052000000000000
00000000001377d0	dup.2d	v0, x8
00000000001377d4	stur	q0, [x0, #0x48]
00000000001377d8	mov	x8, #0x4059000000000000
00000000001377dc	str	x8, [x0, #0x58]
00000000001377e0	ret
```

### `CwPrintGeneric::~CwPrintGeneric()`

- **符号原名**：`__ZN14CwPrintGenericD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000001377f4	stp	x29, x30, [sp, #-0x10]!
00000000001377f8	mov	x29, sp
00000000001377fc	bl	__ZN16CwPrintInterfaceD2Ev
0000000000137800	ldp	x29, x30, [sp], #0x10
0000000000137804	b	0x5759a4 ; symbol stub for: __ZdlPv
```


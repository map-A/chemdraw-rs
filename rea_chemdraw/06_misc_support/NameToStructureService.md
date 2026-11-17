# 类反汇编规范：`NameToStructureService`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `NameToStructureService::NameToStructureService()` | 5 | Medium |
| `NameToStructureService::~NameToStructureService()` | 1 | Trivial/Inline |
| `NameToStructureService::~NameToStructureService()` | 1 | Trivial/Inline |
| `NameToStructureService::~NameToStructureService()` | 1 | Trivial/Inline |
| `NameToStructureService::IsAvailable() const` | 20 | Medium |
| `NameToStructureService::Initialise() const` | 2 | Trivial/Inline |
| `NameToStructureService::CenterLassoedStructureOnPage(Page&)` | 53 | Complex |
| `NameToStructureService::UpdateNameForStructure(CdSelection const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 62 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `NameToStructureService::UpdateNameForStructure(CdSelection const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN22NameToStructureService22UpdateNameForStructureERK11CdSelectionRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：62 行

```asm
0000000000147664	sub	sp, sp, #0x90
0000000000147668	stp	x22, x21, [sp, #0x60]
000000000014766c	stp	x20, x19, [sp, #0x70]
0000000000147670	stp	x29, x30, [sp, #0x80]
0000000000147674	add	x29, sp, #0x80
0000000000147678	mov	x20, x1
000000000014767c	mov	x19, x0
0000000000147680	ldr	x21, [x0, #0x10]
0000000000147684	str	wzr, [sp, #0x38]
0000000000147688	str	xzr, [sp, #0x40]
000000000014768c	strb	wzr, [sp, #0x48]
0000000000147690	add	x8, sp, #0x38
0000000000147694	add	x0, x8, #0x14
0000000000147698	mov	w1, #0x3
000000000014769c	bl	__ZN7CDColorC1E11ColorMethod
00000000001476a0	strh	wzr, [sp, #0x38]
00000000001476a4	mov	x0, x21
00000000001476a8	mov	w1, #0x81b
00000000001476ac	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
00000000001476b0	bl	__ZNK9CDVariant5AsIntEv
00000000001476b4	strh	w0, [sp, #0x3a]
00000000001476b8	mov	x0, x21
00000000001476bc	mov	w1, #0x81f
00000000001476c0	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
00000000001476c4	bl	__ZNK9CDVariant5AsIntEv
00000000001476c8	strb	w0, [sp, #0x48]
00000000001476cc	mov	x0, x21
00000000001476d0	mov	w1, #0x81d
00000000001476d4	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
00000000001476d8	bl	__ZNK9CDVariant8AsDoubleEv
00000000001476dc	str	d0, [sp, #0x40]
00000000001476e0	ldr	x0, [x21, #0x8]
00000000001476e4	mov	x8, sp
00000000001476e8	bl	__ZNK12DocumentBase18GetForegroundColorEv
00000000001476ec	ldr	q0, [sp]
00000000001476f0	stur	q0, [sp, #0x4c]
00000000001476f4	ldrb	w8, [sp, #0x48]
00000000001476f8	and	w8, w8, #0xffffff9f
00000000001476fc	strb	w8, [sp, #0x48]
0000000000147700	mov	x0, sp
0000000000147704	add	x2, sp, #0x38
0000000000147708	mov	x1, x20
000000000014770c	bl	__ZN12StyledStringIcEC2ERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERK19CaptionStyleElement
0000000000147710	mov	x2, sp
0000000000147714	mov	w0, #0x1
0000000000147718	mov	x1, x19
000000000014771c	bl	__ZN18CDChemicalProperty27AddTextDisplayPropertyBelowE23CDXChemicalPropertyTypeRK11CdSelectionP12StyledStringIcE
0000000000147720	mov	x19, x0
0000000000147724	bl	__ZN18CDChemicalProperty10DeactivateEv
0000000000147728	mov	x0, sp
000000000014772c	bl	__ZN12StyledStringIcED2Ev
0000000000147730	mov	x0, x19
0000000000147734	ldp	x29, x30, [sp, #0x80]
0000000000147738	ldp	x20, x19, [sp, #0x70]
000000000014773c	ldp	x22, x21, [sp, #0x60]
0000000000147740	add	sp, sp, #0x90
0000000000147744	ret
0000000000147748	mov	x19, x0
000000000014774c	mov	x0, sp
0000000000147750	bl	__ZN12StyledStringIcED2Ev
0000000000147754	mov	x0, x19
0000000000147758	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `NameToStructureService::CenterLassoedStructureOnPage(Page&)`

- **符号原名**：`__ZN22NameToStructureService28CenterLassoedStructureOnPageER4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：53 行

```asm
0000000000147590	sub	sp, sp, #0xa0
0000000000147594	stp	d11, d10, [sp, #0x60]
0000000000147598	stp	d9, d8, [sp, #0x70]
000000000014759c	stp	x20, x19, [sp, #0x80]
00000000001475a0	stp	x29, x30, [sp, #0x90]
00000000001475a4	add	x29, sp, #0x90
00000000001475a8	mov	x19, x0
00000000001475ac	ldr	x0, [x0, #0x8]
00000000001475b0	bl	__ZNK12DocumentBase11LassoedOnlyEv
00000000001475b4	add	x8, sp, #0x40
00000000001475b8	bl	__ZNK13CdLassoedOnly12GetLassoRectEv
00000000001475bc	ldp	d1, d0, [sp, #0x40]
00000000001475c0	ldp	d3, d2, [sp, #0x50]
00000000001475c4	fadd	d0, d0, d2
00000000001475c8	fmov	d8, #0.50000000
00000000001475cc	fmul	d9, d0, d8
00000000001475d0	fadd	d0, d1, d3
00000000001475d4	fmul	d10, d0, d8
00000000001475d8	ldr	x20, [x19, #0x2b0]
00000000001475dc	ldr	x0, [x19, #0x8]
00000000001475e0	ldr	x8, [x0]
00000000001475e4	ldr	x9, [x8, #0x70]
00000000001475e8	add	x8, sp, #0x30
00000000001475ec	blr	x9
00000000001475f0	mov	x8, sp
00000000001475f4	add	x1, sp, #0x30
00000000001475f8	mov	x0, x20
00000000001475fc	bl	__ZNK8DocScale15CurToInternRectERKN2cs12RectTemplateIiEE
0000000000147600	ldp	d1, d0, [sp]
0000000000147604	ldp	d3, d2, [sp, #0x10]
0000000000147608	fadd	d0, d0, d2
000000000014760c	fmul	d0, d0, d8
0000000000147610	fadd	d1, d1, d3
0000000000147614	fmul	d1, d1, d8
0000000000147618	mov	x8, #0x3ff0000000000000
000000000014761c	stp	x8, xzr, [sp]
0000000000147620	stp	xzr, x8, [sp, #0x10]
0000000000147624	fsub	d0, d0, d9
0000000000147628	fsub	d1, d1, d10
000000000014762c	movi	d2, #0000000000000000
0000000000147630	fadd	d0, d0, d2
0000000000147634	fadd	d1, d1, d2
0000000000147638	stp	d0, d1, [sp, #0x20]
000000000014763c	add	x0, x19, #0x2b8
0000000000147640	mov	x1, sp
0000000000147644	mov	w2, #0x1
0000000000147648	bl	__Z13MoveStructureRK11CdSelectionRKN2cs16MatrixTemplate2DIdEEb
000000000014764c	ldp	x29, x30, [sp, #0x90]
0000000000147650	ldp	x20, x19, [sp, #0x80]
0000000000147654	ldp	d9, d8, [sp, #0x70]
0000000000147658	ldp	d11, d10, [sp, #0x60]
000000000014765c	add	sp, sp, #0xa0
0000000000147660	ret
```

### `NameToStructureService::IsAvailable() const`

- **符号原名**：`__ZNK22NameToStructureService11IsAvailableEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
0000000000147538	stp	x20, x19, [sp, #-0x20]!
000000000014753c	stp	x29, x30, [sp, #0x10]
0000000000147540	add	x29, sp, #0x10
0000000000147544	mov	x19, x0
0000000000147548	ldrb	w8, [x0, #0x9]
000000000014754c	cbnz	w8, 0x147578
0000000000147550	mov	w0, #0xd
0000000000147554	bl	__Z18IsFeatureAvailable7Feature
0000000000147558	cbz	w0, 0x147570
000000000014755c	ldr	x8, [x19]
0000000000147560	ldr	x8, [x8, #0x30]
0000000000147564	mov	x0, x19
0000000000147568	blr	x8
000000000014756c	strb	w0, [x19, #0x8]
0000000000147570	mov	w8, #0x1
0000000000147574	strb	w8, [x19, #0x9]
0000000000147578	ldrb	w0, [x19, #0x8]
000000000014757c	ldp	x29, x30, [sp, #0x10]
0000000000147580	ldp	x20, x19, [sp], #0x20
0000000000147584	ret
```

### `NameToStructureService::NameToStructureService()`

- **符号原名**：`__ZN22NameToStructureServiceC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000147518	adrp	x8, 1343 ; 0x686000
000000000014751c	add	x8, x8, #0x130
0000000000147520	str	x8, [x0]
0000000000147524	strh	wzr, [x0, #0x8]
0000000000147528	ret
```


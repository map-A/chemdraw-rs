# 类反汇编规范：`CdPictureScrapData`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：13

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CdPictureScrapData::SCreate(CwPictMac*)` | 18 | Medium |
| `CdPictureScrapData::PasteImageIfOLEAvailable(Page*, bool)` | 2 | Trivial/Inline |
| `CdPictureScrapData::GetPict() const` | 2 | Trivial/Inline |
| `CdPictureScrapData::~CdPictureScrapData()` | 16 | Medium |
| `CdPictureScrapData::~CdPictureScrapData()` | 16 | Medium |
| `CdPictureScrapData::~CdPictureScrapData()` | 17 | Medium |
| `CdPictureScrapData::HasData() const` | 4 | Trivial/Inline |
| `CdPictureScrapData::CopyFromDocument(CdSelection const&)` | 34 | Complex |
| `CdPictureScrapData::GetFromClipboard()` | 20 | Medium |
| `CdPictureScrapData::PutOnClipboard(bool) const` | 17 | Medium |
| `CdPictureScrapData::PasteInDocument(Page*, PastePreference) const` | 40 | Complex |
| `CdPictureScrapData::GetClipboardDataType() const` | 3 | Trivial/Inline |
| `CdPictureScrapData::PasteImage(Page*, PastePreference, bool, double)` | 96 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CdPictureScrapData::PasteImage(Page*, PastePreference, bool, double)`

- **符号原名**：`__ZN18CdPictureScrapData10PasteImageEP4Page15PastePreferencebd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：96 行

```asm
0000000000483870	stp	d9, d8, [sp, #-0x50]!
0000000000483874	stp	x28, x27, [sp, #0x10]
0000000000483878	stp	x22, x21, [sp, #0x20]
000000000048387c	stp	x20, x19, [sp, #0x30]
0000000000483880	stp	x29, x30, [sp, #0x40]
0000000000483884	add	x29, sp, #0x40
0000000000483888	sub	sp, sp, #0x250
000000000048388c	fmov	d8, d0
0000000000483890	mov	x22, x3
0000000000483894	mov	x21, x2
0000000000483898	mov	x19, x1
000000000048389c	mov	x20, x0
00000000004838a0	ldr	x8, [x0]
00000000004838a4	ldr	x8, [x8, #0x18]
00000000004838a8	blr	x8
00000000004838ac	cbz	w0, 0x4839a8
00000000004838b0	ldr	x8, [x20]
00000000004838b4	ldr	x8, [x8, #0x68]
00000000004838b8	mov	x0, x20
00000000004838bc	mov	x1, x19
00000000004838c0	mov	x2, x22
00000000004838c4	blr	x8
00000000004838c8	tbnz	w0, #0x0, 0x4839a4
00000000004838cc	adrp	x8, 269 ; 0x590000
00000000004838d0	add	x8, x8, #0xd94
00000000004838d4	ldr	w1, [x8]
00000000004838d8	mov	x0, x19
00000000004838dc	bl	__ZN4Page14MakeCDPictDescEi
00000000004838e0	cbz	x0, 0x4839c4
00000000004838e4	mov	x19, x0
00000000004838e8	ldr	x1, [x20, #0x10]
00000000004838ec	str	x1, [x0, #0x118]
00000000004838f0	bl	__Z22SetPictureInternalRectP10CDPictDescP9CwPictMac
00000000004838f4	tbnz	w0, #0x0, 0x483960
00000000004838f8	ldr	x0, [x20, #0x10]
00000000004838fc	sub	x8, x29, #0x50
0000000000483900	bl	__ZNK9CwPictMac8GetFrameEv
0000000000483904	ldp	d0, d2, [x29, #-0x50]
0000000000483908	sshll.2d	v0, v0, #0x0
000000000048390c	scvtf.2d	v1, v0
0000000000483910	sshll.2d	v0, v2, #0x0
0000000000483914	scvtf.2d	v0, v0
0000000000483918	fcmp	d8, #0.0
000000000048391c	adrp	x8, 261 ; 0x588000
0000000000483920	b.ne	0x483938
0000000000483924	adrp	x9, 583 ; 0x6ca000
0000000000483928	add	x9, x9, #0xb18
000000000048392c	ldr	d2, [x9]
0000000000483930	ldr	d3, [x8, #0x3b8]
0000000000483934	fdiv	d8, d3, d2
0000000000483938	ldr	d2, [x8, #0x3b8]
000000000048393c	fdiv	d2, d2, d8
0000000000483940	fmul.2d	v1, v1, v2[0]
0000000000483944	fmul.2d	v0, v0, v2[0]
0000000000483948	stp	q1, q0, [sp]
000000000048394c	ldr	x8, [x19]
0000000000483950	ldr	x8, [x8, #0x440]
0000000000483954	mov	x1, sp
0000000000483958	mov	x0, x19
000000000048395c	blr	x8
0000000000483960	str	xzr, [x20, #0x10]
0000000000483964	ldr	x8, [x19]
0000000000483968	ldr	x8, [x8, #0x48]
000000000048396c	mov	x0, x19
0000000000483970	mov	x1, #0x0
0000000000483974	blr	x8
0000000000483978	mov	x0, sp
000000000048397c	mov	x1, x19
0000000000483980	bl	__ZN16CdSpecificObjectC1EPK8CDObject
0000000000483984	mov	x0, sp
0000000000483988	bl	__Z19CenterOnVisiblePageRK11CdSelection
000000000048398c	mov	x0, sp
0000000000483990	bl	__ZN11CdSelectionD2Ev
0000000000483994	ldr	x8, [x19]
0000000000483998	ldr	x8, [x8, #0x1c0]
000000000048399c	mov	x0, x19
00000000004839a0	blr	x8
00000000004839a4	mov	w0, #0x1
00000000004839a8	add	sp, sp, #0x250
00000000004839ac	ldp	x29, x30, [sp, #0x40]
00000000004839b0	ldp	x20, x19, [sp, #0x30]
00000000004839b4	ldp	x22, x21, [sp, #0x20]
00000000004839b8	ldp	x28, x27, [sp, #0x10]
00000000004839bc	ldp	d9, d8, [sp], #0x50
00000000004839c0	ret
00000000004839c4	cmp	w21, #0x4
00000000004839c8	b.ne	0x4839d4
00000000004839cc	mov	w0, #0x5
00000000004839d0	bl	__Z17PlayMacAlertSounds
00000000004839d4	mov	w0, #0x0
00000000004839d8	b	0x4839a8
00000000004839dc	mov	x19, x0
00000000004839e0	mov	x0, sp
00000000004839e4	bl	__ZN11CdSelectionD2Ev
00000000004839e8	mov	x0, x19
00000000004839ec	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdPictureScrapData::PasteInDocument(Page*, PastePreference) const`

- **符号原名**：`__ZNK18CdPictureScrapData15PasteInDocumentEP4Page15PastePreference`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
00000000004837c4	sub	sp, sp, #0x60
00000000004837c8	stp	x22, x21, [sp, #0x30]
00000000004837cc	stp	x20, x19, [sp, #0x40]
00000000004837d0	stp	x29, x30, [sp, #0x50]
00000000004837d4	add	x29, sp, #0x50
00000000004837d8	mov	x19, x2
00000000004837dc	mov	x20, x1
00000000004837e0	mov	x21, x0
00000000004837e4	ldr	x8, [x0]
00000000004837e8	ldr	x8, [x8, #0x18]
00000000004837ec	blr	x8
00000000004837f0	cbz	w0, 0x483814
00000000004837f4	add	x0, sp, #0x8
00000000004837f8	bl	__ZN21CdPictureScrapFormatsC1Ev
00000000004837fc	ldr	x0, [x21, #0x10]
0000000000483800	add	x1, sp, #0x8
0000000000483804	bl	__Z20GetPictStructureDataP9CwPictMacR15CdScrapDataList
0000000000483808	cbz	w0, 0x48381c
000000000048380c	mov	w19, #0x0
0000000000483810	b	0x483830
0000000000483814	mov	w19, #0x0
0000000000483818	b	0x483838
000000000048381c	add	x0, sp, #0x8
0000000000483820	mov	x1, x20
0000000000483824	mov	x2, x19
0000000000483828	bl	__ZNK15CdScrapDataList15PasteInDocumentEP4Page15PastePreference
000000000048382c	mov	x19, x0
0000000000483830	add	x0, sp, #0x8
0000000000483834	bl	__ZN15CdScrapDataListD2Ev
0000000000483838	mov	x0, x19
000000000048383c	ldp	x29, x30, [sp, #0x50]
0000000000483840	ldp	x20, x19, [sp, #0x40]
0000000000483844	ldp	x22, x21, [sp, #0x30]
0000000000483848	add	sp, sp, #0x60
000000000048384c	ret
0000000000483850	mov	x19, x0
0000000000483854	add	x0, sp, #0x8
0000000000483858	bl	__ZN15CdScrapDataListD2Ev
000000000048385c	mov	x0, x19
0000000000483860	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdPictureScrapData::CopyFromDocument(CdSelection const&)`

- **符号原名**：`__ZN18CdPictureScrapData16CopyFromDocumentERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：34 行

```asm
00000000004836a8	sub	sp, sp, #0x50
00000000004836ac	stp	x20, x19, [sp, #0x30]
00000000004836b0	stp	x29, x30, [sp, #0x40]
00000000004836b4	add	x29, sp, #0x40
00000000004836b8	mov	x19, x1
00000000004836bc	mov	x20, x0
00000000004836c0	ldr	x8, [x0]
00000000004836c4	ldr	x8, [x8, #0x18]
00000000004836c8	blr	x8
00000000004836cc	tbz	w0, #0x0, 0x4836d8
00000000004836d0	mov	w19, #0x0
00000000004836d4	b	0x483708
00000000004836d8	add	x0, sp, #0x8
00000000004836dc	bl	__ZN17CdCDXScrapFormatsC1Ev
00000000004836e0	add	x1, x20, #0x10
00000000004836e4	add	x2, sp, #0x8
00000000004836e8	movi	d0, #0000000000000000
00000000004836ec	mov	x0, x19
00000000004836f0	mov	w3, #0x0
00000000004836f4	mov	w4, #0x0
00000000004836f8	bl	__Z8MakePICTRK11CdSelectionPP9CwPictMacR15CdScrapDataListbdb
00000000004836fc	mov	x19, x0
0000000000483700	add	x0, sp, #0x8
0000000000483704	bl	__ZN15CdScrapDataListD2Ev
0000000000483708	mov	x0, x19
000000000048370c	ldp	x29, x30, [sp, #0x40]
0000000000483710	ldp	x20, x19, [sp, #0x30]
0000000000483714	add	sp, sp, #0x50
0000000000483718	ret
000000000048371c	mov	x19, x0
0000000000483720	add	x0, sp, #0x8
0000000000483724	bl	__ZN15CdScrapDataListD2Ev
0000000000483728	mov	x0, x19
000000000048372c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdPictureScrapData::GetFromClipboard()`

- **符号原名**：`__ZN18CdPictureScrapData16GetFromClipboardEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
0000000000483730	sub	sp, sp, #0x30
0000000000483734	stp	x20, x19, [sp, #0x10]
0000000000483738	stp	x29, x30, [sp, #0x20]
000000000048373c	add	x29, sp, #0x20
0000000000483740	mov	x19, x0
0000000000483744	ldr	x8, [x0]
0000000000483748	ldr	x8, [x8, #0x18]
000000000048374c	blr	x8
0000000000483750	tbnz	w0, #0x0, 0x483760
0000000000483754	add	x0, sp, #0xc
0000000000483758	bl	__Z13ClpBd_GetPictPi
000000000048375c	str	x0, [x19, #0x10]
0000000000483760	ldr	x8, [x19]
0000000000483764	ldr	x8, [x8, #0x18]
0000000000483768	mov	x0, x19
000000000048376c	blr	x8
0000000000483770	ldp	x29, x30, [sp, #0x20]
0000000000483774	ldp	x20, x19, [sp, #0x10]
0000000000483778	add	sp, sp, #0x30
000000000048377c	ret
```

### `CdPictureScrapData::SCreate(CwPictMac*)`

- **符号原名**：`__ZN18CdPictureScrapData7SCreateEP9CwPictMac`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
00000000000bfc4c	stp	x20, x19, [sp, #-0x20]!
00000000000bfc50	stp	x29, x30, [sp, #0x10]
00000000000bfc54	add	x29, sp, #0x10
00000000000bfc58	mov	x20, x0
00000000000bfc5c	mov	w0, #0x18
00000000000bfc60	bl	0x5759bc ; symbol stub for: __Znwm
00000000000bfc64	mov	x19, x0
00000000000bfc68	mov	x1, x20
00000000000bfc6c	bl	__ZN19PDFPictureScrapDataC1EP9CwPictMac
00000000000bfc70	mov	x0, x19
00000000000bfc74	ldp	x29, x30, [sp, #0x10]
00000000000bfc78	ldp	x20, x19, [sp], #0x20
00000000000bfc7c	ret
00000000000bfc80	mov	x20, x0
00000000000bfc84	mov	x0, x19
00000000000bfc88	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000bfc8c	mov	x0, x20
00000000000bfc90	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CdPictureScrapData::~CdPictureScrapData()`

- **符号原名**：`__ZN18CdPictureScrapDataD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
0000000000483654	stp	x20, x19, [sp, #-0x20]!
0000000000483658	stp	x29, x30, [sp, #0x10]
000000000048365c	add	x29, sp, #0x10
0000000000483660	mov	x19, x0
0000000000483664	adrp	x8, 550 ; 0x6a9000
0000000000483668	add	x8, x8, #0x5e0
000000000048366c	str	x8, [x0]
0000000000483670	ldr	x0, [x0, #0x10]
0000000000483674	cbz	x0, 0x483684
0000000000483678	ldr	x8, [x0]
000000000048367c	ldr	x8, [x8, #0x8]
0000000000483680	blr	x8
0000000000483684	mov	x0, x19
0000000000483688	bl	__ZN11CwReferenceD2Ev
000000000048368c	ldp	x29, x30, [sp, #0x10]
0000000000483690	ldp	x20, x19, [sp], #0x20
0000000000483694	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `CdPictureScrapData::PutOnClipboard(bool) const`

- **符号原名**：`__ZNK18CdPictureScrapData14PutOnClipboardEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
0000000000483780	stp	x20, x19, [sp, #-0x20]!
0000000000483784	stp	x29, x30, [sp, #0x10]
0000000000483788	add	x29, sp, #0x10
000000000048378c	mov	x19, x0
0000000000483790	tbnz	w1, #0x0, 0x4837a8
0000000000483794	ldr	x8, [x19]
0000000000483798	ldr	x8, [x8, #0x18]
000000000048379c	mov	x0, x19
00000000004837a0	blr	x8
00000000004837a4	cbz	w0, 0x4837b8
00000000004837a8	ldr	x0, [x19, #0x10]
00000000004837ac	ldp	x29, x30, [sp, #0x10]
00000000004837b0	ldp	x20, x19, [sp], #0x20
00000000004837b4	b	__Z13ClpBd_PutPictP9CwPictMac
00000000004837b8	ldp	x29, x30, [sp, #0x10]
00000000004837bc	ldp	x20, x19, [sp], #0x20
00000000004837c0	ret
```

### `CdPictureScrapData::~CdPictureScrapData()`

- **符号原名**：`__ZN18CdPictureScrapDataD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000004835d4	stp	x20, x19, [sp, #-0x20]!
00000000004835d8	stp	x29, x30, [sp, #0x10]
00000000004835dc	add	x29, sp, #0x10
00000000004835e0	mov	x19, x0
00000000004835e4	adrp	x8, 550 ; 0x6a9000
00000000004835e8	add	x8, x8, #0x5e0
00000000004835ec	str	x8, [x0]
00000000004835f0	ldr	x0, [x0, #0x10]
00000000004835f4	cbz	x0, 0x483604
00000000004835f8	ldr	x8, [x0]
00000000004835fc	ldr	x8, [x8, #0x8]
0000000000483600	blr	x8
0000000000483604	mov	x0, x19
0000000000483608	ldp	x29, x30, [sp, #0x10]
000000000048360c	ldp	x20, x19, [sp], #0x20
0000000000483610	b	__ZN11CwReferenceD2Ev
```

### `CdPictureScrapData::~CdPictureScrapData()`

- **符号原名**：`__ZN18CdPictureScrapDataD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
0000000000483614	stp	x20, x19, [sp, #-0x20]!
0000000000483618	stp	x29, x30, [sp, #0x10]
000000000048361c	add	x29, sp, #0x10
0000000000483620	mov	x19, x0
0000000000483624	adrp	x8, 550 ; 0x6a9000
0000000000483628	add	x8, x8, #0x5e0
000000000048362c	str	x8, [x0]
0000000000483630	ldr	x0, [x0, #0x10]
0000000000483634	cbz	x0, 0x483644
0000000000483638	ldr	x8, [x0]
000000000048363c	ldr	x8, [x8, #0x8]
0000000000483640	blr	x8
0000000000483644	mov	x0, x19
0000000000483648	ldp	x29, x30, [sp, #0x10]
000000000048364c	ldp	x20, x19, [sp], #0x20
0000000000483650	b	__ZN11CwReferenceD2Ev
```


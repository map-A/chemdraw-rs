# 类反汇编规范：`AnalysisErrorDialogPresenter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：16

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `AnalysisErrorDialogPresenter::AnalysisErrorDialogPresenter(MoleculeAnalyzer const&)` | 59 | Complex |
| `AnalysisErrorDialogPresenter::AnalysisErrorDialogPresenter(MoleculeAnalyzer const&)` | 1 | Trivial/Inline |
| `AnalysisErrorDialogPresenter::AnalysisErrorDialogPresenter(AnalysisError const&)` | 36 | Complex |
| `AnalysisErrorDialogPresenter::AnalysisErrorDialogPresenter(AnalysisError const&)` | 1 | Trivial/Inline |
| `AnalysisErrorDialogPresenter::GetMode() const` | 2 | Trivial/Inline |
| `AnalysisErrorDialogPresenter::IsFinished() const` | 10 | Medium |
| `AnalysisErrorDialogPresenter::GetCurrentError() const` | 70 | Complex |
| `AnalysisErrorDialogPresenter::GetResult() const` | 2 | Trivial/Inline |
| `AnalysisErrorDialogPresenter::Ignore()` | 4 | Trivial/Inline |
| `AnalysisErrorDialogPresenter::Stop()` | 39 | Complex |
| `AnalysisErrorDialogPresenter::IgnoreAll()` | 19 | Medium |
| `AnalysisErrorDialogPresenter::DrawCurrentError(CwPortBase&, cs::RectTemplate<int> const&) const` | 237 | Complex |
| `AnalysisErrorDialogPresenter::ReviewErrorsForAnalyzer(MoleculeAnalyzer const&)` | 69 | Complex |
| `AnalysisErrorDialogPresenter::GetDialogClassName() const` | 4 | Trivial/Inline |
| `AnalysisErrorDialogPresenter::~AnalysisErrorDialogPresenter()` | 18 | Medium |
| `AnalysisErrorDialogPresenter::~AnalysisErrorDialogPresenter()` | 19 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `AnalysisErrorDialogPresenter::DrawCurrentError(CwPortBase&, cs::RectTemplate<int> const&) const`

- **符号原名**：`__ZNK28AnalysisErrorDialogPresenter16DrawCurrentErrorER10CwPortBaseRKN2cs12RectTemplateIiEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：237 行

```asm
00000000001046c4	sub	sp, sp, #0x100
00000000001046c8	stp	x24, x23, [sp, #0xc0]
00000000001046cc	stp	x22, x21, [sp, #0xd0]
00000000001046d0	stp	x20, x19, [sp, #0xe0]
00000000001046d4	stp	x29, x30, [sp, #0xf0]
00000000001046d8	add	x29, sp, #0xf0
00000000001046dc	mov	x22, x2
00000000001046e0	mov	x19, x1
00000000001046e4	bl	__ZNK28AnalysisErrorDialogPresenter15GetCurrentErrorEv
00000000001046e8	ldr	x23, [x0, #0x8]
00000000001046ec	sub	x0, x29, #0x38
00000000001046f0	mov	x1, x19
00000000001046f4	bl	__ZN17ClipRegionRestoreC1EP10CwPortBase
00000000001046f8	ldr	x8, [x19]
00000000001046fc	ldr	x9, [x8, #0xc8]
0000000000104700	add	x8, sp, #0x20
0000000000104704	mov	x0, x19
0000000000104708	blr	x9
000000000010470c	ldp	w20, w21, [sp, #0x20]
0000000000104710	sub	x0, x29, #0x58
0000000000104714	mov	x1, x19
0000000000104718	bl	__ZN15PenStateRestoreC1EP10CwPortBase
000000000010471c	sub	x8, x29, #0x68
0000000000104720	mov	x0, x23
0000000000104724	bl	__ZNK8CDObject19GetCurLogicalBoundsEv
0000000000104728	add	x8, sp, #0x70
000000000010472c	add	x8, x8, #0x8
0000000000104730	stp	xzr, xzr, [sp, #0x78]
0000000000104734	str	x8, [sp, #0x70]
0000000000104738	ldr	x8, [x23]
000000000010473c	ldr	x8, [x8, #0x350]
0000000000104740	add	x1, sp, #0x70
0000000000104744	mov	x0, x23
0000000000104748	mov	w2, #0x0
000000000010474c	blr	x8
0000000000104750	add	x8, sp, #0x60
0000000000104754	add	x0, sp, #0x70
0000000000104758	bl	0x574b10 ; symbol stub for: __ZNK11CDObjectSetI8CDObjectE10GetCurRectEv
000000000010475c	ldp	w9, w8, [x29, #-0x68]
0000000000104760	ldp	w11, w10, [x29, #-0x60]
0000000000104764	add	w8, w10, w8
0000000000104768	cmp	w8, #0x0
000000000010476c	cinc	w8, w8, lt
0000000000104770	asr	w8, w8, #1
0000000000104774	add	w9, w11, w9
0000000000104778	cmp	w9, #0x0
000000000010477c	cinc	w9, w9, lt
0000000000104780	asr	w9, w9, #1
0000000000104784	ldp	w11, w10, [sp, #0x60]
0000000000104788	ldp	w13, w12, [sp, #0x68]
000000000010478c	add	w14, w12, w10
0000000000104790	cmp	w14, #0x0
0000000000104794	cinc	w14, w14, lt
0000000000104798	asr	w14, w14, #1
000000000010479c	add	w15, w13, w11
00000000001047a0	cmp	w15, #0x0
00000000001047a4	cinc	w15, w15, lt
00000000001047a8	asr	w15, w15, #1
00000000001047ac	ldp	w17, w16, [x22, #0x8]
00000000001047b0	ldp	w2, w0, [x22]
00000000001047b4	sub	w16, w16, w0
00000000001047b8	cmp	w16, #0x0
00000000001047bc	cinc	w1, w16, lt
00000000001047c0	asr	w1, w1, #1
00000000001047c4	sub	w3, w1, #0x5
00000000001047c8	sub	w4, w12, w10
00000000001047cc	add	w5, w3, w8
00000000001047d0	cmp	w5, w12
00000000001047d4	sub	w12, w12, w3
00000000001047d8	csel	w12, w12, w8, gt
00000000001047dc	add	w5, w3, w10
00000000001047e0	sub	w8, w8, w3
00000000001047e4	cmp	w8, w10
00000000001047e8	csel	w8, w12, w5, ge
00000000001047ec	cmp	w4, w3, lsl #1
00000000001047f0	csel	w8, w14, w8, lt
00000000001047f4	sub	w10, w17, w2
00000000001047f8	cmp	w10, #0x0
00000000001047fc	cinc	w12, w10, lt
0000000000104800	asr	w12, w12, #1
0000000000104804	sub	w14, w12, #0x5
0000000000104808	sub	w17, w13, w11
000000000010480c	sub	w3, w13, w14
0000000000104810	add	w4, w14, w9
0000000000104814	cmp	w4, w13
0000000000104818	csel	w13, w3, w9, gt
000000000010481c	add	w3, w14, w11
0000000000104820	sub	w9, w9, w14
0000000000104824	cmp	w9, w11
0000000000104828	csel	w9, w13, w3, ge
000000000010482c	cmp	w17, w14, lsl #1
0000000000104830	csel	w9, w15, w9, lt
0000000000104834	sub	w9, w9, w12
0000000000104838	add	w10, w9, w10
000000000010483c	sub	w8, w8, w1
0000000000104840	add	w11, w8, w16
0000000000104844	stp	w9, w8, [sp, #0x50]
0000000000104848	stp	w10, w11, [sp, #0x58]
000000000010484c	sub	w1, w8, w0
0000000000104850	sub	w2, w9, w2
0000000000104854	ldr	x8, [x19]
0000000000104858	ldr	x8, [x8, #0xd0]
000000000010485c	mov	x0, x19
0000000000104860	blr	x8
0000000000104864	ldr	x8, [x19]
0000000000104868	ldr	x8, [x8, #0x58]
000000000010486c	add	x1, sp, #0x50
0000000000104870	mov	x0, x19
0000000000104874	blr	x8
0000000000104878	ldr	x0, [x23, #0x70]
000000000010487c	bl	__ZNK4Page7GetPortEv
0000000000104880	add	x8, sp, #0x20
0000000000104884	bl	__ZNK10CwPortBase12GetForeColorEv
0000000000104888	ldr	x8, [x19]
000000000010488c	ldr	x8, [x8, #0x30]
0000000000104890	add	x1, sp, #0x20
0000000000104894	mov	x0, x19
0000000000104898	blr	x8
000000000010489c	ldr	x0, [x23, #0x70]
00000000001048a0	bl	__ZNK4Page7GetPortEv
00000000001048a4	add	x8, sp, #0x20
00000000001048a8	bl	__ZNK10CwPortBase12GetBackColorEv
00000000001048ac	ldr	x8, [x19]
00000000001048b0	ldr	x8, [x8, #0x180]
00000000001048b4	add	x1, sp, #0x20
00000000001048b8	mov	x0, x19
00000000001048bc	blr	x8
00000000001048c0	ldr	x8, [x19]
00000000001048c4	ldr	x8, [x8, #0x1b0]
00000000001048c8	add	x1, sp, #0x50
00000000001048cc	mov	x0, x19
00000000001048d0	blr	x8
00000000001048d4	ldr	x1, [x23, #0x70]
00000000001048d8	mov	x0, x19
00000000001048dc	bl	__ZN10CwPortBase7SetPageEPK4Page
00000000001048e0	str	wzr, [sp, #0x20]
00000000001048e4	mov	w8, #0x1
00000000001048e8	strb	w8, [sp, #0x24]
00000000001048ec	str	xzr, [sp, #0x48]
00000000001048f0	ldr	x8, [x23, #0x70]
00000000001048f4	ldr	x0, [x8, #0x2b0]
00000000001048f8	mov	x8, sp
00000000001048fc	add	x1, sp, #0x50
0000000000104900	bl	__ZNK8DocScale15CurToInternRectERKN2cs12RectTemplateIiEE
0000000000104904	ldp	q0, q1, [sp]
0000000000104908	stur	q0, [sp, #0x28]
000000000010490c	stur	q1, [sp, #0x38]
0000000000104910	ldr	x0, [x23, #0x70]
0000000000104914	add	x2, sp, #0x20
0000000000104918	mov	x1, x19
000000000010491c	bl	__ZN4Page14DrawAllObjectsER10CwPortBaseRK11DrawOptions
0000000000104920	mvni.2s	v0, #0x4
0000000000104924	ldp	d1, d2, [x29, #-0x68]
0000000000104928	add.2s	v0, v1, v0
000000000010492c	ldp	d1, d3, [sp, #0x50]
0000000000104930	smax.2s	v0, v0, v1
0000000000104934	movi.2s	v1, #0x5
0000000000104938	add.2s	v1, v2, v1
000000000010493c	smin.2s	v1, v1, v3
0000000000104940	smax.2s	v1, v1, v0
0000000000104944	stp	d0, d1, [x29, #-0x68]
0000000000104948	ldr	x8, [x19]
000000000010494c	ldr	x8, [x8, #0x1f0]
0000000000104950	sub	x1, x29, #0x68
0000000000104954	mov	x0, x19
0000000000104958	blr	x8
000000000010495c	ldr	x1, [sp, #0x78]
0000000000104960	add	x0, sp, #0x70
0000000000104964	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000104968	sub	x0, x29, #0x58
000000000010496c	bl	__ZN15PenStateRestoreD1Ev
0000000000104970	ldr	x8, [x19]
0000000000104974	ldr	x8, [x8, #0xd0]
0000000000104978	mov	x0, x19
000000000010497c	mov	x1, x20
0000000000104980	mov	x2, x21
0000000000104984	blr	x8
0000000000104988	sub	x0, x29, #0x38
000000000010498c	bl	__ZN17ClipRegionRestoreD1Ev
0000000000104990	mov	x0, x19
0000000000104994	mov	x1, #0x0
0000000000104998	bl	__ZN10CwPortBase7SetPageEPK4Page
000000000010499c	ldr	x8, [x19]
00000000001049a0	ldr	x8, [x8, #0xf8]
00000000001049a4	mov	x0, x19
00000000001049a8	blr	x8
00000000001049ac	adrp	x1, 1159 ; 0x58b000
00000000001049b0	add	x1, x1, #0x648
00000000001049b4	add	x0, sp, #0x20
00000000001049b8	bl	__ZN7CDColorC1ERK8RGBColor
00000000001049bc	ldr	x8, [x19]
00000000001049c0	ldr	x8, [x8, #0x30]
00000000001049c4	add	x1, sp, #0x20
00000000001049c8	mov	x0, x19
00000000001049cc	blr	x8
00000000001049d0	ldr	x8, [x19]
00000000001049d4	ldr	x8, [x8, #0x200]
00000000001049d8	mov	x0, x19
00000000001049dc	mov	x1, x22
00000000001049e0	blr	x8
00000000001049e4	ldp	x29, x30, [sp, #0xf0]
00000000001049e8	ldp	x20, x19, [sp, #0xe0]
00000000001049ec	ldp	x22, x21, [sp, #0xd0]
00000000001049f0	ldp	x24, x23, [sp, #0xc0]
00000000001049f4	add	sp, sp, #0x100
00000000001049f8	ret
00000000001049fc	bl	___clang_call_terminate
0000000000104a00	b	0x104a34
0000000000104a04	b	0x104a34
0000000000104a08	b	0x104a34
0000000000104a0c	b	0x104a34
0000000000104a10	mov	x22, x0
0000000000104a14	b	0x104a44
0000000000104a18	mov	x22, x0
0000000000104a1c	b	0x104a4c
0000000000104a20	mov	x22, x0
0000000000104a24	b	0x104a64
0000000000104a28	b	0x104a34
0000000000104a2c	b	0x104a34
0000000000104a30	b	0x104a34
0000000000104a34	mov	x22, x0
0000000000104a38	ldr	x1, [sp, #0x78]
0000000000104a3c	add	x0, sp, #0x70
0000000000104a40	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000104a44	sub	x0, x29, #0x58
0000000000104a48	bl	__ZN15PenStateRestoreD1Ev
0000000000104a4c	ldr	x8, [x19]
0000000000104a50	ldr	x8, [x8, #0xd0]
0000000000104a54	mov	x0, x19
0000000000104a58	mov	x1, x20
0000000000104a5c	mov	x2, x21
0000000000104a60	blr	x8
0000000000104a64	sub	x0, x29, #0x38
0000000000104a68	bl	__ZN17ClipRegionRestoreD1Ev
0000000000104a6c	mov	x0, x22
0000000000104a70	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
0000000000104a74	bl	___clang_call_terminate
```

### `AnalysisErrorDialogPresenter::GetCurrentError() const`

- **符号原名**：`__ZNK28AnalysisErrorDialogPresenter15GetCurrentErrorEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：70 行

```asm
00000000001044ac	sub	sp, sp, #0x60
00000000001044b0	stp	x22, x21, [sp, #0x30]
00000000001044b4	stp	x20, x19, [sp, #0x40]
00000000001044b8	stp	x29, x30, [sp, #0x50]
00000000001044bc	add	x29, sp, #0x50
00000000001044c0	ldr	x8, [x0, #0x48]
00000000001044c4	ldp	x9, x10, [x0, #0x20]
00000000001044c8	sub	x10, x10, x9
00000000001044cc	asr	x10, x10, #4
00000000001044d0	mov	x11, #-0x5555555555555556
00000000001044d4	movk	x11, #0xaaab
00000000001044d8	mul	x10, x10, x11
00000000001044dc	cmp	x8, x10
00000000001044e0	b.hs	0x104500
00000000001044e4	mov	w10, #0x30
00000000001044e8	madd	x0, x8, x10, x9
00000000001044ec	ldp	x29, x30, [sp, #0x50]
00000000001044f0	ldp	x20, x19, [sp, #0x40]
00000000001044f4	ldp	x22, x21, [sp, #0x30]
00000000001044f8	add	sp, sp, #0x60
00000000001044fc	ret
0000000000104500	mov	w0, #0x20
0000000000104504	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000104508	mov	x19, x0
000000000010450c	adrp	x1, 1300 ; 0x618000
0000000000104510	add	x1, x1, #0xa70 ; literal pool for: "!IsFinished()"
0000000000104514	add	x0, sp, #0x18
0000000000104518	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000010451c	adrp	x1, 1300 ; 0x618000
0000000000104520	add	x1, x1, #0xa7e ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/AnalysisErrorDialogPresenter.cpp"
0000000000104524	mov	x0, sp
0000000000104528	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000010452c	mov	w21, #0x1
0000000000104530	add	x1, sp, #0x18
0000000000104534	mov	x2, sp
0000000000104538	mov	x0, x19
000000000010453c	mov	w3, #0x9e
0000000000104540	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
0000000000104544	mov	w21, #0x0
0000000000104548	adrp	x1, 1398 ; 0x67a000
000000000010454c	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
0000000000104550	adrp	x2, 1397 ; 0x679000
0000000000104554	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
0000000000104558	mov	x0, x19
000000000010455c	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000104560	brk	#0x1
0000000000104564	mov	x20, x0
0000000000104568	ldrsb	w8, [sp, #0x17]
000000000010456c	tbz	w8, #0x1f, 0x104578
0000000000104570	ldr	x0, [sp]
0000000000104574	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000104578	ldrsb	w8, [sp, #0x2f]
000000000010457c	tbz	w8, #0x1f, 0x104590
0000000000104580	ldr	x0, [sp, #0x18]
0000000000104584	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000104588	tbnz	w21, #0x0, 0x1045b4
000000000010458c	b	0x1045bc
0000000000104590	cbnz	w21, 0x1045b4
0000000000104594	b	0x1045bc
0000000000104598	mov	x20, x0
000000000010459c	ldrsb	w8, [sp, #0x2f]
00000000001045a0	tbz	w8, #0x1f, 0x1045b4
00000000001045a4	ldr	x0, [sp, #0x18]
00000000001045a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001045ac	b	0x1045b4
00000000001045b0	mov	x20, x0
00000000001045b4	mov	x0, x19
00000000001045b8	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000001045bc	mov	x0, x20
00000000001045c0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `AnalysisErrorDialogPresenter::ReviewErrorsForAnalyzer(MoleculeAnalyzer const&)`

- **符号原名**：`__ZN28AnalysisErrorDialogPresenter23ReviewErrorsForAnalyzerERK16MoleculeAnalyzer`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：69 行

```asm
0000000000104a78	sub	sp, sp, #0x40
0000000000104a7c	stp	x20, x19, [sp, #0x20]
0000000000104a80	stp	x29, x30, [sp, #0x30]
0000000000104a84	add	x29, sp, #0x30
0000000000104a88	mov	x1, x0
0000000000104a8c	add	x8, sp, #0x10
0000000000104a90	mov	x0, sp
0000000000104a94	bl	__ZNSt3__115allocate_sharedB8ue170006I28AnalysisErrorDialogPresenterNS_9allocatorIS1_EEJRK16MoleculeAnalyzerEvEENS_10shared_ptrIT_EERKT0_DpOT1_
0000000000104a98	ldr	x8, [sp, #0x10]
0000000000104a9c	ldr	x9, [x8, #0x48]
0000000000104aa0	ldp	x11, x10, [x8, #0x20]
0000000000104aa4	sub	x10, x10, x11
0000000000104aa8	asr	x10, x10, #4
0000000000104aac	mov	x11, #-0x5555555555555556
0000000000104ab0	movk	x11, #0xaaab
0000000000104ab4	mul	x10, x10, x11
0000000000104ab8	cmp	x9, x10
0000000000104abc	b.hs	0x104b20
0000000000104ac0	bl	__ZN17LocatableServiceTI20DialogDisplayServiceE10GetServiceEv
0000000000104ac4	ldp	x9, x8, [sp, #0x10]
0000000000104ac8	stp	x9, x8, [sp]
0000000000104acc	cbz	x8, 0x104adc
0000000000104ad0	add	x8, x8, #0x8
0000000000104ad4	mov	w9, #0x1
0000000000104ad8	ldadd	x9, x8, [x8]
0000000000104adc	ldr	x8, [x0]
0000000000104ae0	ldr	x8, [x8, #0x18]
0000000000104ae4	mov	x1, sp
0000000000104ae8	blr	x8
0000000000104aec	ldr	x19, [sp, #0x8]
0000000000104af0	cbz	x19, 0x104b1c
0000000000104af4	add	x8, x19, #0x8
0000000000104af8	mov	x9, #-0x1
0000000000104afc	ldaddal	x9, x8, [x8]
0000000000104b00	cbnz	x8, 0x104b1c
0000000000104b04	ldr	x8, [x19]
0000000000104b08	ldr	x8, [x8, #0x10]
0000000000104b0c	mov	x0, x19
0000000000104b10	blr	x8
0000000000104b14	mov	x0, x19
0000000000104b18	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
0000000000104b1c	ldr	x8, [sp, #0x10]
0000000000104b20	ldr	w19, [x8, #0x50]
0000000000104b24	ldr	x20, [sp, #0x18]
0000000000104b28	cbz	x20, 0x104b54
0000000000104b2c	add	x8, x20, #0x8
0000000000104b30	mov	x9, #-0x1
0000000000104b34	ldaddal	x9, x8, [x8]
0000000000104b38	cbnz	x8, 0x104b54
0000000000104b3c	ldr	x8, [x20]
0000000000104b40	ldr	x8, [x8, #0x10]
0000000000104b44	mov	x0, x20
0000000000104b48	blr	x8
0000000000104b4c	mov	x0, x20
0000000000104b50	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
0000000000104b54	mov	x0, x19
0000000000104b58	ldp	x29, x30, [sp, #0x30]
0000000000104b5c	ldp	x20, x19, [sp, #0x20]
0000000000104b60	add	sp, sp, #0x40
0000000000104b64	ret
0000000000104b68	mov	x19, x0
0000000000104b6c	mov	x0, sp
0000000000104b70	bl	__ZNSt3__110shared_ptrI15DialogPresenterED2B8ue170006Ev
0000000000104b74	b	0x104b7c
0000000000104b78	mov	x19, x0
0000000000104b7c	add	x0, sp, #0x10
0000000000104b80	bl	__ZNSt3__110shared_ptrI28AnalysisErrorDialogPresenterED2B8ue170006Ev
0000000000104b84	mov	x0, x19
0000000000104b88	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `AnalysisErrorDialogPresenter::AnalysisErrorDialogPresenter(MoleculeAnalyzer const&)`

- **符号原名**：`__ZN28AnalysisErrorDialogPresenterC2ERK16MoleculeAnalyzer`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
00000000001042f8	sub	sp, sp, #0x40
00000000001042fc	stp	x22, x21, [sp, #0x10]
0000000000104300	stp	x20, x19, [sp, #0x20]
0000000000104304	stp	x29, x30, [sp, #0x30]
0000000000104308	add	x29, sp, #0x30
000000000010430c	mov	x21, x1
0000000000104310	mov	x19, x0
0000000000104314	bl	__ZN15DialogPresenterC2Ev
0000000000104318	adrp	x8, 1407 ; 0x683000
000000000010431c	add	x8, x8, #0xde8
0000000000104320	str	x8, [x0]
0000000000104324	mov	x20, x0
0000000000104328	str	xzr, [x20, #0x20]!
000000000010432c	stp	xzr, xzr, [x0, #0x28]
0000000000104330	str	x21, [x0, #0x38]
0000000000104334	str	wzr, [x0, #0x40]
0000000000104338	str	xzr, [x0, #0x48]
000000000010433c	str	wzr, [x0, #0x50]
0000000000104340	mov	x0, x21
0000000000104344	bl	__ZNK16MoleculeAnalyzer15GetIgnoreErrorsEv
0000000000104348	tbz	w0, #0x0, 0x104364
000000000010434c	mov	x0, x19
0000000000104350	ldp	x29, x30, [sp, #0x30]
0000000000104354	ldp	x20, x19, [sp, #0x20]
0000000000104358	ldp	x22, x21, [sp, #0x10]
000000000010435c	add	sp, sp, #0x40
0000000000104360	ret
0000000000104364	mov	x0, x21
0000000000104368	mov	w1, #0x1
000000000010436c	bl	__ZNK16MoleculeAnalyzer9GetErrorsEb
0000000000104370	ldp	x21, x22, [x0]
0000000000104374	cmp	x21, x22
0000000000104378	b.eq	0x10434c
000000000010437c	ldr	x0, [x21, #0x8]
0000000000104380	mov	x1, x21
0000000000104384	bl	__ZNK8CDObject20ShouldHighlightErrorERK13AnalysisError
0000000000104388	cbz	w0, 0x1043b4
000000000010438c	ldp	x8, x9, [x19, #0x28]
0000000000104390	cmp	x8, x9
0000000000104394	b.eq	0x1043a8
0000000000104398	mov	x0, x20
000000000010439c	mov	x1, x21
00000000001043a0	bl	__ZNSt3__16vectorI13AnalysisErrorNS_9allocatorIS1_EEE22__construct_one_at_endB8ue170006IJRKS1_EEEvDpOT_
00000000001043a4	b	0x1043b4
00000000001043a8	mov	x0, x20
00000000001043ac	mov	x1, x21
00000000001043b0	bl	__ZNSt3__16vectorI13AnalysisErrorNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
00000000001043b4	add	x21, x21, #0x30
00000000001043b8	b	0x104374
00000000001043bc	b	0x1043c4
00000000001043c0	b	0x1043c4
00000000001043c4	mov	x21, x0
00000000001043c8	str	x20, [sp, #0x8]
00000000001043cc	add	x0, sp, #0x8
00000000001043d0	bl	__ZNSt3__16vectorI13AnalysisErrorNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000001043d4	mov	x0, x19
00000000001043d8	bl	__ZN9PresenterD2Ev
00000000001043dc	mov	x0, x21
00000000001043e0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `AnalysisErrorDialogPresenter::Stop()`

- **符号原名**：`__ZN28AnalysisErrorDialogPresenter4StopEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：39 行

```asm
00000000001045dc	stp	x20, x19, [sp, #-0x20]!
00000000001045e0	stp	x29, x30, [sp, #0x10]
00000000001045e4	add	x29, sp, #0x10
00000000001045e8	mov	x19, x0
00000000001045ec	ldr	x9, [x0, #0x48]
00000000001045f0	ldp	x10, x8, [x0, #0x20]
00000000001045f4	sub	x8, x8, x10
00000000001045f8	asr	x8, x8, #4
00000000001045fc	mov	x10, #-0x5555555555555556
0000000000104600	movk	x10, #0xaaab
0000000000104604	mul	x8, x8, x10
0000000000104608	cmp	x9, x8
000000000010460c	b.hs	0x104660
0000000000104610	ldr	w9, [x19, #0x40]
0000000000104614	cbnz	w9, 0x104660
0000000000104618	mov	x0, x19
000000000010461c	bl	__ZNK28AnalysisErrorDialogPresenter15GetCurrentErrorEv
0000000000104620	mov	x20, x0
0000000000104624	ldr	x8, [x0, #0x8]
0000000000104628	ldr	x8, [x8, #0x70]
000000000010462c	ldr	x0, [x8, #0x8]
0000000000104630	bl	__ZN12DocumentBase14NothingLassoedEv
0000000000104634	ldr	x0, [x20, #0x8]
0000000000104638	ldr	x8, [x0]
000000000010463c	ldr	x8, [x8, #0x10]
0000000000104640	mov	w1, #0x1
0000000000104644	blr	x8
0000000000104648	ldp	x9, x8, [x19, #0x20]
000000000010464c	sub	x8, x8, x9
0000000000104650	asr	x8, x8, #4
0000000000104654	mov	x9, #-0x5555555555555556
0000000000104658	movk	x9, #0xaaab
000000000010465c	mul	x8, x8, x9
0000000000104660	str	x8, [x19, #0x48]
0000000000104664	mov	w8, #0x1
0000000000104668	str	w8, [x19, #0x50]
000000000010466c	ldp	x29, x30, [sp, #0x10]
0000000000104670	ldp	x20, x19, [sp], #0x20
0000000000104674	ret
```

### `AnalysisErrorDialogPresenter::AnalysisErrorDialogPresenter(AnalysisError const&)`

- **符号原名**：`__ZN28AnalysisErrorDialogPresenterC2ERK13AnalysisError`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
00000000001043e8	sub	sp, sp, #0x40
00000000001043ec	stp	x22, x21, [sp, #0x10]
00000000001043f0	stp	x20, x19, [sp, #0x20]
00000000001043f4	stp	x29, x30, [sp, #0x30]
00000000001043f8	add	x29, sp, #0x30
00000000001043fc	mov	x21, x1
0000000000104400	mov	x19, x0
0000000000104404	bl	__ZN15DialogPresenterC2Ev
0000000000104408	movi.2d	v0, #0000000000000000
000000000010440c	mov	x20, x0
0000000000104410	str	q0, [x20, #0x20]!
0000000000104414	adrp	x8, 1407 ; 0x683000
0000000000104418	add	x8, x8, #0xde8
000000000010441c	str	x8, [x0]
0000000000104420	str	q0, [x0, #0x30]
0000000000104424	mov	w8, #0x1
0000000000104428	str	w8, [x0, #0x40]
000000000010442c	str	xzr, [x0, #0x48]
0000000000104430	str	wzr, [x0, #0x50]
0000000000104434	mov	x0, x20
0000000000104438	mov	x1, x21
000000000010443c	bl	__ZNSt3__16vectorI13AnalysisErrorNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
0000000000104440	mov	x0, x19
0000000000104444	ldp	x29, x30, [sp, #0x30]
0000000000104448	ldp	x20, x19, [sp, #0x20]
000000000010444c	ldp	x22, x21, [sp, #0x10]
0000000000104450	add	sp, sp, #0x40
0000000000104454	ret
0000000000104458	mov	x21, x0
000000000010445c	str	x20, [sp, #0x8]
0000000000104460	add	x0, sp, #0x8
0000000000104464	bl	__ZNSt3__16vectorI13AnalysisErrorNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000104468	mov	x0, x19
000000000010446c	bl	__ZN9PresenterD2Ev
0000000000104470	mov	x0, x21
0000000000104474	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `AnalysisErrorDialogPresenter::IgnoreAll()`

- **符号原名**：`__ZN28AnalysisErrorDialogPresenter9IgnoreAllEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
0000000000104678	stp	x20, x19, [sp, #-0x20]!
000000000010467c	stp	x29, x30, [sp, #0x10]
0000000000104680	add	x29, sp, #0x10
0000000000104684	mov	x19, x0
0000000000104688	ldr	x0, [x0, #0x38]
000000000010468c	cbz	x0, 0x104698
0000000000104690	mov	w1, #0x1
0000000000104694	bl	__ZNK16MoleculeAnalyzer15SetIgnoreErrorsEb
0000000000104698	ldp	x9, x8, [x19, #0x20]
000000000010469c	sub	x8, x8, x9
00000000001046a0	asr	x8, x8, #4
00000000001046a4	mov	x9, #-0x5555555555555556
00000000001046a8	movk	x9, #0xaaab
00000000001046ac	mul	x8, x8, x9
00000000001046b0	str	x8, [x19, #0x48]
00000000001046b4	str	wzr, [x19, #0x50]
00000000001046b8	ldp	x29, x30, [sp, #0x10]
00000000001046bc	ldp	x20, x19, [sp], #0x20
00000000001046c0	ret
```

### `AnalysisErrorDialogPresenter::~AnalysisErrorDialogPresenter()`

- **符号原名**：`__ZN28AnalysisErrorDialogPresenterD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
0000000000104be4	sub	sp, sp, #0x30
0000000000104be8	stp	x20, x19, [sp, #0x10]
0000000000104bec	stp	x29, x30, [sp, #0x20]
0000000000104bf0	add	x29, sp, #0x20
0000000000104bf4	mov	x19, x0
0000000000104bf8	adrp	x8, 1407 ; 0x683000
0000000000104bfc	add	x8, x8, #0xde8
0000000000104c00	mov	x9, x0
0000000000104c04	str	x8, [x9], #0x20
0000000000104c08	str	x9, [sp, #0x8]
0000000000104c0c	add	x0, sp, #0x8
0000000000104c10	bl	__ZNSt3__16vectorI13AnalysisErrorNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000104c14	mov	x0, x19
0000000000104c18	bl	__ZN9PresenterD2Ev
0000000000104c1c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000104c20	ldp	x29, x30, [sp, #0x20]
0000000000104c24	ldp	x20, x19, [sp, #0x10]
0000000000104c28	add	sp, sp, #0x30
0000000000104c2c	ret
```

### `AnalysisErrorDialogPresenter::~AnalysisErrorDialogPresenter()`

- **符号原名**：`__ZN28AnalysisErrorDialogPresenterD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
0000000000104b9c	sub	sp, sp, #0x30
0000000000104ba0	stp	x20, x19, [sp, #0x10]
0000000000104ba4	stp	x29, x30, [sp, #0x20]
0000000000104ba8	add	x29, sp, #0x20
0000000000104bac	mov	x19, x0
0000000000104bb0	adrp	x8, 1407 ; 0x683000
0000000000104bb4	add	x8, x8, #0xde8
0000000000104bb8	mov	x9, x0
0000000000104bbc	str	x8, [x9], #0x20
0000000000104bc0	str	x9, [sp, #0x8]
0000000000104bc4	add	x0, sp, #0x8
0000000000104bc8	bl	__ZNSt3__16vectorI13AnalysisErrorNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000104bcc	mov	x0, x19
0000000000104bd0	bl	__ZN9PresenterD2Ev
0000000000104bd4	ldp	x29, x30, [sp, #0x20]
0000000000104bd8	ldp	x20, x19, [sp, #0x10]
0000000000104bdc	add	sp, sp, #0x30
0000000000104be0	ret
```

### `AnalysisErrorDialogPresenter::IsFinished() const`

- **符号原名**：`__ZNK28AnalysisErrorDialogPresenter10IsFinishedEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
0000000000104484	ldr	x8, [x0, #0x48]
0000000000104488	ldp	x10, x9, [x0, #0x20]
000000000010448c	sub	x9, x9, x10
0000000000104490	asr	x9, x9, #4
0000000000104494	mov	x10, #-0x5555555555555556
0000000000104498	movk	x10, #0xaaab
000000000010449c	mul	x9, x9, x10
00000000001044a0	cmp	x8, x9
00000000001044a4	cset	w0, hs
00000000001044a8	ret
```


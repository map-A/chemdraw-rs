# 类反汇编规范：`ccFormula`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：33

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccFormula::AddAminoAcid(int, double)` | 188 | Complex |
| `ccFormula::ccFormula()` | 23 | Medium |
| `ccFormula::Init()` | 39 | Complex |
| `ccFormula::ccFormula()` | 1 | Trivial/Inline |
| `ccFormula::ccFormula(ccFormula const&)` | 25 | Medium |
| `ccFormula::operator=(ccFormula const&)` | 35 | Complex |
| `ccFormula::ccFormula(ccFormula const&)` | 1 | Trivial/Inline |
| `ccFormula::ccFormula(ccMolecule const&, ccSet const*)` | 31 | Medium |
| `ccFormula::UseMol(ccMolecule const&, ccSet const*)` | 297 | Complex |
| `ccFormula::ccFormula(ccMolecule const&, ccSet const*)` | 1 | Trivial/Inline |
| `ccFormula::~ccFormula()` | 25 | Medium |
| `ccFormula::~ccFormula()` | 1 | Trivial/Inline |
| `ccFormula::~ccFormula()` | 5 | Medium |
| `ccFormula::Clear()` | 17 | Medium |
| `ccFormula::Invalidate()` | 12 | Medium |
| `ccFormula::operator==(ccFormula const&) const` | 1 | Trivial/Inline |
| `ccFormula::AddFormula(ccFormula const&, double)` | 1 | Trivial/Inline |
| `ccFormula::operator-=(ccFormula const&)` | 1 | Trivial/Inline |
| `ccFormula::IsInMainPeriodicTable(int) const` | 4 | Trivial/Inline |
| `ccFormula::GetCount(int, int) const` | 49 | Complex |
| `ccFormula::IncrementAtom(double, int, double, double, int, int, bool)` | 59 | Complex |
| `ccFormula::DoOneAtomFromMol(double, int, int, int, int, int)` | 57 | Complex |
| `ccFormula::ConvertToOldFormat()` | 31 | Medium |
| `ccFormula::GetFormula(bool, std::__1::vector<unsigned char, std::__1::allocator<unsigned char>>*) const` | 25 | Medium |
| `ccFormula::GetFormulaHTML() const` | 1 | Trivial/Inline |
| `ccFormula::AppendPlainTextToRxnFormula(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 34 | Complex |
| `ccFormula::Cleanup(char) const` | 62 | Complex |
| `ccFormula::DepositOneStepDiff(std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>> const&, std::__1::pair<std::__1::vector<unsigned char, std::__1::allocator<unsigned char>>, std::__1::vector<unsigned char, std::__1::allocator<unsigned char>>> const&, bool) const` | 138 | Complex |
| `ccFormula::Dump() const` | 155 | Complex |
| `ccFormula::PlanDraw(char const*, ccSet&, ccSet&, ccSet&, bool, bool)` | 718 | Complex |
| `ccFormula::IncrementCharge(double)` | 1 | Trivial/Inline |
| `ccFormula::IncrementRadical(double)` | 6 | Medium |
| `ccFormula::GetFormula(std::__1::vector<unsigned char, std::__1::allocator<unsigned char>>*) const` | 3 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccFormula::PlanDraw(char const*, ccSet&, ccSet&, ccSet&, bool, bool)`

- **符号原名**：`__ZN9ccFormula8PlanDrawEPKcR5ccSetS3_S3_bb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：718 行

```asm
000000000072c2bc	sub	sp, sp, #0x180
000000000072c2c0	stp	x28, x27, [sp, #0x120]
000000000072c2c4	stp	x26, x25, [sp, #0x130]
000000000072c2c8	stp	x24, x23, [sp, #0x140]
000000000072c2cc	stp	x22, x21, [sp, #0x150]
000000000072c2d0	stp	x20, x19, [sp, #0x160]
000000000072c2d4	stp	x29, x30, [sp, #0x170]
000000000072c2d8	add	x29, sp, #0x170
000000000072c2dc	mov	x22, x5
000000000072c2e0	mov	x23, x4
000000000072c2e4	mov	x19, x3
000000000072c2e8	mov	x20, x2
000000000072c2ec	str	x1, [sp, #0x28]
000000000072c2f0	mov	x1, x0
000000000072c2f4	sub	x0, x29, #0x70
000000000072c2f8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000072c2fc	ldursb	w8, [x29, #-0x59]
000000000072c300	tbnz	w8, #0x1f, 0x72c31c
000000000072c304	and	w24, w8, #0xff
000000000072c308	ldur	q0, [x29, #-0x70]
000000000072c30c	stur	q0, [x29, #-0x90]
000000000072c310	ldur	x8, [x29, #-0x60]
000000000072c314	stur	x8, [x29, #-0x80]
000000000072c318	b	0x72c32c
000000000072c31c	ldp	x1, x24, [x29, #-0x70]
000000000072c320	sub	x0, x29, #0x90
000000000072c324	mov	x2, x24
000000000072c328	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000072c32c	ldr	x0, [sp, #0x28]
000000000072c330	mov	x1, x24
000000000072c334	mov	w2, #0x0
000000000072c338	mov	w3, #0x1
000000000072c33c	bl	__ZN5ccSet6ResizeEibb
000000000072c340	mov	x0, x20
000000000072c344	mov	x1, x24
000000000072c348	mov	w2, #0x0
000000000072c34c	mov	w3, #0x1
000000000072c350	bl	__ZN5ccSet6ResizeEibb
000000000072c354	mov	x0, x19
000000000072c358	mov	x1, x24
000000000072c35c	mov	w2, #0x0
000000000072c360	mov	w3, #0x1
000000000072c364	bl	__ZN5ccSet6ResizeEibb
000000000072c368	ldr	x0, [sp, #0x28]
000000000072c36c	bl	__ZN5ccSet5clearEv
000000000072c370	mov	x0, x20
000000000072c374	bl	__ZN5ccSet5clearEv
000000000072c378	mov	x0, x19
000000000072c37c	bl	__ZN5ccSet5clearEv
000000000072c380	tbnz	w23, #0x0, 0x72c390
000000000072c384	tbnz	w22, #0x0, 0x72c390
000000000072c388	mov	w19, #0x0
000000000072c38c	b	0x72cd30
000000000072c390	str	x19, [sp, #0x18]
000000000072c394	add	x0, sp, #0x88
000000000072c398	mov	w1, #-0x1
000000000072c39c	bl	__ZN5ccSetC1Ei
000000000072c3a0	mov	w28, w24
000000000072c3a4	subs	w27, w24, #0x1
000000000072c3a8	b.lt	0x72cbfc
000000000072c3ac	stp	w23, w22, [sp, #0x8]
000000000072c3b0	str	x20, [sp, #0x20]
000000000072c3b4	mov	w25, #0x0
000000000072c3b8	sub	x22, x29, #0x90
000000000072c3bc	mov	w23, #0x1
000000000072c3c0	mov	x26, #0x2600
000000000072c3c4	movk	x26, #0x1, lsl #32
000000000072c3c8	ldursb	w8, [x29, #-0x79]
000000000072c3cc	ldur	x9, [x29, #-0x90]
000000000072c3d0	cmp	w8, #0x0
000000000072c3d4	csel	x8, x9, x22, lt
000000000072c3d8	ldrsb	w9, [x8, w25, sxtw]
000000000072c3dc	and	w8, w9, #0xff
000000000072c3e0	cmp	w9, #0x20
000000000072c3e4	b.le	0x72c480
000000000072c3e8	cmp	w8, #0x28
000000000072c3ec	b.eq	0x72c494
000000000072c3f0	cmp	w8, #0x7b
000000000072c3f4	b.eq	0x72c494
000000000072c3f8	cmp	w8, #0x5b
000000000072c3fc	b.eq	0x72c494
000000000072c400	sub	w8, w8, #0x30
000000000072c404	cmp	w8, #0x9
000000000072c408	b.hi	0x72c4a4
000000000072c40c	sxtw	x20, w25
000000000072c410	cbz	w25, 0x72c424
000000000072c414	sub	w1, w25, #0x1
000000000072c418	add	x0, sp, #0x88
000000000072c41c	bl	__ZNK5ccSet5IsMemEi
000000000072c420	cbz	w0, 0x72c5f0
000000000072c424	add	w21, w25, #0x1
000000000072c428	cmp	w21, w24
000000000072c42c	b.ge	0x72c4b4
000000000072c430	ldursb	w8, [x29, #-0x79]
000000000072c434	ldur	x9, [x29, #-0x90]
000000000072c438	sxtw	x19, w21
000000000072c43c	mov	x10, x27
000000000072c440	mov	x11, x19
000000000072c444	tbnz	w8, #0x1f, 0x72c45c
000000000072c448	ldrb	w12, [x22, x11]
000000000072c44c	sub	w13, w12, #0x30
000000000072c450	cmp	w13, #0xa
000000000072c454	b.lo	0x72c46c
000000000072c458	b	0x72c4bc
000000000072c45c	ldrb	w12, [x9, x11]
000000000072c460	sub	w13, w12, #0x30
000000000072c464	cmp	w13, #0x9
000000000072c468	b.hi	0x72c4bc
000000000072c46c	add	x11, x11, #0x1
000000000072c470	sub	w10, w10, #0x1
000000000072c474	cmp	w25, w10
000000000072c478	b.ne	0x72c444
000000000072c47c	b	0x72c4c8
000000000072c480	cmp	w8, #0x20
000000000072c484	lsl	x8, x23, x8
000000000072c488	and	x8, x8, x26
000000000072c48c	ccmp	x8, #0x0, #0x4, ls
000000000072c490	b.eq	0x72c4a4
000000000072c494	add	x0, sp, #0x88
000000000072c498	mov	x1, x25
000000000072c49c	mov	w2, #0x1
000000000072c4a0	bl	__ZN5ccSet6SetMemEib
000000000072c4a4	add	w25, w25, #0x1
000000000072c4a8	cmp	w25, w24
000000000072c4ac	b.lt	0x72c3c8
000000000072c4b0	b	0x72c6b8
000000000072c4b4	str	x20, [sp, #0x10]
000000000072c4b8	b	0x72c670
000000000072c4bc	sxtb	w8, w12
000000000072c4c0	cmp	w8, #0x20
000000000072c4c4	b.le	0x72c5d8
000000000072c4c8	str	x20, [sp, #0x10]
000000000072c4cc	mov	w20, #0x0
000000000072c4d0	ldurb	w8, [x29, #-0x79]
000000000072c4d4	ldur	x9, [x29, #-0x90]
000000000072c4d8	str	w27, [sp, #0x4]
000000000072c4dc	sxtb	w8, w8
000000000072c4e0	cmp	w8, #0x0
000000000072c4e4	csel	x8, x9, x22, lt
000000000072c4e8	ldrsb	w8, [x8, x19]
000000000072c4ec	and	x0, x8, #0xff
000000000072c4f0	tbnz	w8, #0x1f, 0x72c50c
000000000072c4f4	adrp	x8, 632 ; 0x9a4000
000000000072c4f8	ldr	x8, [x8, #0xf8] ; literal pool symbol address: __DefaultRuneLocale
000000000072c4fc	add	x8, x8, x0, lsl #2
000000000072c500	ldr	w8, [x8, #0x3c]
000000000072c504	and	w0, w8, #0x100
000000000072c508	b	0x72c514
000000000072c50c	mov	w1, #0x100
000000000072c510	bl	0x889364 ; symbol stub for: ___maskrune
000000000072c514	cbnz	w0, 0x72c568
000000000072c518	ldursb	w8, [x29, #-0x79]
000000000072c51c	ldur	x9, [x29, #-0x90]
000000000072c520	cmp	w8, #0x0
000000000072c524	csel	x10, x9, x22, lt
000000000072c528	ldrb	w10, [x10, x19]
000000000072c52c	cmp	w10, #0x28
000000000072c530	b.eq	0x72c568
000000000072c534	cmp	w10, #0x5b
000000000072c538	b.eq	0x72c568
000000000072c53c	cmp	w10, #0x7b
000000000072c540	b.eq	0x72c568
000000000072c544	tbnz	w20, #0x0, 0x72c560
000000000072c548	cmp	w10, #0x2d
000000000072c54c	cset	w20, ne
000000000072c550	add	x19, x19, #0x1
000000000072c554	sub	w27, w27, #0x1
000000000072c558	cmp	w25, w27
000000000072c55c	b.ne	0x72c4dc
000000000072c560	ldr	w27, [sp, #0x4]
000000000072c564	b	0x72c670
000000000072c568	ldr	w27, [sp, #0x4]
000000000072c56c	tbnz	w20, #0x0, 0x72c670
000000000072c570	ldr	x0, [sp, #0x20]
000000000072c574	mov	x1, x25
000000000072c578	mov	w2, #0x1
000000000072c57c	bl	__ZN5ccSet6SetMemEib
000000000072c580	cmp	w24, w21
000000000072c584	csel	w8, w24, w21, gt
000000000072c588	sub	w19, w8, #0x1
000000000072c58c	ldr	x8, [sp, #0x10]
000000000072c590	add	x20, x8, #0x1
000000000072c594	cmp	x20, x28
000000000072c598	b.ge	0x72c664
000000000072c59c	ldursb	w8, [x29, #-0x79]
000000000072c5a0	ldur	x9, [x29, #-0x90]
000000000072c5a4	cmp	w8, #0x0
000000000072c5a8	csel	x8, x9, x22, lt
000000000072c5ac	ldrb	w8, [x8, x20]
000000000072c5b0	sub	w8, w8, #0x30
000000000072c5b4	cmp	w8, #0x9
000000000072c5b8	b.hi	0x72c660
000000000072c5bc	add	w25, w25, #0x1
000000000072c5c0	add	x20, x20, #0x1
000000000072c5c4	ldr	x0, [sp, #0x20]
000000000072c5c8	mov	x1, x25
000000000072c5cc	mov	w2, #0x1
000000000072c5d0	bl	__ZN5ccSet6SetMemEib
000000000072c5d4	b	0x72c594
000000000072c5d8	mov	w8, w12
000000000072c5dc	cmp	w12, #0x20
000000000072c5e0	lsl	x8, x23, x8
000000000072c5e4	and	x8, x8, x26
000000000072c5e8	ccmp	x8, #0x0, #0x4, ls
000000000072c5ec	b.eq	0x72c4c8
000000000072c5f0	ldr	x0, [sp, #0x28]
000000000072c5f4	mov	x1, x25
000000000072c5f8	mov	w2, #0x1
000000000072c5fc	bl	__ZN5ccSet6SetMemEib
000000000072c600	add	w8, w25, #0x1
000000000072c604	cmp	w24, w8
000000000072c608	csinc	w8, w24, w25, gt
000000000072c60c	sub	w19, w8, #0x1
000000000072c610	add	x20, x20, #0x1
000000000072c614	cmp	x20, x28
000000000072c618	b.ge	0x72c658
000000000072c61c	ldursb	w8, [x29, #-0x79]
000000000072c620	ldur	x9, [x29, #-0x90]
000000000072c624	cmp	w8, #0x0
000000000072c628	csel	x8, x9, x22, lt
000000000072c62c	ldrb	w8, [x8, x20]
000000000072c630	sub	w8, w8, #0x30
000000000072c634	cmp	w8, #0x9
000000000072c638	b.hi	0x72c4a4
000000000072c63c	add	w25, w25, #0x1
000000000072c640	add	x20, x20, #0x1
000000000072c644	ldr	x0, [sp, #0x28]
000000000072c648	mov	x1, x25
000000000072c64c	mov	w2, #0x1
000000000072c650	bl	__ZN5ccSet6SetMemEib
000000000072c654	b	0x72c614
000000000072c658	mov	x25, x19
000000000072c65c	b	0x72c4a4
000000000072c660	mov	x19, x25
000000000072c664	sxtw	x8, w19
000000000072c668	str	x8, [sp, #0x10]
000000000072c66c	add	w21, w19, #0x1
000000000072c670	ldursb	w8, [x29, #-0x79]
000000000072c674	ldur	x9, [x29, #-0x90]
000000000072c678	cmp	w8, #0x0
000000000072c67c	csel	x8, x9, x22, lt
000000000072c680	cmp	w24, w21
000000000072c684	csel	w9, w24, w21, gt
000000000072c688	sub	w25, w9, #0x1
000000000072c68c	ldr	x9, [sp, #0x10]
000000000072c690	add	x9, x9, #0x1
000000000072c694	cmp	x9, x28
000000000072c698	b.ge	0x72c4a4
000000000072c69c	ldrb	w10, [x8, x9]
000000000072c6a0	sub	w10, w10, #0x30
; ... (truncated 468 instructions)
```

### `ccFormula::UseMol(ccMolecule const&, ccSet const*)`

- **符号原名**：`__ZN9ccFormula6UseMolERK10ccMoleculePK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：297 行

```asm
000000000072b37c	sub	sp, sp, #0xd0
000000000072b380	stp	d9, d8, [sp, #0x60]
000000000072b384	stp	x28, x27, [sp, #0x70]
000000000072b388	stp	x26, x25, [sp, #0x80]
000000000072b38c	stp	x24, x23, [sp, #0x90]
000000000072b390	stp	x22, x21, [sp, #0xa0]
000000000072b394	stp	x20, x19, [sp, #0xb0]
000000000072b398	stp	x29, x30, [sp, #0xc0]
000000000072b39c	add	x29, sp, #0xc0
000000000072b3a0	mov	x21, x2
000000000072b3a4	mov	x20, x1
000000000072b3a8	mov	x19, x0
000000000072b3ac	ldr	x8, [x0]
000000000072b3b0	ldr	x8, [x8, #0x10]
000000000072b3b4	blr	x8
000000000072b3b8	mov	x0, x20
000000000072b3bc	mov	w1, #0x10
000000000072b3c0	mov	w2, #0x10
000000000072b3c4	mov	w3, #0x0
000000000072b3c8	mov	x4, #0x0
000000000072b3cc	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000072b3d0	mov	x22, x0
000000000072b3d4	ldr	x8, [x20]
000000000072b3d8	ldr	x8, [x8, #0x130]
000000000072b3dc	mov	x0, x20
000000000072b3e0	blr	x8
000000000072b3e4	mov	x1, x0
000000000072b3e8	add	x0, sp, #0x8
000000000072b3ec	bl	__ZN5ccSetC1Ei
000000000072b3f0	mov	x0, x20
000000000072b3f4	bl	__ZNK10ccMolecule16HasStoichiometryEv
000000000072b3f8	mov	x23, x0
000000000072b3fc	str	x19, [sp]
000000000072b400	mov	x24, #0x0
000000000072b404	movi	d8, #0000000000000000
000000000072b408	mov	w28, #0x38
000000000072b40c	ldr	x8, [x20]
000000000072b410	ldr	x8, [x8, #0x130]
000000000072b414	mov	x0, x20
000000000072b418	blr	x8
000000000072b41c	cmp	x24, w0, sxtw
000000000072b420	b.ge	0x72b678
000000000072b424	cbz	x21, 0x72b438
000000000072b428	mov	x0, x21
000000000072b42c	mov	x1, x24
000000000072b430	bl	__ZNK5ccSet5IsMemEi
000000000072b434	cbz	w0, 0x72b624
000000000072b438	ldr	x8, [x20]
000000000072b43c	ldr	x8, [x8, #0x198]
000000000072b440	mov	x0, x20
000000000072b444	mov	x1, x24
000000000072b448	blr	x8
000000000072b44c	mov	x26, x0
000000000072b450	ldr	w25, [x0, #0x14]
000000000072b454	ldr	x8, [x0]
000000000072b458	ldr	x8, [x8, #0x28]
000000000072b45c	blr	x8
000000000072b460	cbz	w0, 0x72b474
000000000072b464	ldr	w8, [x26, #0x6c]
000000000072b468	cmn	w8, #0x1e7
000000000072b46c	ccmp	w8, #0x1, #0x0, ne
000000000072b470	b.lt	0x72b624
000000000072b474	ldr	x8, [x26]
000000000072b478	ldr	x8, [x8, #0x48]
000000000072b47c	mov	x0, x26
000000000072b480	blr	x8
000000000072b484	cbz	w0, 0x72b53c
000000000072b488	mov	x0, x20
000000000072b48c	bl	__ZNK10ccMolecule14GetValenceInfoEv
000000000072b490	bl	__ZNK5ccVal21GetIndeterminateAtomsEv
000000000072b494	mov	x1, x0
000000000072b498	add	x0, x26, #0x60
000000000072b49c	bl	__ZNK5ccSet10IntersectsERKS_
000000000072b4a0	tbnz	w0, #0x0, 0x72b5b0
000000000072b4a4	cbz	x22, 0x72b5b0
000000000072b4a8	ldr	x8, [x22, #0x38]
000000000072b4ac	mul	x9, x24, x28
000000000072b4b0	ldr	w9, [x8, x9]
000000000072b4b4	cmp	w9, #0x1
000000000072b4b8	b.lt	0x72b5b4
000000000072b4bc	mov	x27, #0x0
000000000072b4c0	madd	x8, x24, x28, x8
000000000072b4c4	ldr	x8, [x8, #0x30]
000000000072b4c8	ldr	w1, [x8, x27, lsl #2]
000000000072b4cc	ldr	x8, [x20]
000000000072b4d0	ldr	x8, [x8, #0x1a8]
000000000072b4d4	mov	x0, x20
000000000072b4d8	blr	x8
000000000072b4dc	ldr	w19, [x0, #0x1c]
000000000072b4e0	sub	w8, w19, #0x1
000000000072b4e4	cmp	w8, #0x3
000000000072b4e8	b.hi	0x72b520
000000000072b4ec	fmov	d0, #1.00000000
000000000072b4f0	cbz	w23, 0x72b518
000000000072b4f4	mov	x0, x20
000000000072b4f8	mov	w1, #0x20
000000000072b4fc	mov	w2, #0x10
000000000072b500	mov	w3, #0x0
000000000072b504	mov	x4, #0x0
000000000072b508	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000072b50c	bl	__ZNK5ccAdj11GetFragInfoEv
000000000072b510	mov	x1, x24
000000000072b514	bl	__ZNK10ccFragInfo21GetAtomsStoichiometryEi
000000000072b518	scvtf	d1, w19
000000000072b51c	fmadd	d8, d1, d0, d8
000000000072b520	add	x27, x27, #0x1
000000000072b524	ldr	x8, [x22, #0x38]
000000000072b528	mul	x9, x24, x28
000000000072b52c	ldrsw	x9, [x8, x9]
000000000072b530	cmp	x27, x9
000000000072b534	b.lt	0x72b4c0
000000000072b538	b	0x72b5b4
000000000072b53c	ldr	x8, [x26]
000000000072b540	ldr	x8, [x8, #0x38]
000000000072b544	mov	x0, x26
000000000072b548	blr	x8
000000000072b54c	cbz	w0, 0x72b5a0
000000000072b550	add	x0, x26, #0x60
000000000072b554	mov	w1, #0x1
000000000072b558	mov	w2, #0x1
000000000072b55c	bl	__ZNK20ccMoleculeOrReaction10GetFormulaEbb
000000000072b560	mov	x25, x0
000000000072b564	fmov	d0, #1.00000000
000000000072b568	cbz	w23, 0x72b590
000000000072b56c	mov	x0, x20
000000000072b570	mov	w1, #0x20
000000000072b574	mov	w2, #0x10
000000000072b578	mov	w3, #0x0
000000000072b57c	mov	x4, #0x0
000000000072b580	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000072b584	bl	__ZNK5ccAdj11GetFragInfoEv
000000000072b588	mov	x1, x24
000000000072b58c	bl	__ZNK10ccFragInfo21GetAtomsStoichiometryEi
000000000072b590	ldr	x0, [sp]
000000000072b594	mov	x1, x25
000000000072b598	bl	__ZN2cs19csFormulaProperties10AddFormulaERKS0_d
000000000072b59c	b	0x72b624
000000000072b5a0	sub	w8, w25, #0x80
000000000072b5a4	cmp	w8, #0x5a
000000000072b5a8	ccmp	x22, #0x0, #0x4, ls
000000000072b5ac	b.ne	0x72b62c
000000000072b5b0	cbz	x22, 0x72b5cc
000000000072b5b4	mov	x0, x20
000000000072b5b8	bl	__ZNK10ccMolecule14GetValenceInfoEv
000000000072b5bc	mov	x27, x0
000000000072b5c0	mov	x1, x24
000000000072b5c4	bl	__ZNK5ccVal27AtomHasIndeterminateValenceEi
000000000072b5c8	tbz	w0, #0x0, 0x72b5d4
000000000072b5cc	mov	w27, #0x0
000000000072b5d0	b	0x72b5e0
000000000072b5d4	ldr	x8, [x27, #0x60]
000000000072b5d8	ldrb	w8, [x8, x24]
000000000072b5dc	lsr	w27, w8, #4
000000000072b5e0	fmov	d0, #1.00000000
000000000072b5e4	cbz	w23, 0x72b60c
000000000072b5e8	mov	x0, x20
000000000072b5ec	mov	w1, #0x20
000000000072b5f0	mov	w2, #0x10
000000000072b5f4	mov	w3, #0x0
000000000072b5f8	mov	x4, #0x0
000000000072b5fc	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000072b600	bl	__ZNK5ccAdj11GetFragInfoEv
000000000072b604	mov	x1, x24
000000000072b608	bl	__ZNK10ccFragInfo21GetAtomsStoichiometryEi
000000000072b60c	ldp	w2, w3, [x26, #0x30]
000000000072b610	ldrh	w4, [x26, #0x38]
000000000072b614	ldr	x0, [sp]
000000000072b618	mov	x1, x25
000000000072b61c	mov	x5, x27
000000000072b620	bl	__ZN9ccFormula16DoOneAtomFromMolEdiiiii
000000000072b624	add	x24, x24, #0x1
000000000072b628	b	0x72b40c
000000000072b62c	add	x0, sp, #0x8
000000000072b630	mov	x1, x24
000000000072b634	mov	w2, #0x1
000000000072b638	bl	__ZN5ccSet6SetMemEib
000000000072b63c	fmov	d0, #1.00000000
000000000072b640	cbz	w23, 0x72b668
000000000072b644	mov	x0, x20
000000000072b648	mov	w1, #0x20
000000000072b64c	mov	w2, #0x10
000000000072b650	mov	w3, #0x0
000000000072b654	mov	x4, #0x0
000000000072b658	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000072b65c	bl	__ZNK5ccAdj11GetFragInfoEv
000000000072b660	mov	x1, x24
000000000072b664	bl	__ZNK10ccFragInfo21GetAtomsStoichiometryEi
000000000072b668	ldr	x0, [sp]
000000000072b66c	mov	x1, x25
000000000072b670	bl	__ZN9ccFormula12AddAminoAcidEid
000000000072b674	b	0x72b624
000000000072b678	fcmp	d8, #0.0
000000000072b67c	ldr	x19, [sp]
000000000072b680	b.eq	0x72b6b0
000000000072b684	fneg	d0, d8
000000000072b688	ldr	x8, [x19]
000000000072b68c	ldr	x8, [x8, #0x18]
000000000072b690	movi	d1, #0000000000000000
000000000072b694	movi	d2, #0000000000000000
000000000072b698	mov	x0, x19
000000000072b69c	mov	w1, #0x1
000000000072b6a0	mov	w2, #0x0
000000000072b6a4	mov	w3, #0x0
000000000072b6a8	mov	w4, #0x0
000000000072b6ac	blr	x8
000000000072b6b0	ldr	w8, [sp, #0x58]
000000000072b6b4	cmn	w8, #0x1
000000000072b6b8	b.eq	0x72b7ac
000000000072b6bc	ldr	x0, [x19, #0xe8]
000000000072b6c0	cbz	x0, 0x72b6d0
000000000072b6c4	ldr	x8, [x0]
000000000072b6c8	ldr	x8, [x8, #0x8]
000000000072b6cc	blr	x8
000000000072b6d0	str	xzr, [x19, #0xe8]
000000000072b6d4	mov	w0, #0x20
000000000072b6d8	bl	0x889298 ; symbol stub for: __Znwm
000000000072b6dc	mov	x21, x0
000000000072b6e0	add	x2, sp, #0x8
000000000072b6e4	mov	x1, x20
000000000072b6e8	bl	__ZN17ccProteinAnalyzerC1ERK10ccMoleculePK5ccSet
000000000072b6ec	str	x21, [x19, #0xe8]
000000000072b6f0	mov	x0, x21
000000000072b6f4	bl	__ZNK17ccProteinAnalyzer15GetMfCorrectionEv
000000000072b6f8	mov	x20, x0
000000000072b6fc	ldr	d0, [x0, #0x10]
000000000072b700	ldr	x8, [x19]
000000000072b704	ldr	x8, [x8, #0x18]
000000000072b708	movi	d1, #0000000000000000
000000000072b70c	movi	d2, #0000000000000000
000000000072b710	mov	x0, x19
000000000072b714	mov	w1, #0x7
000000000072b718	mov	w2, #0x0
000000000072b71c	mov	w3, #0x0
000000000072b720	mov	w4, #0x0
000000000072b724	blr	x8
000000000072b728	ldr	d0, [x20, #0x18]
000000000072b72c	ldr	x8, [x19]
000000000072b730	ldr	x8, [x8, #0x18]
000000000072b734	movi	d1, #0000000000000000
000000000072b738	movi	d2, #0000000000000000
000000000072b73c	mov	x0, x19
000000000072b740	mov	w1, #0x8
000000000072b744	mov	w2, #0x0
000000000072b748	mov	w3, #0x0
000000000072b74c	mov	w4, #0x0
000000000072b750	blr	x8
000000000072b754	ldr	d0, [x20]
000000000072b758	ldr	x8, [x19]
000000000072b75c	ldr	x8, [x8, #0x18]
000000000072b760	movi	d1, #0000000000000000
; ... (truncated 47 instructions)
```

### `ccFormula::AddAminoAcid(int, double)`

- **符号原名**：`__ZN9ccFormula12AddAminoAcidEid`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：188 行

```asm
000000000072ae20	stp	d9, d8, [sp, #-0x40]!
000000000072ae24	stp	x22, x21, [sp, #0x10]
000000000072ae28	stp	x20, x19, [sp, #0x20]
000000000072ae2c	stp	x29, x30, [sp, #0x30]
000000000072ae30	add	x29, sp, #0x30
000000000072ae34	fmov	d8, d0
000000000072ae38	mov	x20, x1
000000000072ae3c	mov	x19, x0
000000000072ae40	adrp	x8, 712 ; 0x9f2000
000000000072ae44	ldr	x8, [x8, #0x8e0]
000000000072ae48	cbnz	x8, 0x72b02c
000000000072ae4c	adrp	x0, 516 ; 0x92e000
000000000072ae50	add	x0, x0, #0x5a0 ; literal pool for: "Gly"
000000000072ae54	adrp	x1, 550 ; 0x950000
000000000072ae58	add	x1, x1, #0xfa5 ; literal pool for: "C2H5NO2"
000000000072ae5c	bl	__ZL17RegisterAminoAcidPKcS0_RKd
000000000072ae60	adrp	x0, 516 ; 0x92e000
000000000072ae64	add	x0, x0, #0x5a4 ; literal pool for: "Ala"
000000000072ae68	adrp	x1, 550 ; 0x950000
000000000072ae6c	add	x1, x1, #0xfad ; literal pool for: "C3H7NO2"
000000000072ae70	bl	__ZL17RegisterAminoAcidPKcS0_RKd
000000000072ae74	adrp	x0, 516 ; 0x92e000
000000000072ae78	add	x0, x0, #0x5a8 ; literal pool for: "Val"
000000000072ae7c	adrp	x1, 550 ; 0x950000
000000000072ae80	add	x1, x1, #0xfb5 ; literal pool for: "C5H11NO2"
000000000072ae84	bl	__ZL17RegisterAminoAcidPKcS0_RKd
000000000072ae88	adrp	x0, 516 ; 0x92e000
000000000072ae8c	add	x0, x0, #0x5ac ; literal pool for: "Leu"
000000000072ae90	adrp	x21, 550 ; 0x950000
000000000072ae94	add	x21, x21, #0xfbe ; literal pool for: "C6H13NO2"
000000000072ae98	mov	x1, x21
000000000072ae9c	bl	__ZL17RegisterAminoAcidPKcS0_RKd
000000000072aea0	adrp	x0, 516 ; 0x92e000
000000000072aea4	add	x0, x0, #0x5b0 ; literal pool for: "Ile"
000000000072aea8	mov	x1, x21
000000000072aeac	bl	__ZL17RegisterAminoAcidPKcS0_RKd
000000000072aeb0	adrp	x0, 493 ; 0x917000
000000000072aeb4	add	x0, x0, #0x90c ; literal pool for: "Ser"
000000000072aeb8	adrp	x1, 550 ; 0x950000
000000000072aebc	add	x1, x1, #0xfc7 ; literal pool for: "C3H7NO3"
000000000072aec0	bl	__ZL17RegisterAminoAcidPKcS0_RKd
000000000072aec4	adrp	x0, 516 ; 0x92e000
000000000072aec8	add	x0, x0, #0x5b4 ; literal pool for: "Thr"
000000000072aecc	adrp	x1, 550 ; 0x950000
000000000072aed0	add	x1, x1, #0xfcf ; literal pool for: "C4H9NO3"
000000000072aed4	bl	__ZL17RegisterAminoAcidPKcS0_RKd
000000000072aed8	adrp	x0, 516 ; 0x92e000
000000000072aedc	add	x0, x0, #0x5b8 ; literal pool for: "Asp"
000000000072aee0	adrp	x1, 550 ; 0x950000
000000000072aee4	add	x1, x1, #0xfd7 ; literal pool for: "C4H7NO4"
000000000072aee8	bl	__ZL17RegisterAminoAcidPKcS0_RKd
000000000072aeec	adrp	x0, 516 ; 0x92e000
000000000072aef0	add	x0, x0, #0x5bc ; literal pool for: "Asn"
000000000072aef4	adrp	x1, 550 ; 0x950000
000000000072aef8	add	x1, x1, #0xfdf ; literal pool for: "C4H8N2O3"
000000000072aefc	bl	__ZL17RegisterAminoAcidPKcS0_RKd
000000000072af00	adrp	x0, 516 ; 0x92e000
000000000072af04	add	x0, x0, #0x5c0 ; literal pool for: "Glu"
000000000072af08	adrp	x1, 550 ; 0x950000
000000000072af0c	add	x1, x1, #0xfe8 ; literal pool for: "C5H9NO4"
000000000072af10	bl	__ZL17RegisterAminoAcidPKcS0_RKd
000000000072af14	adrp	x0, 516 ; 0x92e000
000000000072af18	add	x0, x0, #0x5c4 ; literal pool for: "Gln"
000000000072af1c	adrp	x1, 550 ; 0x950000
000000000072af20	add	x1, x1, #0xff0 ; literal pool for: "C5H10N2O3"
000000000072af24	bl	__ZL17RegisterAminoAcidPKcS0_RKd
000000000072af28	adrp	x0, 516 ; 0x92e000
000000000072af2c	add	x0, x0, #0x5c8 ; literal pool for: "Lys"
000000000072af30	adrp	x1, 550 ; 0x950000
000000000072af34	add	x1, x1, #0xffa ; literal pool for: "C6H14N2O2"
000000000072af38	bl	__ZL17RegisterAminoAcidPKcS0_RKd
000000000072af3c	adrp	x0, 516 ; 0x92e000
000000000072af40	add	x0, x0, #0x5cc ; literal pool for: "Hyl"
000000000072af44	adrp	x1, 551 ; 0x951000
000000000072af48	add	x1, x1, #0x4 ; literal pool for: "C6H14N2O3"
000000000072af4c	bl	__ZL17RegisterAminoAcidPKcS0_RKd
000000000072af50	adrp	x0, 516 ; 0x92e000
000000000072af54	add	x0, x0, #0x5d0 ; literal pool for: "His"
000000000072af58	adrp	x1, 551 ; 0x951000
000000000072af5c	add	x1, x1, #0xe ; literal pool for: "C6H9N3O2"
000000000072af60	bl	__ZL17RegisterAminoAcidPKcS0_RKd
000000000072af64	adrp	x0, 516 ; 0x92e000
000000000072af68	add	x0, x0, #0x5d4 ; literal pool for: "Arg"
000000000072af6c	adrp	x1, 551 ; 0x951000
000000000072af70	add	x1, x1, #0x17 ; literal pool for: "C6H14N4O2"
000000000072af74	bl	__ZL17RegisterAminoAcidPKcS0_RKd
000000000072af78	adrp	x0, 516 ; 0x92e000
000000000072af7c	add	x0, x0, #0x5d8 ; literal pool for: "Phe"
000000000072af80	adrp	x1, 551 ; 0x951000
000000000072af84	add	x1, x1, #0x21 ; literal pool for: "C9H11NO2"
000000000072af88	bl	__ZL17RegisterAminoAcidPKcS0_RKd
000000000072af8c	adrp	x0, 516 ; 0x92e000
000000000072af90	add	x0, x0, #0x5dc ; literal pool for: "Tyr"
000000000072af94	adrp	x1, 551 ; 0x951000
000000000072af98	add	x1, x1, #0x2a ; literal pool for: "C9H11NO3"
000000000072af9c	bl	__ZL17RegisterAminoAcidPKcS0_RKd
000000000072afa0	adrp	x0, 516 ; 0x92e000
000000000072afa4	add	x0, x0, #0x5e0 ; literal pool for: "Trp"
000000000072afa8	adrp	x1, 551 ; 0x951000
000000000072afac	add	x1, x1, #0x33 ; literal pool for: "C11H12N2O2"
000000000072afb0	bl	__ZL17RegisterAminoAcidPKcS0_RKd
000000000072afb4	adrp	x0, 516 ; 0x92e000
000000000072afb8	add	x0, x0, #0x5e4 ; literal pool for: "Thy"
000000000072afbc	adrp	x1, 551 ; 0x951000
000000000072afc0	add	x1, x1, #0x3e ; literal pool for: "C15H11I4NO4"
000000000072afc4	bl	__ZL17RegisterAminoAcidPKcS0_RKd
000000000072afc8	adrp	x0, 516 ; 0x92e000
000000000072afcc	add	x0, x0, #0x5e8 ; literal pool for: "Cys"
000000000072afd0	adrp	x1, 551 ; 0x951000
000000000072afd4	add	x1, x1, #0x4a ; literal pool for: "C3H7NO2S"
000000000072afd8	bl	__ZL17RegisterAminoAcidPKcS0_RKd
000000000072afdc	adrp	x0, 516 ; 0x92e000
000000000072afe0	add	x0, x0, #0x5ec ; literal pool for: "Cst"
000000000072afe4	adrp	x1, 551 ; 0x951000
000000000072afe8	add	x1, x1, #0x53 ; literal pool for: "C6H12N2O4S2"
000000000072afec	bl	__ZL17RegisterAminoAcidPKcS0_RKd
000000000072aff0	adrp	x0, 516 ; 0x92e000
000000000072aff4	add	x0, x0, #0x5f0 ; literal pool for: "Met"
000000000072aff8	adrp	x1, 551 ; 0x951000
000000000072affc	add	x1, x1, #0x5f ; literal pool for: "C5H11NO2S"
000000000072b000	bl	__ZL17RegisterAminoAcidPKcS0_RKd
000000000072b004	adrp	x0, 515 ; 0x92e000
000000000072b008	add	x0, x0, #0x5f4 ; literal pool for: "Pro"
000000000072b00c	adrp	x1, 550 ; 0x951000
000000000072b010	add	x1, x1, #0x69 ; literal pool for: "C5H9NO2"
000000000072b014	bl	__ZL17RegisterAminoAcidPKcS0_RKd
000000000072b018	adrp	x0, 515 ; 0x92e000
000000000072b01c	add	x0, x0, #0x5f8 ; literal pool for: "Hyp"
000000000072b020	adrp	x1, 550 ; 0x951000
000000000072b024	add	x1, x1, #0x71 ; literal pool for: "C5H9NO3"
000000000072b028	bl	__ZL17RegisterAminoAcidPKcS0_RKd
000000000072b02c	adrp	x8, 711 ; 0x9f2000
000000000072b030	ldr	x8, [x8, #0x8d8]
000000000072b034	cbz	x8, 0x72b0fc
000000000072b038	adrp	x9, 711 ; 0x9f2000
000000000072b03c	add	x9, x9, #0x8d8
000000000072b040	mov	x21, x9
000000000072b044	ldr	w10, [x8, #0x20]
000000000072b048	add	x11, x8, #0x8
000000000072b04c	cmp	w10, w20
000000000072b050	csel	x10, x11, x8, lt
000000000072b054	csel	x21, x21, x8, lt
000000000072b058	ldr	x8, [x10]
000000000072b05c	cbnz	x8, 0x72b044
000000000072b060	cmp	x21, x9
000000000072b064	b.eq	0x72b0fc
000000000072b068	ldr	w8, [x21, #0x20]
000000000072b06c	cmp	w8, w20
000000000072b070	b.gt	0x72b0fc
000000000072b074	ldr	x8, [x19]
000000000072b078	ldr	x8, [x8, #0x18]
000000000072b07c	movi	d1, #0000000000000000
000000000072b080	movi	d2, #0000000000000000
000000000072b084	mov	x0, x19
000000000072b088	fmov	d0, d8
000000000072b08c	mov	x1, x20
000000000072b090	mov	w2, #0x0
000000000072b094	mov	w3, #0x0
000000000072b098	mov	w4, #0x0
000000000072b09c	blr	x8
000000000072b0a0	ldp	x8, x9, [x21, #0x28]
000000000072b0a4	cmp	x9, x8
000000000072b0a8	b.eq	0x72b0fc
000000000072b0ac	mov	x20, #0x0
000000000072b0b0	mov	x22, #0x0
000000000072b0b4	add	x8, x8, x20
000000000072b0b8	ldr	d0, [x8, #0x8]
000000000072b0bc	ldr	w1, [x8]
000000000072b0c0	ldr	x8, [x19]
000000000072b0c4	ldr	x8, [x8, #0x18]
000000000072b0c8	movi	d1, #0000000000000000
000000000072b0cc	movi	d2, #0000000000000000
000000000072b0d0	mov	x0, x19
000000000072b0d4	mov	w2, #0x0
000000000072b0d8	mov	w3, #0x0
000000000072b0dc	mov	w4, #0x0
000000000072b0e0	blr	x8
000000000072b0e4	add	x22, x22, #0x1
000000000072b0e8	ldp	x8, x9, [x21, #0x28]
000000000072b0ec	sub	x9, x9, x8
000000000072b0f0	add	x20, x20, #0x10
000000000072b0f4	cmp	x22, x9, asr #4
000000000072b0f8	b.lo	0x72b0b4
000000000072b0fc	ldp	x29, x30, [sp, #0x30]
000000000072b100	ldp	x20, x19, [sp, #0x20]
000000000072b104	ldp	x22, x21, [sp, #0x10]
000000000072b108	ldp	d9, d8, [sp], #0x40
000000000072b10c	ret
```

### `ccFormula::Dump() const`

- **符号原名**：`__ZNK9ccFormula4DumpEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：155 行

```asm
000000000072c050	sub	sp, sp, #0x60
000000000072c054	stp	x26, x25, [sp, #0x10]
000000000072c058	stp	x24, x23, [sp, #0x20]
000000000072c05c	stp	x22, x21, [sp, #0x30]
000000000072c060	stp	x20, x19, [sp, #0x40]
000000000072c064	stp	x29, x30, [sp, #0x50]
000000000072c068	add	x29, sp, #0x50
000000000072c06c	mov	x20, x0
000000000072c070	adrp	x19, 713 ; 0x9f5000
000000000072c074	add	x19, x19, #0x968
000000000072c078	adrp	x1, 548 ; 0x950000
000000000072c07c	add	x1, x1, #0xf10 ; literal pool for: "ccFormula = "
000000000072c080	mov	x0, x19
000000000072c084	bl	__ZN8ccOutputlsEPKc
000000000072c088	ldr	x25, [x20, #0x8]
000000000072c08c	add	x24, x20, #0x10
000000000072c090	cmp	x25, x24
000000000072c094	b.eq	0x72c12c
000000000072c098	adrp	x21, 713 ; 0x9f5000
000000000072c09c	add	x21, x21, #0x968
000000000072c0a0	adrp	x22, 494 ; 0x91a000
000000000072c0a4	add	x22, x22, #0x5df ; literal pool for: "("
000000000072c0a8	adrp	x23, 490 ; 0x916000
000000000072c0ac	add	x23, x23, #0x395 ; literal pool for: ")"
000000000072c0b0	ldr	w1, [x25, #0x34]
000000000072c0b4	cbz	w1, 0x72c0c0
000000000072c0b8	mov	x0, x21
000000000072c0bc	bl	__ZN8ccOutputlsEi
000000000072c0c0	ldr	x8, [x25, #0x28]
000000000072c0c4	ldr	x9, [x8, #0x38]!
000000000072c0c8	ldrsb	w10, [x8, #0x17]
000000000072c0cc	cmp	w10, #0x0
000000000072c0d0	csel	x1, x9, x8, lt
000000000072c0d4	mov	x0, x21
000000000072c0d8	bl	__ZN8ccOutputlsEPKc
000000000072c0dc	mov	x1, x22
000000000072c0e0	bl	__ZN8ccOutputlsEPKc
000000000072c0e4	ldr	d0, [x25, #0x38]
000000000072c0e8	bl	__ZN8ccOutputlsEd
000000000072c0ec	mov	x1, x23
000000000072c0f0	bl	__ZN8ccOutputlsEPKc
000000000072c0f4	ldr	x9, [x25, #0x8]
000000000072c0f8	cbz	x9, 0x72c10c
000000000072c0fc	mov	x8, x9
000000000072c100	ldr	x9, [x9]
000000000072c104	cbnz	x9, 0x72c0fc
000000000072c108	b	0x72c120
000000000072c10c	ldr	x8, [x25, #0x10]
000000000072c110	ldr	x9, [x8]
000000000072c114	cmp	x9, x25
000000000072c118	mov	x25, x8
000000000072c11c	b.ne	0x72c10c
000000000072c120	mov	x25, x8
000000000072c124	cmp	x8, x24
000000000072c128	b.ne	0x72c0b0
000000000072c12c	ldr	x25, [x20, #0x20]
000000000072c130	add	x24, x20, #0x28
000000000072c134	cmp	x25, x24
000000000072c138	b.eq	0x72c1c0
000000000072c13c	adrp	x21, 713 ; 0x9f5000
000000000072c140	add	x21, x21, #0x968
000000000072c144	adrp	x22, 494 ; 0x91a000
000000000072c148	add	x22, x22, #0x5df ; literal pool for: "("
000000000072c14c	adrp	x23, 490 ; 0x916000
000000000072c150	add	x23, x23, #0x395 ; literal pool for: ")"
000000000072c154	mov	x26, x25
000000000072c158	ldr	x8, [x26, #0x20]!
000000000072c15c	ldrsb	w9, [x26, #0x17]
000000000072c160	cmp	w9, #0x0
000000000072c164	csel	x1, x8, x26, lt
000000000072c168	mov	x0, x21
000000000072c16c	bl	__ZN8ccOutputlsEPKc
000000000072c170	mov	x1, x22
000000000072c174	bl	__ZN8ccOutputlsEPKc
000000000072c178	ldr	d0, [x26, #0x18]
000000000072c17c	bl	__ZN8ccOutputlsEd
000000000072c180	mov	x1, x23
000000000072c184	bl	__ZN8ccOutputlsEPKc
000000000072c188	ldur	x9, [x26, #-0x18]
000000000072c18c	cbz	x9, 0x72c1a0
000000000072c190	mov	x8, x9
000000000072c194	ldr	x9, [x9]
000000000072c198	cbnz	x9, 0x72c190
000000000072c19c	b	0x72c1b4
000000000072c1a0	ldr	x8, [x25, #0x10]
000000000072c1a4	ldr	x9, [x8]
000000000072c1a8	cmp	x9, x25
000000000072c1ac	mov	x25, x8
000000000072c1b0	b.ne	0x72c1a0
000000000072c1b4	mov	x25, x8
000000000072c1b8	cmp	x8, x24
000000000072c1bc	b.ne	0x72c154
000000000072c1c0	ldr	d0, [x20, #0x38]
000000000072c1c4	fcmp	d0, #0.0
000000000072c1c8	b.eq	0x72c1f4
000000000072c1cc	adrp	x0, 713 ; 0x9f5000
000000000072c1d0	add	x0, x0, #0x968
000000000072c1d4	adrp	x1, 548 ; 0x950000
000000000072c1d8	add	x1, x1, #0xf1d ; literal pool for: "(chrg = "
000000000072c1dc	bl	__ZN8ccOutputlsEPKc
000000000072c1e0	ldr	d0, [x20, #0x38]
000000000072c1e4	bl	__ZN8ccOutputlsEd
000000000072c1e8	adrp	x1, 490 ; 0x916000
000000000072c1ec	add	x1, x1, #0x395 ; literal pool for: ")"
000000000072c1f0	bl	__ZN8ccOutputlsEPKc
000000000072c1f4	ldr	d0, [x20, #0x40]
000000000072c1f8	fcmp	d0, #0.0
000000000072c1fc	b.eq	0x72c228
000000000072c200	adrp	x0, 713 ; 0x9f5000
000000000072c204	add	x0, x0, #0x968
000000000072c208	adrp	x1, 548 ; 0x950000
000000000072c20c	add	x1, x1, #0xf26 ; literal pool for: "(rad = "
000000000072c210	bl	__ZN8ccOutputlsEPKc
000000000072c214	ldr	d0, [x20, #0x40]
000000000072c218	bl	__ZN8ccOutputlsEd
000000000072c21c	adrp	x1, 490 ; 0x916000
000000000072c220	add	x1, x1, #0x395 ; literal pool for: ")"
000000000072c224	bl	__ZN8ccOutputlsEPKc
000000000072c228	ldr	w8, [x19, #0x74]
000000000072c22c	cbnz	w8, 0x72c28c
000000000072c230	mov	x8, x19
000000000072c234	ldr	x9, [x8, #0x78]!
000000000072c238	ldur	x9, [x9, #-0x18]
000000000072c23c	add	x0, x8, x9
000000000072c240	add	x8, sp, #0x8
000000000072c244	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000072c248	adrp	x1, 632 ; 0x9a4000
000000000072c24c	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000072c250	add	x0, sp, #0x8
000000000072c254	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000072c258	ldr	x8, [x0]
000000000072c25c	ldr	x8, [x8, #0x38]
000000000072c260	mov	w1, #0xa
000000000072c264	blr	x8
000000000072c268	mov	x20, x0
000000000072c26c	add	x0, sp, #0x8
000000000072c270	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000072c274	add	x19, x19, #0x78
000000000072c278	mov	x0, x19
000000000072c27c	mov	x1, x20
000000000072c280	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000072c284	mov	x0, x19
000000000072c288	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000072c28c	ldp	x29, x30, [sp, #0x50]
000000000072c290	ldp	x20, x19, [sp, #0x40]
000000000072c294	ldp	x22, x21, [sp, #0x30]
000000000072c298	ldp	x24, x23, [sp, #0x20]
000000000072c29c	ldp	x26, x25, [sp, #0x10]
000000000072c2a0	add	sp, sp, #0x60
000000000072c2a4	ret
000000000072c2a8	mov	x19, x0
000000000072c2ac	add	x0, sp, #0x8
000000000072c2b0	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000072c2b4	mov	x0, x19
000000000072c2b8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccFormula::DepositOneStepDiff(std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>> const&, std::__1::pair<std::__1::vector<unsigned char, std::__1::allocator<unsigned char>>, std::__1::vector<unsigned char, std::__1::allocator<unsigned char>>> const&, bool) const`

- **符号原名**：`__ZNK9ccFormula18DepositOneStepDiffERKNSt3__14pairINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES7_EERKNS1_INS0_6vectorIhNS5_IhEEEESD_EEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：138 行

```asm
000000000072be28	sub	sp, sp, #0x70
000000000072be2c	stp	x26, x25, [sp, #0x20]
000000000072be30	stp	x24, x23, [sp, #0x30]
000000000072be34	stp	x22, x21, [sp, #0x40]
000000000072be38	stp	x20, x19, [sp, #0x50]
000000000072be3c	stp	x29, x30, [sp, #0x60]
000000000072be40	add	x29, sp, #0x60
000000000072be44	mov	x20, x2
000000000072be48	mov	x21, x1
000000000072be4c	mov	x19, x0
000000000072be50	add	x8, x1, #0x18
000000000072be54	cmp	w3, #0x0
000000000072be58	mov	w9, #0x18
000000000072be5c	csel	x23, xzr, x9, ne
000000000072be60	csel	x22, x1, x8, ne
000000000072be64	ldrsb	w8, [x22, #0x17]
000000000072be68	tbnz	w8, #0x1f, 0x72be78
000000000072be6c	and	x8, x8, #0xff
000000000072be70	cbnz	x8, 0x72be80
000000000072be74	b	0x72c008
000000000072be78	ldr	x8, [x22, #0x8]
000000000072be7c	cbz	x8, 0x72c008
000000000072be80	add	x8, x20, #0x18
000000000072be84	cmp	w3, #0x0
000000000072be88	mov	w9, #0x18
000000000072be8c	csel	x25, xzr, x9, ne
000000000072be90	csel	x24, x20, x8, ne
000000000072be94	tbz	w3, #0x0, 0x72bf14
000000000072be98	adrp	x1, 549 ; 0x950000
000000000072be9c	add	x1, x1, #0xf0b ; literal pool for: " [+ "
000000000072bea0	add	x0, sp, #0x8
000000000072bea4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000072bea8	add	x1, sp, #0x8
000000000072beac	mov	x0, x19
000000000072beb0	bl	__ZNK9ccFormula27AppendPlainTextToRxnFormulaERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000072beb4	ldrsb	w8, [sp, #0x1f]
000000000072beb8	tbz	w8, #0x1f, 0x72bec4
000000000072bebc	ldr	x0, [sp, #0x8]
000000000072bec0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000072bec4	ldr	x0, [x19, #0xd8]
000000000072bec8	ldrb	w8, [x22, #0x17]
000000000072becc	sxtb	w9, w8
000000000072bed0	ldr	x10, [x21, x23]
000000000072bed4	ldr	x11, [x22, #0x8]
000000000072bed8	cmp	w9, #0x0
000000000072bedc	csel	x1, x10, x22, lt
000000000072bee0	csel	x2, x11, x8, lt
000000000072bee4	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000072bee8	ldr	x20, [x20, x25]
000000000072beec	ldr	x21, [x24, #0x8]
000000000072bef0	ldr	x8, [x19, #0xe0]
000000000072bef4	str	x8, [sp, #0x8]
000000000072bef8	cmp	x20, x21
000000000072befc	b.eq	0x72bf90
000000000072bf00	add	x0, sp, #0x8
000000000072bf04	mov	x1, x20
000000000072bf08	bl	__ZNSt3__120back_insert_iteratorINS_6vectorIhNS_9allocatorIhEEEEEaSB8ue170006ERKh
000000000072bf0c	add	x20, x20, #0x1
000000000072bf10	b	0x72bef8
000000000072bf14	adrp	x1, 498 ; 0x91d000
000000000072bf18	add	x1, x1, #0x84e ; literal pool for: " ["
000000000072bf1c	add	x0, sp, #0x8
000000000072bf20	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000072bf24	add	x1, sp, #0x8
000000000072bf28	mov	x0, x19
000000000072bf2c	bl	__ZNK9ccFormula27AppendPlainTextToRxnFormulaERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000072bf30	ldrsb	w8, [sp, #0x1f]
000000000072bf34	tbz	w8, #0x1f, 0x72bf40
000000000072bf38	ldr	x0, [sp, #0x8]
000000000072bf3c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000072bf40	ldr	x0, [x19, #0xd8]
000000000072bf44	ldrb	w8, [x22, #0x17]
000000000072bf48	sxtb	w9, w8
000000000072bf4c	ldr	x10, [x21, x23]
000000000072bf50	ldr	x11, [x22, #0x8]
000000000072bf54	cmp	w9, #0x0
000000000072bf58	csel	x1, x10, x22, lt
000000000072bf5c	csel	x2, x11, x8, lt
000000000072bf60	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000072bf64	ldr	x20, [x20, x25]
000000000072bf68	ldr	x21, [x24, #0x8]
000000000072bf6c	ldr	x8, [x19, #0xe0]
000000000072bf70	str	x8, [sp, #0x8]
000000000072bf74	cmp	x20, x21
000000000072bf78	b.eq	0x72bfb0
000000000072bf7c	add	x0, sp, #0x8
000000000072bf80	mov	x1, x20
000000000072bf84	bl	__ZNSt3__120back_insert_iteratorINS_6vectorIhNS_9allocatorIhEEEEEaSB8ue170006ERKh
000000000072bf88	add	x20, x20, #0x1
000000000072bf8c	b	0x72bf74
000000000072bf90	adrp	x1, 492 ; 0x917000
000000000072bf94	add	x1, x1, #0x851 ; literal pool for: "] "
000000000072bf98	add	x0, sp, #0x8
000000000072bf9c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000072bfa0	add	x1, sp, #0x8
000000000072bfa4	mov	x0, x19
000000000072bfa8	bl	__ZNK9ccFormula27AppendPlainTextToRxnFormulaERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000072bfac	b	0x72bfcc
000000000072bfb0	adrp	x1, 549 ; 0x950000
000000000072bfb4	add	x1, x1, #0xf06 ; literal pool for: " +] "
000000000072bfb8	add	x0, sp, #0x8
000000000072bfbc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000072bfc0	add	x1, sp, #0x8
000000000072bfc4	mov	x0, x19
000000000072bfc8	bl	__ZNK9ccFormula27AppendPlainTextToRxnFormulaERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000072bfcc	ldrsb	w8, [sp, #0x1f]
000000000072bfd0	tbz	w8, #0x1f, 0x72bfdc
000000000072bfd4	ldr	x0, [sp, #0x8]
000000000072bfd8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000072bfdc	adrp	x1, 490 ; 0x915000
000000000072bfe0	add	x1, x1, #0x6c1 ; literal pool for: " "
000000000072bfe4	add	x0, sp, #0x8
000000000072bfe8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000072bfec	add	x1, sp, #0x8
000000000072bff0	mov	x0, x19
000000000072bff4	bl	__ZNK9ccFormula27AppendPlainTextToRxnFormulaERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000072bff8	ldrsb	w8, [sp, #0x1f]
000000000072bffc	tbz	w8, #0x1f, 0x72c008
000000000072c000	ldr	x0, [sp, #0x8]
000000000072c004	bl	0x889280 ; symbol stub for: __ZdlPv
000000000072c008	ldp	x29, x30, [sp, #0x60]
000000000072c00c	ldp	x20, x19, [sp, #0x50]
000000000072c010	ldp	x22, x21, [sp, #0x40]
000000000072c014	ldp	x24, x23, [sp, #0x30]
000000000072c018	ldp	x26, x25, [sp, #0x20]
000000000072c01c	add	sp, sp, #0x70
000000000072c020	ret
000000000072c024	b	0x72c034
000000000072c028	b	0x72c034
000000000072c02c	b	0x72c034
000000000072c030	b	0x72c034
000000000072c034	mov	x19, x0
000000000072c038	ldrsb	w8, [sp, #0x1f]
000000000072c03c	tbz	w8, #0x1f, 0x72c048
000000000072c040	ldr	x0, [sp, #0x8]
000000000072c044	bl	0x889280 ; symbol stub for: __ZdlPv
000000000072c048	mov	x0, x19
000000000072c04c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccFormula::Cleanup(char) const`

- **符号原名**：`__ZNK9ccFormula7CleanupEc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：62 行

```asm
000000000072bd30	stp	x26, x25, [sp, #-0x50]!
000000000072bd34	stp	x24, x23, [sp, #0x10]
000000000072bd38	stp	x22, x21, [sp, #0x20]
000000000072bd3c	stp	x20, x19, [sp, #0x30]
000000000072bd40	stp	x29, x30, [sp, #0x40]
000000000072bd44	add	x29, sp, #0x40
000000000072bd48	mov	x19, x0
000000000072bd4c	ldr	x20, [x0, #0xd8]
000000000072bd50	ldrsb	w8, [x20, #0x17]
000000000072bd54	tbnz	w8, #0x1f, 0x72bd60
000000000072bd58	and	x9, x8, #0xff
000000000072bd5c	b	0x72bd64
000000000072bd60	ldr	x9, [x20, #0x8]
000000000072bd64	subs	x21, x9, #0x1
000000000072bd68	b.eq	0x72be10
000000000072bd6c	and	w23, w1, #0xff
000000000072bd70	mov	x9, x20
000000000072bd74	tbz	w8, #0x7, 0x72bd7c
000000000072bd78	ldr	x9, [x20]
000000000072bd7c	ldrb	w9, [x9, x21]
000000000072bd80	cmp	w9, w23
000000000072bd84	b.ne	0x72be08
000000000072bd88	mvn	x24, x21
000000000072bd8c	ldrsb	w8, [x20, #0x17]
000000000072bd90	mov	x9, x20
000000000072bd94	tbz	w8, #0x1f, 0x72bd9c
000000000072bd98	ldr	x9, [x20]
000000000072bd9c	add	x9, x9, x21
000000000072bda0	ldurb	w9, [x9, #-0x1]
000000000072bda4	cmp	w9, w23
000000000072bda8	b.ne	0x72be08
000000000072bdac	sub	x25, x21, #0x1
000000000072bdb0	mov	x0, x20
000000000072bdb4	mov	x1, x21
000000000072bdb8	mov	w2, #0x1
000000000072bdbc	bl	0x888cc8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm
000000000072bdc0	ldr	x26, [x19, #0xe0]
000000000072bdc4	cbz	x26, 0x72bdf8
000000000072bdc8	ldp	x8, x9, [x26]
000000000072bdcc	add	x21, x8, x21
000000000072bdd0	add	x1, x21, #0x1
000000000072bdd4	sub	x8, x9, x8
000000000072bdd8	add	x22, x24, x8
000000000072bddc	cmp	x1, x9
000000000072bde0	b.eq	0x72bdf0
000000000072bde4	mov	x0, x21
000000000072bde8	mov	x2, x22
000000000072bdec	bl	0x889694 ; symbol stub for: _memmove
000000000072bdf0	add	x8, x21, x22
000000000072bdf4	str	x8, [x26, #0x8]
000000000072bdf8	add	x24, x24, #0x1
000000000072bdfc	mov	x21, x25
000000000072be00	cbnz	x25, 0x72bd8c
000000000072be04	b	0x72be10
000000000072be08	subs	x21, x21, #0x1
000000000072be0c	b.ne	0x72bd70
000000000072be10	ldp	x29, x30, [sp, #0x40]
000000000072be14	ldp	x20, x19, [sp, #0x30]
000000000072be18	ldp	x22, x21, [sp, #0x20]
000000000072be1c	ldp	x24, x23, [sp, #0x10]
000000000072be20	ldp	x26, x25, [sp], #0x50
000000000072be24	ret
```

### `ccFormula::IncrementAtom(double, int, double, double, int, int, bool)`

- **符号原名**：`__ZN9ccFormula13IncrementAtomEdiddiib`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：59 行

```asm
000000000072b9f4	stp	d11, d10, [sp, #-0x50]!
000000000072b9f8	stp	d9, d8, [sp, #0x10]
000000000072b9fc	stp	x22, x21, [sp, #0x20]
000000000072ba00	stp	x20, x19, [sp, #0x30]
000000000072ba04	stp	x29, x30, [sp, #0x40]
000000000072ba08	add	x29, sp, #0x40
000000000072ba0c	mov	x19, x4
000000000072ba10	mov	x20, x3
000000000072ba14	mov	x21, x2
000000000072ba18	fmov	d8, d2
000000000072ba1c	fmov	d9, d1
000000000072ba20	fmov	d10, d0
000000000072ba24	mov	x22, x0
000000000072ba28	sub	w8, w1, #0x1
000000000072ba2c	cmp	w8, #0x75
000000000072ba30	b.hi	0x72ba68
000000000072ba34	mov	x0, x22
000000000072ba38	fmov	d0, d10
000000000072ba3c	fmov	d1, d9
000000000072ba40	fmov	d2, d8
000000000072ba44	mov	x2, x21
000000000072ba48	mov	x3, x20
000000000072ba4c	mov	x4, x19
000000000072ba50	ldp	x29, x30, [sp, #0x40]
000000000072ba54	ldp	x20, x19, [sp, #0x30]
000000000072ba58	ldp	x22, x21, [sp, #0x20]
000000000072ba5c	ldp	d9, d8, [sp, #0x10]
000000000072ba60	ldp	d11, d10, [sp], #0x50
000000000072ba64	b	__ZN2cs19csFormulaProperties13IncrementAtomEdiddiib
000000000072ba68	sub	w8, w1, #0x80
000000000072ba6c	cmp	w8, #0x5b
000000000072ba70	b.lo	0x72ba9c
000000000072ba74	sub	w8, w1, #0xdc
000000000072ba78	cmp	w8, #0x9
000000000072ba7c	b.ls	0x72ba9c
000000000072ba80	mov	w0, #0x0
000000000072ba84	ldp	x29, x30, [sp, #0x40]
000000000072ba88	ldp	x20, x19, [sp, #0x30]
000000000072ba8c	ldp	x22, x21, [sp, #0x20]
000000000072ba90	ldp	d9, d8, [sp, #0x10]
000000000072ba94	ldp	d11, d10, [sp], #0x50
000000000072ba98	ret
000000000072ba9c	adrp	x0, 714 ; 0x9f5000
000000000072baa0	add	x0, x0, #0x780
000000000072baa4	bl	__ZNK15ccPeriodicTable9GetSymbolEi
000000000072baa8	mov	x1, x0
000000000072baac	mov	x0, x22
000000000072bab0	fmov	d0, d10
000000000072bab4	fmov	d1, d9
000000000072bab8	fmov	d2, d8
000000000072babc	mov	x2, x21
000000000072bac0	mov	x3, x20
000000000072bac4	mov	x4, x19
000000000072bac8	ldp	x29, x30, [sp, #0x40]
000000000072bacc	ldp	x20, x19, [sp, #0x30]
000000000072bad0	ldp	x22, x21, [sp, #0x20]
000000000072bad4	ldp	d9, d8, [sp, #0x10]
000000000072bad8	ldp	d11, d10, [sp], #0x50
000000000072badc	b	__ZN2cs19csFormulaProperties13IncrementAtomEdRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEddiib
```

### `ccFormula::DoOneAtomFromMol(double, int, int, int, int, int)`

- **符号原名**：`__ZN9ccFormula16DoOneAtomFromMolEdiiiii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：57 行

```asm
000000000072bae0	stp	d9, d8, [sp, #-0x40]!
000000000072bae4	stp	x22, x21, [sp, #0x10]
000000000072bae8	stp	x20, x19, [sp, #0x20]
000000000072baec	stp	x29, x30, [sp, #0x30]
000000000072baf0	add	x29, sp, #0x30
000000000072baf4	mov	x20, x3
000000000072baf8	mov	x21, x2
000000000072bafc	fmov	d8, d0
000000000072bb00	mov	x19, x0
000000000072bb04	cmp	w1, #0xe6
000000000072bb08	b.eq	0x72bb4c
000000000072bb0c	cmp	w1, #0xe8
000000000072bb10	b.eq	0x72bb4c
000000000072bb14	sub	w8, w1, #0xe1
000000000072bb18	sub	w9, w1, #0xdf
000000000072bb1c	cmp	w8, #0x2
000000000072bb20	csel	w2, w9, w4, lo
000000000072bb24	csinc	w1, w1, wzr, hs
000000000072bb28	ldr	x8, [x19]
000000000072bb2c	ldr	x8, [x8, #0x18]
000000000072bb30	movi	d1, #0000000000000000
000000000072bb34	movi	d2, #0000000000000000
000000000072bb38	mov	x0, x19
000000000072bb3c	fmov	d0, d8
000000000072bb40	mov	x3, x5
000000000072bb44	mov	w4, #0x0
000000000072bb48	blr	x8
000000000072bb4c	sub	w8, w21, #0xffe
000000000072bb50	cmp	w8, #0x2
000000000072bb54	b.lo	0x72bb6c
000000000072bb58	cbz	w21, 0x72bb6c
000000000072bb5c	scvtf	d0, w21
000000000072bb60	fmul	d0, d0, d8
000000000072bb64	mov	x0, x19
000000000072bb68	bl	__ZN2cs19csFormulaProperties15IncrementChargeEd
000000000072bb6c	cbz	w20, 0x72bbb0
000000000072bb70	cmp	w20, #0x1
000000000072bb74	fmov	d0, #2.00000000
000000000072bb78	fmov	d1, #1.00000000
000000000072bb7c	fcsel	d0, d1, d0, eq
000000000072bb80	fmul	d0, d0, d8
000000000072bb84	ldr	d1, [x19, #0x40]
000000000072bb88	fadd	d0, d0, d1
000000000072bb8c	str	d0, [x19, #0x40]
000000000072bb90	ldr	x8, [x19]
000000000072bb94	ldr	x1, [x8, #0x50]
000000000072bb98	mov	x0, x19
000000000072bb9c	ldp	x29, x30, [sp, #0x30]
000000000072bba0	ldp	x20, x19, [sp, #0x20]
000000000072bba4	ldp	x22, x21, [sp, #0x10]
000000000072bba8	ldp	d9, d8, [sp], #0x40
000000000072bbac	br	x1
000000000072bbb0	ldp	x29, x30, [sp, #0x30]
000000000072bbb4	ldp	x20, x19, [sp, #0x20]
000000000072bbb8	ldp	x22, x21, [sp, #0x10]
000000000072bbbc	ldp	d9, d8, [sp], #0x40
000000000072bbc0	ret
```

### `ccFormula::GetCount(int, int) const`

- **符号原名**：`__ZNK9ccFormula8GetCountEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：49 行

```asm
000000000072b930	sub	sp, sp, #0x50
000000000072b934	stp	d9, d8, [sp, #0x20]
000000000072b938	stp	x20, x19, [sp, #0x30]
000000000072b93c	stp	x29, x30, [sp, #0x40]
000000000072b940	add	x29, sp, #0x40
000000000072b944	mov	x19, x0
000000000072b948	sub	w8, w1, #0x1
000000000072b94c	cmp	w8, #0x75
000000000072b950	b.hi	0x72b96c
000000000072b954	mov	x0, x19
000000000072b958	ldp	x29, x30, [sp, #0x40]
000000000072b95c	ldp	x20, x19, [sp, #0x30]
000000000072b960	ldp	d9, d8, [sp, #0x20]
000000000072b964	add	sp, sp, #0x50
000000000072b968	b	__ZNK2cs19csFormulaProperties8GetCountEii
000000000072b96c	adrp	x0, 714 ; 0x9f5000
000000000072b970	add	x0, x0, #0x780
000000000072b974	bl	__ZNK15ccPeriodicTable9GetSymbolEi
000000000072b978	ldrsb	w8, [x0, #0x17]
000000000072b97c	tbnz	w8, #0x1f, 0x72b994
000000000072b980	ldr	q0, [x0]
000000000072b984	ldr	x8, [x0, #0x10]
000000000072b988	str	x8, [sp, #0x10]
000000000072b98c	str	q0, [sp]
000000000072b990	b	0x72b9a0
000000000072b994	ldp	x1, x2, [x0]
000000000072b998	mov	x0, sp
000000000072b99c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000072b9a0	mov	x1, sp
000000000072b9a4	mov	x0, x19
000000000072b9a8	bl	__ZNK2cs19csFormulaProperties8GetCountERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
000000000072b9ac	fmov	d8, d0
000000000072b9b0	ldrsb	w8, [sp, #0x17]
000000000072b9b4	tbz	w8, #0x1f, 0x72b9c0
000000000072b9b8	ldr	x0, [sp]
000000000072b9bc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000072b9c0	fmov	d0, d8
000000000072b9c4	ldp	x29, x30, [sp, #0x40]
000000000072b9c8	ldp	x20, x19, [sp, #0x30]
000000000072b9cc	ldp	d9, d8, [sp, #0x20]
000000000072b9d0	add	sp, sp, #0x50
000000000072b9d4	ret
000000000072b9d8	mov	x19, x0
000000000072b9dc	ldrsb	w8, [sp, #0x17]
000000000072b9e0	tbz	w8, #0x1f, 0x72b9ec
000000000072b9e4	ldr	x0, [sp]
000000000072b9e8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000072b9ec	mov	x0, x19
000000000072b9f0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccFormula::Init()`

- **符号原名**：`__ZN9ccFormula4InitEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：39 行

```asm
000000000072b16c	stp	x20, x19, [sp, #-0x20]!
000000000072b170	stp	x29, x30, [sp, #0x10]
000000000072b174	add	x29, sp, #0x10
000000000072b178	mov	x19, x0
000000000072b17c	ldr	x0, [x0, #0xe8]
000000000072b180	cbz	x0, 0x72b190
000000000072b184	ldr	x8, [x0]
000000000072b188	ldr	x8, [x8, #0x8]
000000000072b18c	blr	x8
000000000072b190	str	xzr, [x19, #0xe8]
000000000072b194	ldrb	w8, [x19, #0xd0]
000000000072b198	cmp	w8, #0x1
000000000072b19c	b.eq	0x72b1b0
000000000072b1a0	ldr	x8, [x19]
000000000072b1a4	ldr	x8, [x8, #0x50]
000000000072b1a8	mov	x0, x19
000000000072b1ac	blr	x8
000000000072b1b0	mov	w20, #0x1
000000000072b1b4	strb	w20, [x19, #0xd0]
000000000072b1b8	ldrb	w8, [x19, #0xd1]
000000000072b1bc	cmp	w8, #0x1
000000000072b1c0	b.eq	0x72b1d4
000000000072b1c4	ldr	x8, [x19]
000000000072b1c8	ldr	x8, [x8, #0x50]
000000000072b1cc	mov	x0, x19
000000000072b1d0	blr	x8
000000000072b1d4	strb	w20, [x19, #0xd1]
000000000072b1d8	ldrb	w8, [x19, #0xd2]
000000000072b1dc	cmp	w8, #0x1
000000000072b1e0	b.eq	0x72b1f4
000000000072b1e4	ldr	x8, [x19]
000000000072b1e8	ldr	x8, [x8, #0x50]
000000000072b1ec	mov	x0, x19
000000000072b1f0	blr	x8
000000000072b1f4	mov	w8, #0x1
000000000072b1f8	strb	w8, [x19, #0xd2]
000000000072b1fc	ldp	x29, x30, [sp, #0x10]
000000000072b200	ldp	x20, x19, [sp], #0x20
000000000072b204	ret
```

### `ccFormula::operator=(ccFormula const&)`

- **符号原名**：`__ZN9ccFormulaaSERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
000000000072b270	stp	x22, x21, [sp, #-0x30]!
000000000072b274	stp	x20, x19, [sp, #0x10]
000000000072b278	stp	x29, x30, [sp, #0x20]
000000000072b27c	add	x29, sp, #0x20
000000000072b280	mov	x20, x1
000000000072b284	mov	x19, x0
000000000072b288	bl	__ZN2cs19csFormulaPropertiesaSERKS0_
000000000072b28c	ldr	x0, [x19, #0xe8]
000000000072b290	cbz	x0, 0x72b2a0
000000000072b294	ldr	x8, [x0]
000000000072b298	ldr	x8, [x8, #0x8]
000000000072b29c	blr	x8
000000000072b2a0	str	xzr, [x19, #0xe8]
000000000072b2a4	add	x0, x19, #0xd8
000000000072b2a8	bl	__Z13DeleteAndNullINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEEvRPT_
000000000072b2ac	add	x0, x19, #0xe0
000000000072b2b0	bl	__Z13DeleteAndNullINSt3__16vectorIhNS0_9allocatorIhEEEEEvRPT_
000000000072b2b4	ldr	x20, [x20, #0xe8]
000000000072b2b8	cbz	x20, 0x72b2d4
000000000072b2bc	mov	w0, #0x20
000000000072b2c0	bl	0x889298 ; symbol stub for: __Znwm
000000000072b2c4	mov	x21, x0
000000000072b2c8	mov	x1, x20
000000000072b2cc	bl	__ZN17ccProteinAnalyzerC1ERKS_
000000000072b2d0	str	x21, [x19, #0xe8]
000000000072b2d4	mov	x0, x19
000000000072b2d8	ldp	x29, x30, [sp, #0x20]
000000000072b2dc	ldp	x20, x19, [sp, #0x10]
000000000072b2e0	ldp	x22, x21, [sp], #0x30
000000000072b2e4	ret
000000000072b2e8	mov	x19, x0
000000000072b2ec	mov	x0, x21
000000000072b2f0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000072b2f4	mov	x0, x19
000000000072b2f8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccFormula::AppendPlainTextToRxnFormula(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK9ccFormula27AppendPlainTextToRxnFormulaERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：34 行

```asm
000000000072bca8	sub	sp, sp, #0x30
000000000072bcac	stp	x20, x19, [sp, #0x10]
000000000072bcb0	stp	x29, x30, [sp, #0x20]
000000000072bcb4	add	x29, sp, #0x20
000000000072bcb8	mov	x19, x0
000000000072bcbc	ldr	x0, [x0, #0xd8]
000000000072bcc0	ldrb	w8, [x1, #0x17]
000000000072bcc4	sxtb	w9, w8
000000000072bcc8	ldp	x10, x11, [x1]
000000000072bccc	cmp	w9, #0x0
000000000072bcd0	csel	x1, x10, x1, lt
000000000072bcd4	csel	x2, x11, x8, lt
000000000072bcd8	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000072bcdc	ldp	x8, x0, [x19, #0xd8]
000000000072bce0	ldrsb	w9, [x8, #0x17]
000000000072bce4	tbnz	w9, #0x1f, 0x72bcf0
000000000072bce8	and	x8, x9, #0xff
000000000072bcec	b	0x72bcf4
000000000072bcf0	ldr	x8, [x8, #0x8]
000000000072bcf4	strb	wzr, [sp, #0xf]
000000000072bcf8	ldp	x9, x10, [x0]
000000000072bcfc	sub	x10, x10, x9
000000000072bd00	subs	x1, x8, x10
000000000072bd04	b.ls	0x72bd14
000000000072bd08	add	x2, sp, #0xf
000000000072bd0c	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEE8__appendEmRKh
000000000072bd10	b	0x72bd20
000000000072bd14	b.hs	0x72bd20
000000000072bd18	add	x8, x9, x8
000000000072bd1c	str	x8, [x0, #0x8]
000000000072bd20	ldp	x29, x30, [sp, #0x20]
000000000072bd24	ldp	x20, x19, [sp, #0x10]
000000000072bd28	add	sp, sp, #0x30
000000000072bd2c	ret
```

### `ccFormula::ccFormula(ccMolecule const&, ccSet const*)`

- **符号原名**：`__ZN9ccFormulaC2ERK10ccMoleculePK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：31 行

```asm
000000000072b300	stp	x22, x21, [sp, #-0x30]!
000000000072b304	stp	x20, x19, [sp, #0x10]
000000000072b308	stp	x29, x30, [sp, #0x20]
000000000072b30c	add	x29, sp, #0x20
000000000072b310	mov	x20, x2
000000000072b314	mov	x21, x1
000000000072b318	mov	x19, x0
000000000072b31c	mov	x1, #0x0
000000000072b320	mov	x2, #0x0
000000000072b324	mov	x3, #0x0
000000000072b328	bl	__ZN2cs19csFormulaPropertiesC2EPKcS2_S2_
000000000072b32c	adrp	x8, 684 ; 0x9d7000
000000000072b330	add	x8, x8, #0x4b8
000000000072b334	str	x8, [x0]
000000000072b338	stp	xzr, xzr, [x0, #0xe0]
000000000072b33c	str	xzr, [x0, #0xd8]
000000000072b340	bl	__ZN9ccFormula4InitEv
000000000072b344	mov	x0, x19
000000000072b348	mov	x1, x21
000000000072b34c	mov	x2, x20
000000000072b350	bl	__ZN9ccFormula6UseMolERK10ccMoleculePK5ccSet
000000000072b354	mov	x0, x19
000000000072b358	ldp	x29, x30, [sp, #0x20]
000000000072b35c	ldp	x20, x19, [sp, #0x10]
000000000072b360	ldp	x22, x21, [sp], #0x30
000000000072b364	ret
000000000072b368	mov	x20, x0
000000000072b36c	mov	x0, x19
000000000072b370	bl	__ZN2cs19csFormulaPropertiesD2Ev
000000000072b374	mov	x0, x20
000000000072b378	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccFormula::ConvertToOldFormat()`

- **符号原名**：`__ZN9ccFormula18ConvertToOldFormatEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：31 行

```asm
000000000072bbc4	stp	d9, d8, [sp, #-0x30]!
000000000072bbc8	stp	x20, x19, [sp, #0x10]
000000000072bbcc	stp	x29, x30, [sp, #0x20]
000000000072bbd0	add	x29, sp, #0x20
000000000072bbd4	mov	x19, x0
000000000072bbd8	ldr	x8, [x0]
000000000072bbdc	ldr	x8, [x8, #0x48]
000000000072bbe0	mov	w1, #0x1
000000000072bbe4	mov	w2, #0x2
000000000072bbe8	blr	x8
000000000072bbec	fneg	d8, d0
000000000072bbf0	ldr	x8, [x19]
000000000072bbf4	ldr	x8, [x8, #0x48]
000000000072bbf8	mov	x0, x19
000000000072bbfc	mov	w1, #0x1
000000000072bc00	mov	w2, #0x3
000000000072bc04	blr	x8
000000000072bc08	fsub	d0, d8, d0
000000000072bc0c	ldr	x8, [x19]
000000000072bc10	ldr	x5, [x8, #0x18]
000000000072bc14	movi	d1, #0000000000000000
000000000072bc18	movi	d2, #0000000000000000
000000000072bc1c	mov	x0, x19
000000000072bc20	mov	w1, #0x1
000000000072bc24	mov	w2, #0x0
000000000072bc28	mov	w3, #0x0
000000000072bc2c	mov	w4, #0x0
000000000072bc30	ldp	x29, x30, [sp, #0x20]
000000000072bc34	ldp	x20, x19, [sp, #0x10]
000000000072bc38	ldp	d9, d8, [sp], #0x30
000000000072bc3c	br	x5
```

### `ccFormula::ccFormula(ccFormula const&)`

- **符号原名**：`__ZN9ccFormulaC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
000000000072b20c	stp	x20, x19, [sp, #-0x20]!
000000000072b210	stp	x29, x30, [sp, #0x10]
000000000072b214	add	x29, sp, #0x10
000000000072b218	mov	x20, x1
000000000072b21c	mov	x19, x0
000000000072b220	mov	x1, #0x0
000000000072b224	mov	x2, #0x0
000000000072b228	mov	x3, #0x0
000000000072b22c	bl	__ZN2cs19csFormulaPropertiesC2EPKcS2_S2_
000000000072b230	adrp	x8, 684 ; 0x9d7000
000000000072b234	add	x8, x8, #0x4b8
000000000072b238	str	x8, [x0]
000000000072b23c	stp	xzr, xzr, [x0, #0xe0]
000000000072b240	str	xzr, [x0, #0xd8]
000000000072b244	mov	x1, x20
000000000072b248	bl	__ZN9ccFormulaaSERKS_
000000000072b24c	mov	x0, x19
000000000072b250	ldp	x29, x30, [sp, #0x10]
000000000072b254	ldp	x20, x19, [sp], #0x20
000000000072b258	ret
000000000072b25c	mov	x20, x0
000000000072b260	mov	x0, x19
000000000072b264	bl	__ZN2cs19csFormulaPropertiesD2Ev
000000000072b268	mov	x0, x20
000000000072b26c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccFormula::~ccFormula()`

- **符号原名**：`__ZN9ccFormulaD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
000000000072b824	stp	x20, x19, [sp, #-0x20]!
000000000072b828	stp	x29, x30, [sp, #0x10]
000000000072b82c	add	x29, sp, #0x10
000000000072b830	mov	x19, x0
000000000072b834	adrp	x8, 684 ; 0x9d7000
000000000072b838	add	x8, x8, #0x4b8
000000000072b83c	mov	x20, x0
000000000072b840	str	x8, [x20], #0xe0
000000000072b844	add	x0, x0, #0xd8
000000000072b848	bl	__Z13DeleteAndNullINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEEvRPT_
000000000072b84c	mov	x0, x20
000000000072b850	bl	__Z13DeleteAndNullINSt3__16vectorIhNS0_9allocatorIhEEEEEvRPT_
000000000072b854	mov	x0, x19
000000000072b858	bl	__ZN2cs19csFormulaProperties10InvalidateEv
000000000072b85c	ldr	x0, [x19, #0xe8]
000000000072b860	cbz	x0, 0x72b870
000000000072b864	ldr	x8, [x0]
000000000072b868	ldr	x8, [x8, #0x8]
000000000072b86c	blr	x8
000000000072b870	str	xzr, [x19, #0xe8]
000000000072b874	mov	x0, x19
000000000072b878	ldp	x29, x30, [sp, #0x10]
000000000072b87c	ldp	x20, x19, [sp], #0x20
000000000072b880	b	__ZN2cs19csFormulaPropertiesD2Ev
000000000072b884	bl	___clang_call_terminate
```

### `ccFormula::GetFormula(bool, std::__1::vector<unsigned char, std::__1::allocator<unsigned char>>*) const`

- **符号原名**：`__ZNK9ccFormula10GetFormulaEbPNSt3__16vectorIhNS0_9allocatorIhEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
000000000072bc40	stp	x20, x19, [sp, #-0x20]!
000000000072bc44	stp	x29, x30, [sp, #0x10]
000000000072bc48	add	x29, sp, #0x10
000000000072bc4c	mov	x19, x0
000000000072bc50	cbz	w1, 0x72bc90
000000000072bc54	ldr	x0, [x19, #0xd8]
000000000072bc58	cbz	x0, 0x72bc90
000000000072bc5c	cbz	x2, 0x72bc84
000000000072bc60	ldr	x8, [x19, #0xe0]
000000000072bc64	cmp	x8, x2
000000000072bc68	b.eq	0x72bc84
000000000072bc6c	ldp	x1, x8, [x8]
000000000072bc70	sub	x3, x8, x1
000000000072bc74	mov	x0, x2
000000000072bc78	mov	x2, x8
000000000072bc7c	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEE18__assign_with_sizeB8ue170006IPhS5_EEvT_T0_l
000000000072bc80	ldr	x0, [x19, #0xd8]
000000000072bc84	ldp	x29, x30, [sp, #0x10]
000000000072bc88	ldp	x20, x19, [sp], #0x20
000000000072bc8c	ret
000000000072bc90	mov	x0, x19
000000000072bc94	mov	x1, x2
000000000072bc98	ldp	x29, x30, [sp, #0x10]
000000000072bc9c	ldp	x20, x19, [sp], #0x20
000000000072bca0	b	__ZNK2cs19csFormulaProperties10GetFormulaEPNSt3__16vectorIhNS1_9allocatorIhEEEE
```

### `ccFormula::ccFormula()`

- **符号原名**：`__ZN9ccFormulaC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
000000000072b110	stp	x20, x19, [sp, #-0x20]!
000000000072b114	stp	x29, x30, [sp, #0x10]
000000000072b118	add	x29, sp, #0x10
000000000072b11c	mov	x19, x0
000000000072b120	mov	x1, #0x0
000000000072b124	mov	x2, #0x0
000000000072b128	mov	x3, #0x0
000000000072b12c	bl	__ZN2cs19csFormulaPropertiesC2EPKcS2_S2_
000000000072b130	adrp	x8, 684 ; 0x9d7000
000000000072b134	add	x8, x8, #0x4b8
000000000072b138	str	x8, [x0]
000000000072b13c	stp	xzr, xzr, [x0, #0xe0]
000000000072b140	str	xzr, [x0, #0xd8]
000000000072b144	bl	__ZN9ccFormula4InitEv
000000000072b148	mov	x0, x19
000000000072b14c	ldp	x29, x30, [sp, #0x10]
000000000072b150	ldp	x20, x19, [sp], #0x20
000000000072b154	ret
000000000072b158	mov	x20, x0
000000000072b15c	mov	x0, x19
000000000072b160	bl	__ZN2cs19csFormulaPropertiesD2Ev
000000000072b164	mov	x0, x20
000000000072b168	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccFormula::Clear()`

- **符号原名**：`__ZN9ccFormula5ClearEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
000000000072b8a0	stp	x20, x19, [sp, #-0x20]!
000000000072b8a4	stp	x29, x30, [sp, #0x10]
000000000072b8a8	add	x29, sp, #0x10
000000000072b8ac	mov	x19, x0
000000000072b8b0	bl	__ZN2cs19csFormulaProperties5ClearEv
000000000072b8b4	ldr	x0, [x19, #0xe8]
000000000072b8b8	cbz	x0, 0x72b8c8
000000000072b8bc	ldr	x8, [x0]
000000000072b8c0	ldr	x8, [x8, #0x8]
000000000072b8c4	blr	x8
000000000072b8c8	str	xzr, [x19, #0xe8]
000000000072b8cc	add	x0, x19, #0xd8
000000000072b8d0	bl	__Z13DeleteAndNullINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEEvRPT_
000000000072b8d4	add	x0, x19, #0xe0
000000000072b8d8	ldp	x29, x30, [sp, #0x10]
000000000072b8dc	ldp	x20, x19, [sp], #0x20
000000000072b8e0	b	__Z13DeleteAndNullINSt3__16vectorIhNS0_9allocatorIhEEEEEvRPT_
```

### `ccFormula::Invalidate()`

- **符号原名**：`__ZN9ccFormula10InvalidateEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
000000000072b8e4	stp	x20, x19, [sp, #-0x20]!
000000000072b8e8	stp	x29, x30, [sp, #0x10]
000000000072b8ec	add	x29, sp, #0x10
000000000072b8f0	mov	x19, x0
000000000072b8f4	add	x0, x0, #0xd8
000000000072b8f8	bl	__Z13DeleteAndNullINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEEvRPT_
000000000072b8fc	add	x0, x19, #0xe0
000000000072b900	bl	__Z13DeleteAndNullINSt3__16vectorIhNS0_9allocatorIhEEEEEvRPT_
000000000072b904	mov	x0, x19
000000000072b908	ldp	x29, x30, [sp, #0x10]
000000000072b90c	ldp	x20, x19, [sp], #0x20
000000000072b910	b	__ZN2cs19csFormulaProperties10InvalidateEv
```

### `ccFormula::IncrementRadical(double)`

- **符号原名**：`__ZN9ccFormula16IncrementRadicalEd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：6 行

```asm
000000000072f7a0	ldr	d1, [x0, #0x40]
000000000072f7a4	fadd	d0, d1, d0
000000000072f7a8	str	d0, [x0, #0x40]
000000000072f7ac	ldr	x8, [x0]
000000000072f7b0	ldr	x1, [x8, #0x50]
000000000072f7b4	br	x1
```

### `ccFormula::~ccFormula()`

- **符号原名**：`__ZN9ccFormulaD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000072b88c	stp	x29, x30, [sp, #-0x10]!
000000000072b890	mov	x29, sp
000000000072b894	bl	__ZN9ccFormulaD2Ev
000000000072b898	ldp	x29, x30, [sp], #0x10
000000000072b89c	b	0x889280 ; symbol stub for: __ZdlPv
```


# 类反汇编规范：`cceMonomerTemplateTyper`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：12

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `cceMonomerTemplateTyper::GetInstance()` | 36 | Complex |
| `cceMonomerTemplateTyper::~cceMonomerTemplateTyper()` | 1 | Trivial/Inline |
| `cceMonomerTemplateTyper::AddQueryData(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>)` | 125 | Complex |
| `cceMonomerTemplateTyper::ReplaceTargetAttachmentPointsWithSurrogateTyperAtom(ccMolecule&)` | 36 | Complex |
| `cceMonomerTemplateTyper::cceMonomerTemplateTyper()` | 894 | Complex |
| `cceMonomerTemplateTyper::cceMonomerTemplateTyper()` | 1 | Trivial/Inline |
| `cceMonomerTemplateTyper::DeduceTopologyAndStereoTypePeptide(cceMonomerTemplate const&, TemplateTopologyType&, TemplateStereoType&) const` | 814 | Complex |
| `cceMonomerTemplateTyper::IsMatch(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, boost::shared_ptr<ccMolecule const> const&, boost::shared_ptr<ccScreen const> const&) const` | 17 | Medium |
| `cceMonomerTemplateTyper::IsMatch(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, boost::shared_ptr<ccMolecule const> const&) const` | 18 | Medium |
| `cceMonomerTemplateTyper::DeduceTopologyAndStereoType(cceMonomerTemplate const&, TemplateTopologyType&, TemplateStereoType&) const` | 28 | Medium |
| `cceMonomerTemplateTyper::QueryData::IsMatch(boost::shared_ptr<ccMolecule const> const&, boost::shared_ptr<ccScreen const> const&)` | 26 | Medium |
| `cceMonomerTemplateTyper::QueryData::IsMatch(boost::shared_ptr<ccMolecule const> const&)` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `cceMonomerTemplateTyper::cceMonomerTemplateTyper()`

- **符号原名**：`__ZN23cceMonomerTemplateTyperC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：894 行

```asm
00000000006f857c	stp	x28, x27, [sp, #-0x30]!
00000000006f8580	stp	x20, x19, [sp, #0x10]
00000000006f8584	stp	x29, x30, [sp, #0x20]
00000000006f8588	add	x29, sp, #0x20
00000000006f858c	sub	sp, sp, #0x540
00000000006f8590	mov	x19, x0
00000000006f8594	strb	wzr, [x0]
00000000006f8598	str	xzr, [x0, #0x8]
00000000006f859c	mov	w8, #0x3f800000
00000000006f85a0	str	w8, [x0, #0x10]
00000000006f85a4	movi.2d	v0, #0000000000000000
00000000006f85a8	stur	q0, [x0, #0x18]
00000000006f85ac	stur	q0, [x0, #0x28]
00000000006f85b0	str	xzr, [x0, #0x38]
00000000006f85b4	adrp	x1, 599 ; 0x94f000
00000000006f85b8	add	x1, x1, #0xa5b ; literal pool for: "peptideAlpha"
00000000006f85bc	sub	x0, x29, #0x38
00000000006f85c0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006f85c4	adrp	x1, 599 ; 0x94f000
00000000006f85c8	add	x1, x1, #0xa68 ; literal pool for: "[M][#7,#16]C([R])C([M])=O"
00000000006f85cc	sub	x0, x29, #0x50
00000000006f85d0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006f85d4	sub	x1, x29, #0x38
00000000006f85d8	sub	x2, x29, #0x50
00000000006f85dc	mov	x0, x19
00000000006f85e0	bl	__ZN23cceMonomerTemplateTyper12AddQueryDataENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES6_
00000000006f85e4	ldursb	w8, [x29, #-0x39]
00000000006f85e8	tbz	w8, #0x1f, 0x6f85f4
00000000006f85ec	ldur	x0, [x29, #-0x50]
00000000006f85f0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f85f4	ldursb	w8, [x29, #-0x21]
00000000006f85f8	tbz	w8, #0x1f, 0x6f8604
00000000006f85fc	ldur	x0, [x29, #-0x38]
00000000006f8600	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f8604	adrp	x1, 599 ; 0x94f000
00000000006f8608	add	x1, x1, #0xa82 ; literal pool for: "peptideAlpha-L"
00000000006f860c	sub	x0, x29, #0x68
00000000006f8610	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006f8614	adrp	x1, 599 ; 0x94f000
00000000006f8618	add	x1, x1, #0xa91 ; literal pool for: "[M][#7,#16][C@@](C([M])=O)([H])[A]"
00000000006f861c	sub	x0, x29, #0x80
00000000006f8620	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006f8624	sub	x1, x29, #0x68
00000000006f8628	sub	x2, x29, #0x80
00000000006f862c	mov	x0, x19
00000000006f8630	bl	__ZN23cceMonomerTemplateTyper12AddQueryDataENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES6_
00000000006f8634	ldursb	w8, [x29, #-0x69]
00000000006f8638	tbz	w8, #0x1f, 0x6f8644
00000000006f863c	ldur	x0, [x29, #-0x80]
00000000006f8640	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f8644	ldursb	w8, [x29, #-0x51]
00000000006f8648	tbz	w8, #0x1f, 0x6f8654
00000000006f864c	ldur	x0, [x29, #-0x68]
00000000006f8650	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f8654	adrp	x1, 599 ; 0x94f000
00000000006f8658	add	x1, x1, #0xab4 ; literal pool for: "peptideAlpha-D"
00000000006f865c	sub	x0, x29, #0x98
00000000006f8660	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006f8664	adrp	x1, 599 ; 0x94f000
00000000006f8668	add	x1, x1, #0xac3 ; literal pool for: "[M][#7,#16][C@](C([M])=O)([H])[A]"
00000000006f866c	sub	x0, x29, #0xb0
00000000006f8670	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006f8674	sub	x1, x29, #0x98
00000000006f8678	sub	x2, x29, #0xb0
00000000006f867c	mov	x0, x19
00000000006f8680	bl	__ZN23cceMonomerTemplateTyper12AddQueryDataENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES6_
00000000006f8684	ldursb	w8, [x29, #-0x99]
00000000006f8688	tbz	w8, #0x1f, 0x6f8694
00000000006f868c	ldur	x0, [x29, #-0xb0]
00000000006f8690	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f8694	ldursb	w8, [x29, #-0x81]
00000000006f8698	tbz	w8, #0x1f, 0x6f86a4
00000000006f869c	ldur	x0, [x29, #-0x98]
00000000006f86a0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f86a4	adrp	x1, 599 ; 0x94f000
00000000006f86a8	add	x1, x1, #0xae5 ; literal pool for: "peptideAlphaN"
00000000006f86ac	sub	x0, x29, #0xc8
00000000006f86b0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006f86b4	adrp	x1, 599 ; 0x94f000
00000000006f86b8	add	x1, x1, #0xaf3 ; literal pool for: "[M][#7,#16]C([R])C([R])=O"
00000000006f86bc	sub	x0, x29, #0xe0
00000000006f86c0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006f86c4	sub	x1, x29, #0xc8
00000000006f86c8	sub	x2, x29, #0xe0
00000000006f86cc	mov	x0, x19
00000000006f86d0	bl	__ZN23cceMonomerTemplateTyper12AddQueryDataENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES6_
00000000006f86d4	ldursb	w8, [x29, #-0xc9]
00000000006f86d8	tbz	w8, #0x1f, 0x6f86e4
00000000006f86dc	ldur	x0, [x29, #-0xe0]
00000000006f86e0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f86e4	ldursb	w8, [x29, #-0xb1]
00000000006f86e8	tbz	w8, #0x1f, 0x6f86f4
00000000006f86ec	ldur	x0, [x29, #-0xc8]
00000000006f86f0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f86f4	adrp	x1, 599 ; 0x94f000
00000000006f86f8	add	x1, x1, #0xb0d ; literal pool for: "peptideAlphaN-L"
00000000006f86fc	sub	x0, x29, #0xf8
00000000006f8700	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006f8704	adrp	x1, 599 ; 0x94f000
00000000006f8708	add	x1, x1, #0xb1d ; literal pool for: "[M][#7,#16][C@@](C([R])=O)([H])[A]"
00000000006f870c	add	x0, sp, #0x450
00000000006f8710	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006f8714	sub	x1, x29, #0xf8
00000000006f8718	add	x2, sp, #0x450
00000000006f871c	mov	x0, x19
00000000006f8720	bl	__ZN23cceMonomerTemplateTyper12AddQueryDataENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES6_
00000000006f8724	ldrsb	w8, [sp, #0x467]
00000000006f8728	tbz	w8, #0x1f, 0x6f8734
00000000006f872c	ldr	x0, [sp, #0x450]
00000000006f8730	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f8734	ldursb	w8, [x29, #-0xe1]
00000000006f8738	tbz	w8, #0x1f, 0x6f8744
00000000006f873c	ldur	x0, [x29, #-0xf8]
00000000006f8740	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f8744	adrp	x1, 599 ; 0x94f000
00000000006f8748	add	x1, x1, #0xb40 ; literal pool for: "peptideAlphaN-D"
00000000006f874c	add	x0, sp, #0x438
00000000006f8750	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006f8754	adrp	x1, 599 ; 0x94f000
00000000006f8758	add	x1, x1, #0xb50 ; literal pool for: "[M][#7,#16][C@](C([R])=O)([H])[A]"
00000000006f875c	add	x0, sp, #0x420
00000000006f8760	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006f8764	add	x1, sp, #0x438
00000000006f8768	add	x2, sp, #0x420
00000000006f876c	mov	x0, x19
00000000006f8770	bl	__ZN23cceMonomerTemplateTyper12AddQueryDataENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES6_
00000000006f8774	ldrsb	w8, [sp, #0x437]
00000000006f8778	tbz	w8, #0x1f, 0x6f8784
00000000006f877c	ldr	x0, [sp, #0x420]
00000000006f8780	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f8784	ldrsb	w8, [sp, #0x44f]
00000000006f8788	tbz	w8, #0x1f, 0x6f8794
00000000006f878c	ldr	x0, [sp, #0x438]
00000000006f8790	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f8794	adrp	x1, 599 ; 0x94f000
00000000006f8798	add	x1, x1, #0xb72 ; literal pool for: "peptideAlphaC"
00000000006f879c	add	x0, sp, #0x408
00000000006f87a0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006f87a4	adrp	x1, 599 ; 0x94f000
00000000006f87a8	add	x1, x1, #0xb80 ; literal pool for: "[R][#7,#16]C([R])C([M])=O"
00000000006f87ac	add	x0, sp, #0x3f0
00000000006f87b0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006f87b4	add	x1, sp, #0x408
00000000006f87b8	add	x2, sp, #0x3f0
00000000006f87bc	mov	x0, x19
00000000006f87c0	bl	__ZN23cceMonomerTemplateTyper12AddQueryDataENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES6_
00000000006f87c4	ldrsb	w8, [sp, #0x407]
00000000006f87c8	tbz	w8, #0x1f, 0x6f87d4
00000000006f87cc	ldr	x0, [sp, #0x3f0]
00000000006f87d0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f87d4	ldrsb	w8, [sp, #0x41f]
00000000006f87d8	tbz	w8, #0x1f, 0x6f87e4
00000000006f87dc	ldr	x0, [sp, #0x408]
00000000006f87e0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f87e4	adrp	x1, 599 ; 0x94f000
00000000006f87e8	add	x1, x1, #0xb9a ; literal pool for: "peptideAlphaC-L"
00000000006f87ec	add	x0, sp, #0x3d8
00000000006f87f0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006f87f4	adrp	x1, 599 ; 0x94f000
00000000006f87f8	add	x1, x1, #0xbaa ; literal pool for: "[R][#7,#16][C@@](C([M])=O)([H])[A]"
00000000006f87fc	add	x0, sp, #0x3c0
00000000006f8800	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006f8804	add	x1, sp, #0x3d8
00000000006f8808	add	x2, sp, #0x3c0
00000000006f880c	mov	x0, x19
00000000006f8810	bl	__ZN23cceMonomerTemplateTyper12AddQueryDataENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES6_
00000000006f8814	ldrsb	w8, [sp, #0x3d7]
00000000006f8818	tbz	w8, #0x1f, 0x6f8824
00000000006f881c	ldr	x0, [sp, #0x3c0]
00000000006f8820	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f8824	ldrsb	w8, [sp, #0x3ef]
00000000006f8828	tbz	w8, #0x1f, 0x6f8834
00000000006f882c	ldr	x0, [sp, #0x3d8]
00000000006f8830	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f8834	adrp	x1, 599 ; 0x94f000
00000000006f8838	add	x1, x1, #0xbcd ; literal pool for: "peptideAlphaC-D"
00000000006f883c	add	x0, sp, #0x3a8
00000000006f8840	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006f8844	adrp	x1, 599 ; 0x94f000
00000000006f8848	add	x1, x1, #0xbdd ; literal pool for: "[R][#7,#16][C@](C([M])=O)([H])[A]"
00000000006f884c	add	x0, sp, #0x390
00000000006f8850	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006f8854	add	x1, sp, #0x3a8
00000000006f8858	add	x2, sp, #0x390
00000000006f885c	mov	x0, x19
00000000006f8860	bl	__ZN23cceMonomerTemplateTyper12AddQueryDataENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES6_
00000000006f8864	ldrsb	w8, [sp, #0x3a7]
00000000006f8868	tbz	w8, #0x1f, 0x6f8874
00000000006f886c	ldr	x0, [sp, #0x390]
00000000006f8870	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f8874	ldrsb	w8, [sp, #0x3bf]
00000000006f8878	tbz	w8, #0x1f, 0x6f8884
00000000006f887c	ldr	x0, [sp, #0x3a8]
00000000006f8880	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f8884	adrp	x1, 599 ; 0x94f000
00000000006f8888	add	x1, x1, #0xbff ; literal pool for: "peptideBeta"
00000000006f888c	add	x0, sp, #0x378
00000000006f8890	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006f8894	adrp	x1, 599 ; 0x94f000
00000000006f8898	add	x1, x1, #0xc0b ; literal pool for: "[M][#7,#16]C([R])C([R])C([M])=O"
00000000006f889c	add	x0, sp, #0x360
00000000006f88a0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006f88a4	add	x1, sp, #0x378
00000000006f88a8	add	x2, sp, #0x360
00000000006f88ac	mov	x0, x19
00000000006f88b0	bl	__ZN23cceMonomerTemplateTyper12AddQueryDataENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES6_
00000000006f88b4	ldrsb	w8, [sp, #0x377]
00000000006f88b8	tbz	w8, #0x1f, 0x6f88c4
00000000006f88bc	ldr	x0, [sp, #0x360]
00000000006f88c0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f88c4	ldrsb	w8, [sp, #0x38f]
00000000006f88c8	tbz	w8, #0x1f, 0x6f88d4
00000000006f88cc	ldr	x0, [sp, #0x378]
00000000006f88d0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f88d4	adrp	x1, 599 ; 0x94f000
00000000006f88d8	add	x1, x1, #0xc2b ; literal pool for: "peptideBeta-L"
00000000006f88dc	add	x0, sp, #0x348
00000000006f88e0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006f88e4	adrp	x1, 599 ; 0x94f000
00000000006f88e8	add	x1, x1, #0xc39 ; literal pool for: "[M][#7,#16][C@](C(C([M])=O)[R])([H])[A]"
00000000006f88ec	add	x0, sp, #0x330
00000000006f88f0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006f88f4	add	x1, sp, #0x348
00000000006f88f8	add	x2, sp, #0x330
00000000006f88fc	mov	x0, x19
00000000006f8900	bl	__ZN23cceMonomerTemplateTyper12AddQueryDataENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES6_
00000000006f8904	ldrsb	w8, [sp, #0x347]
00000000006f8908	tbz	w8, #0x1f, 0x6f8914
00000000006f890c	ldr	x0, [sp, #0x330]
00000000006f8910	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f8914	ldrsb	w8, [sp, #0x35f]
00000000006f8918	tbz	w8, #0x1f, 0x6f8924
00000000006f891c	ldr	x0, [sp, #0x348]
00000000006f8920	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f8924	adrp	x1, 599 ; 0x94f000
00000000006f8928	add	x1, x1, #0xc61 ; literal pool for: "peptideBeta-D"
00000000006f892c	add	x0, sp, #0x318
00000000006f8930	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006f8934	adrp	x1, 599 ; 0x94f000
00000000006f8938	add	x1, x1, #0xc6f ; literal pool for: "[M][#7,#16][C@@](C(C([M])=O)[R])([H])[A]"
00000000006f893c	add	x0, sp, #0x300
00000000006f8940	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006f8944	add	x1, sp, #0x318
00000000006f8948	add	x2, sp, #0x300
00000000006f894c	mov	x0, x19
00000000006f8950	bl	__ZN23cceMonomerTemplateTyper12AddQueryDataENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES6_
00000000006f8954	ldrsb	w8, [sp, #0x317]
00000000006f8958	tbz	w8, #0x1f, 0x6f8964
00000000006f895c	ldr	x0, [sp, #0x300]
00000000006f8960	bl	0x889280 ; symbol stub for: __ZdlPv
; ... (truncated 644 instructions)
```

### `cceMonomerTemplateTyper::DeduceTopologyAndStereoTypePeptide(cceMonomerTemplate const&, TemplateTopologyType&, TemplateStereoType&) const`

- **符号原名**：`__ZNK23cceMonomerTemplateTyper34DeduceTopologyAndStereoTypePeptideERK18cceMonomerTemplateR20TemplateTopologyTypeR18TemplateStereoType`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：814 行

```asm
00000000006f938c	sub	sp, sp, #0xc0
00000000006f9390	stp	x24, x23, [sp, #0x80]
00000000006f9394	stp	x22, x21, [sp, #0x90]
00000000006f9398	stp	x20, x19, [sp, #0xa0]
00000000006f939c	stp	x29, x30, [sp, #0xb0]
00000000006f93a0	add	x29, sp, #0xb0
00000000006f93a4	mov	x19, x3
00000000006f93a8	mov	x21, x2
00000000006f93ac	mov	x22, x1
00000000006f93b0	mov	x20, x0
00000000006f93b4	mov	w8, #0x8
00000000006f93b8	str	w8, [x2]
00000000006f93bc	mov	w8, #0x4
00000000006f93c0	str	w8, [x3]
00000000006f93c4	mov	x0, x1
00000000006f93c8	bl	__ZNK18cceMonomerTemplate14GetPolymerTypeEv
00000000006f93cc	tbz	w0, #0x2, 0x6f9ebc
00000000006f93d0	mov	x0, x22
00000000006f93d4	bl	__ZNK18cceMonomerTemplate12IsCollectionEv
00000000006f93d8	cbz	w0, 0x6f93f0
00000000006f93dc	mov	w8, #0xf
00000000006f93e0	str	w8, [x21]
00000000006f93e4	mov	w8, #0x7
00000000006f93e8	str	w8, [x19]
00000000006f93ec	b	0x6f9ebc
00000000006f93f0	sub	x23, x29, #0x48
00000000006f93f4	sub	x8, x29, #0x48
00000000006f93f8	mov	x0, x22
00000000006f93fc	bl	__ZNK18cceMonomerTemplate12GetStructureEv
00000000006f9400	ldur	x24, [x29, #-0x48]
00000000006f9404	add	x0, x23, #0x8
00000000006f9408	bl	__ZN5boost6detail12shared_countD2Ev
00000000006f940c	cbz	x24, 0x6f9ebc
00000000006f9410	sub	x23, x29, #0x48
00000000006f9414	sub	x8, x29, #0x48
00000000006f9418	mov	x0, x22
00000000006f941c	bl	__ZNK18cceMonomerTemplate12GetStructureEv
00000000006f9420	ldur	x0, [x29, #-0x48]
00000000006f9424	sub	x8, x29, #0x50
00000000006f9428	mov	x1, #0x0
00000000006f942c	mov	x2, #0x0
00000000006f9430	mov	w3, #0x4
00000000006f9434	mov	x4, #0x0
00000000006f9438	mov	x5, #0x0
00000000006f943c	bl	__Z15CdxToCcMoleculePK11CDXDocumentPNSt3__18multimapIi15ccComponentAtomNS2_4lessIiEENS2_9allocatorINS2_4pairIKiS4_EEEEEEPNS3_Ii15ccComponentBondS6_NS7_INS8_IS9_SE_EEEEEEjPNS2_6vectorINS2_12basic_stringIcNS2_11char_traitsIcEENS7_IcEEEENS7_ISO_EEEEPP5ccErr
00000000006f9440	add	x0, x23, #0x8
00000000006f9444	bl	__ZN5boost6detail12shared_countD2Ev
00000000006f9448	ldur	x0, [x29, #-0x50]
00000000006f944c	stur	xzr, [x29, #-0x50]
00000000006f9450	cbz	x0, 0x6f9474
00000000006f9454	adrp	x1, 713 ; 0x9c2000
00000000006f9458	add	x1, x1, #0x98
00000000006f945c	adrp	x2, 732 ; 0x9d5000
00000000006f9460	add	x2, x2, #0xc68
00000000006f9464	mov	x3, #0x0
00000000006f9468	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000006f946c	mov	x1, x0
00000000006f9470	b	0x6f9478
00000000006f9474	mov	x1, #0x0
00000000006f9478	add	x0, sp, #0x50
00000000006f947c	bl	__ZN5boost10shared_ptrI10ccMoleculeEC2IS1_EEPT_
00000000006f9480	ldr	x0, [sp, #0x50]
00000000006f9484	cbz	x0, 0x6f9e98
00000000006f9488	bl	__ZNK10ccMolecule9GetStereoEv
00000000006f948c	ldr	x0, [sp, #0x50]
00000000006f9490	bl	__ZN23cceMonomerTemplateTyper51ReplaceTargetAttachmentPointsWithSurrogateTyperAtomER10ccMolecule
00000000006f9494	mov	x8, #0x10000000000
00000000006f9498	movk	x8, #0x4f, lsl #48
00000000006f949c	str	x8, [sp, #0x48]
00000000006f94a0	strh	wzr, [sp, #0x44]
00000000006f94a4	str	wzr, [sp, #0x40]
00000000006f94a8	ldr	x0, [sp, #0x50]
00000000006f94ac	add	x8, sp, #0x30
00000000006f94b0	add	x1, sp, #0x40
00000000006f94b4	bl	__Z18ccsiGenerateScreenRK20ccMoleculeOrReactionRK15ccsiSearchPrefs
00000000006f94b8	ldr	x8, [sp, #0x30]
00000000006f94bc	cbz	x8, 0x6f9e8c
00000000006f94c0	adrp	x1, 598 ; 0x94f000
00000000006f94c4	add	x1, x1, #0xa5b ; literal pool for: "peptideAlpha"
00000000006f94c8	add	x0, sp, #0x18
00000000006f94cc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006f94d0	add	x8, sp, #0x8
00000000006f94d4	add	x22, x8, #0x8
00000000006f94d8	ldp	x9, x8, [sp, #0x50]
00000000006f94dc	stp	x9, x8, [sp, #0x8]
00000000006f94e0	cbz	x8, 0x6f94f0
00000000006f94e4	add	x8, x8, #0x8
00000000006f94e8	mov	w9, #0x1
00000000006f94ec	ldadd	w9, w8, [x8]
00000000006f94f0	sub	x8, x29, #0x48
00000000006f94f4	add	x1, sp, #0x18
00000000006f94f8	mov	x0, x20
00000000006f94fc	bl	__ZNK5boost9unordered6detail5tableINS1_3mapINSt3__19allocatorINS4_4pairIKNS4_12basic_stringIcNS4_11char_traitsIcEENS5_IcEEEENS_10shared_ptrIN23cceMonomerTemplateTyper9QueryDataEEEEEEESB_SG_NS_4hashISB_EENS4_8equal_toISB_EEEEE4findISB_EENS1_15iterator_detail8iteratorINS1_4nodeISH_PvEENS1_6bucketISU_ST_EEEERKT_
00000000006f9500	ldur	x8, [x29, #-0x48]
00000000006f9504	ldr	x0, [x8, #0x20]
00000000006f9508	add	x1, sp, #0x8
00000000006f950c	add	x2, sp, #0x30
00000000006f9510	bl	__ZN23cceMonomerTemplateTyper9QueryData7IsMatchERKN5boost10shared_ptrIK10ccMoleculeEERKNS2_IK8ccScreenEE
00000000006f9514	mov	x23, x0
00000000006f9518	mov	x0, x22
00000000006f951c	bl	__ZN5boost6detail12shared_countD2Ev
00000000006f9520	ldrsb	w8, [sp, #0x2f]
00000000006f9524	tbz	w8, #0x1f, 0x6f9530
00000000006f9528	ldr	x0, [sp, #0x18]
00000000006f952c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f9530	cbz	w23, 0x6f95e0
00000000006f9534	mov	w8, #0x1
00000000006f9538	str	w8, [x21]
00000000006f953c	adrp	x1, 598 ; 0x94f000
00000000006f9540	add	x1, x1, #0xa82 ; literal pool for: "peptideAlpha-L"
00000000006f9544	sub	x0, x29, #0x48
00000000006f9548	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006f954c	add	x8, sp, #0x18
00000000006f9550	add	x21, x8, #0x8
00000000006f9554	ldp	x9, x8, [sp, #0x50]
00000000006f9558	stp	x9, x8, [sp, #0x18]
00000000006f955c	cbz	x8, 0x6f956c
00000000006f9560	add	x8, x8, #0x8
00000000006f9564	mov	w9, #0x1
00000000006f9568	ldadd	w9, w8, [x8]
00000000006f956c	sub	x1, x29, #0x48
00000000006f9570	add	x2, sp, #0x18
00000000006f9574	mov	x0, x20
00000000006f9578	bl	__ZNK23cceMonomerTemplateTyper7IsMatchERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKN5boost10shared_ptrIK10ccMoleculeEE
00000000006f957c	mov	x22, x0
00000000006f9580	mov	x0, x21
00000000006f9584	bl	__ZN5boost6detail12shared_countD2Ev
00000000006f9588	ldursb	w8, [x29, #-0x31]
00000000006f958c	tbz	w8, #0x1f, 0x6f9598
00000000006f9590	ldur	x0, [x29, #-0x48]
00000000006f9594	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f9598	tbnz	w22, #0x0, 0x6f9e1c
00000000006f959c	adrp	x1, 598 ; 0x94f000
00000000006f95a0	add	x1, x1, #0xab4 ; literal pool for: "peptideAlpha-D"
00000000006f95a4	sub	x0, x29, #0x48
00000000006f95a8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006f95ac	add	x8, sp, #0x18
00000000006f95b0	add	x21, x8, #0x8
00000000006f95b4	ldp	x9, x8, [sp, #0x50]
00000000006f95b8	stp	x9, x8, [sp, #0x18]
00000000006f95bc	cbz	x8, 0x6f95cc
00000000006f95c0	add	x8, x8, #0x8
00000000006f95c4	mov	w9, #0x1
00000000006f95c8	ldadd	w9, w8, [x8]
00000000006f95cc	sub	x1, x29, #0x48
00000000006f95d0	add	x2, sp, #0x18
00000000006f95d4	mov	x0, x20
00000000006f95d8	bl	__ZNK23cceMonomerTemplateTyper7IsMatchERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKN5boost10shared_ptrIK10ccMoleculeEE
00000000006f95dc	b	0x6f9e64
00000000006f95e0	adrp	x1, 598 ; 0x94f000
00000000006f95e4	add	x1, x1, #0xbff ; literal pool for: "peptideBeta"
00000000006f95e8	sub	x0, x29, #0x48
00000000006f95ec	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006f95f0	add	x8, sp, #0x18
00000000006f95f4	add	x22, x8, #0x8
00000000006f95f8	ldp	x9, x8, [sp, #0x50]
00000000006f95fc	stp	x9, x8, [sp, #0x18]
00000000006f9600	cbz	x8, 0x6f9610
00000000006f9604	add	x8, x8, #0x8
00000000006f9608	mov	w9, #0x1
00000000006f960c	ldadd	w9, w8, [x8]
00000000006f9610	sub	x1, x29, #0x48
00000000006f9614	add	x2, sp, #0x18
00000000006f9618	add	x3, sp, #0x30
00000000006f961c	mov	x0, x20
00000000006f9620	bl	__ZNK23cceMonomerTemplateTyper7IsMatchERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKN5boost10shared_ptrIK10ccMoleculeEERKNSA_IK8ccScreenEE
00000000006f9624	mov	x23, x0
00000000006f9628	mov	x0, x22
00000000006f962c	bl	__ZN5boost6detail12shared_countD2Ev
00000000006f9630	ldursb	w8, [x29, #-0x31]
00000000006f9634	tbz	w8, #0x1f, 0x6f9640
00000000006f9638	ldur	x0, [x29, #-0x48]
00000000006f963c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f9640	cbz	w23, 0x6f96f0
00000000006f9644	mov	w8, #0x2
00000000006f9648	str	w8, [x21]
00000000006f964c	adrp	x1, 598 ; 0x94f000
00000000006f9650	add	x1, x1, #0xc2b ; literal pool for: "peptideBeta-L"
00000000006f9654	sub	x0, x29, #0x48
00000000006f9658	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006f965c	add	x8, sp, #0x18
00000000006f9660	add	x21, x8, #0x8
00000000006f9664	ldp	x9, x8, [sp, #0x50]
00000000006f9668	stp	x9, x8, [sp, #0x18]
00000000006f966c	cbz	x8, 0x6f967c
00000000006f9670	add	x8, x8, #0x8
00000000006f9674	mov	w9, #0x1
00000000006f9678	ldadd	w9, w8, [x8]
00000000006f967c	sub	x1, x29, #0x48
00000000006f9680	add	x2, sp, #0x18
00000000006f9684	mov	x0, x20
00000000006f9688	bl	__ZNK23cceMonomerTemplateTyper7IsMatchERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKN5boost10shared_ptrIK10ccMoleculeEE
00000000006f968c	mov	x22, x0
00000000006f9690	mov	x0, x21
00000000006f9694	bl	__ZN5boost6detail12shared_countD2Ev
00000000006f9698	ldursb	w8, [x29, #-0x31]
00000000006f969c	tbz	w8, #0x1f, 0x6f96a8
00000000006f96a0	ldur	x0, [x29, #-0x48]
00000000006f96a4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f96a8	tbnz	w22, #0x0, 0x6f9e1c
00000000006f96ac	adrp	x1, 598 ; 0x94f000
00000000006f96b0	add	x1, x1, #0xc61 ; literal pool for: "peptideBeta-D"
00000000006f96b4	sub	x0, x29, #0x48
00000000006f96b8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006f96bc	add	x8, sp, #0x18
00000000006f96c0	add	x21, x8, #0x8
00000000006f96c4	ldp	x9, x8, [sp, #0x50]
00000000006f96c8	stp	x9, x8, [sp, #0x18]
00000000006f96cc	cbz	x8, 0x6f96dc
00000000006f96d0	add	x8, x8, #0x8
00000000006f96d4	mov	w9, #0x1
00000000006f96d8	ldadd	w9, w8, [x8]
00000000006f96dc	sub	x1, x29, #0x48
00000000006f96e0	add	x2, sp, #0x18
00000000006f96e4	mov	x0, x20
00000000006f96e8	bl	__ZNK23cceMonomerTemplateTyper7IsMatchERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKN5boost10shared_ptrIK10ccMoleculeEE
00000000006f96ec	b	0x6f9e64
00000000006f96f0	adrp	x1, 598 ; 0x94f000
00000000006f96f4	add	x1, x1, #0xdd0 ; literal pool for: "peptideGamma"
00000000006f96f8	sub	x0, x29, #0x48
00000000006f96fc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006f9700	add	x8, sp, #0x18
00000000006f9704	add	x22, x8, #0x8
00000000006f9708	ldp	x9, x8, [sp, #0x50]
00000000006f970c	stp	x9, x8, [sp, #0x18]
00000000006f9710	cbz	x8, 0x6f9720
00000000006f9714	add	x8, x8, #0x8
00000000006f9718	mov	w9, #0x1
00000000006f971c	ldadd	w9, w8, [x8]
00000000006f9720	sub	x1, x29, #0x48
00000000006f9724	add	x2, sp, #0x18
00000000006f9728	add	x3, sp, #0x30
00000000006f972c	mov	x0, x20
00000000006f9730	bl	__ZNK23cceMonomerTemplateTyper7IsMatchERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKN5boost10shared_ptrIK10ccMoleculeEERKNSA_IK8ccScreenEE
00000000006f9734	mov	x23, x0
00000000006f9738	mov	x0, x22
00000000006f973c	bl	__ZN5boost6detail12shared_countD2Ev
00000000006f9740	ldursb	w8, [x29, #-0x31]
00000000006f9744	tbz	w8, #0x1f, 0x6f9750
00000000006f9748	ldur	x0, [x29, #-0x48]
00000000006f974c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f9750	cbz	w23, 0x6f9800
00000000006f9754	mov	w8, #0x4
00000000006f9758	str	w8, [x21]
00000000006f975c	adrp	x1, 598 ; 0x94f000
00000000006f9760	add	x1, x1, #0xe03 ; literal pool for: "peptideGamma-L"
00000000006f9764	sub	x0, x29, #0x48
00000000006f9768	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006f976c	add	x8, sp, #0x18
00000000006f9770	add	x21, x8, #0x8
; ... (truncated 564 instructions)
```

### `cceMonomerTemplateTyper::AddQueryData(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>)`

- **符号原名**：`__ZN23cceMonomerTemplateTyper12AddQueryDataENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES6_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：125 行

```asm
00000000006f8264	sub	sp, sp, #0xb0
00000000006f8268	stp	x22, x21, [sp, #0x80]
00000000006f826c	stp	x20, x19, [sp, #0x90]
00000000006f8270	stp	x29, x30, [sp, #0xa0]
00000000006f8274	add	x29, sp, #0xa0
00000000006f8278	mov	x20, x1
00000000006f827c	mov	x19, x0
00000000006f8280	mov	x8, #0x10100000000
00000000006f8284	movk	x8, #0x4f, lsl #48
00000000006f8288	stur	x8, [x29, #-0x28]
00000000006f828c	sturh	wzr, [x29, #-0x2c]
00000000006f8290	stur	wzr, [x29, #-0x30]
00000000006f8294	mov	x0, x2
00000000006f8298	mov	w1, #0x0
00000000006f829c	mov	x2, #0x0
00000000006f82a0	mov	x3, #0x0
00000000006f82a4	mov	x4, #0x0
00000000006f82a8	bl	__Z13ccSmilesToMolRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEjPiS8_PP5ccErr
00000000006f82ac	cbz	x0, 0x6f82d0
00000000006f82b0	adrp	x1, 714 ; 0x9c2000
00000000006f82b4	add	x1, x1, #0x98
00000000006f82b8	adrp	x2, 733 ; 0x9d5000
00000000006f82bc	add	x2, x2, #0xc68
00000000006f82c0	mov	x3, #0x0
00000000006f82c4	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000006f82c8	mov	x1, x0
00000000006f82cc	b	0x6f82d4
00000000006f82d0	mov	x1, #0x0
00000000006f82d4	sub	x0, x29, #0x40
00000000006f82d8	bl	__ZN5boost10shared_ptrI10ccMoleculeEC2IS1_EEPT_
00000000006f82dc	ldur	x0, [x29, #-0x40]
00000000006f82e0	bl	__ZN23cceMonomerTemplateTyper51ReplaceTargetAttachmentPointsWithSurrogateTyperAtomER10ccMolecule
00000000006f82e4	mov	w0, #0x30
00000000006f82e8	bl	0x889298 ; symbol stub for: __Znwm
00000000006f82ec	mov	x1, x0
00000000006f82f0	movi.2d	v0, #0000000000000000
00000000006f82f4	stp	q0, q0, [x1, #0x10]
00000000006f82f8	str	q0, [x1]
00000000006f82fc	add	x0, sp, #0x50
00000000006f8300	bl	__ZN5boost10shared_ptrIN23cceMonomerTemplateTyper9QueryDataEEC2IS2_EEPT_
00000000006f8304	ldr	x8, [sp, #0x50]
00000000006f8308	add	x0, x8, #0x20
00000000006f830c	sub	x1, x29, #0x40
00000000006f8310	bl	__ZN5boost10shared_ptrI10ccMoleculeEaSERKS2_
00000000006f8314	ldur	x0, [x29, #-0x40]
00000000006f8318	add	x22, sp, #0x8
00000000006f831c	add	x8, sp, #0x8
00000000006f8320	sub	x1, x29, #0x30
00000000006f8324	bl	__Z18ccsiGenerateScreenRK20ccMoleculeOrReactionRK15ccsiSearchPrefs
00000000006f8328	ldr	x8, [sp, #0x50]
00000000006f832c	add	x9, sp, #0x28
00000000006f8330	add	x21, x9, #0x8
00000000006f8334	add	x22, x22, #0x8
00000000006f8338	ldp	x9, x10, [sp, #0x8]
00000000006f833c	stp	xzr, xzr, [sp, #0x8]
00000000006f8340	ldp	x11, x12, [x8]
00000000006f8344	str	x11, [sp, #0x28]
00000000006f8348	stp	x9, x10, [x8]
00000000006f834c	str	x12, [sp, #0x30]
00000000006f8350	mov	x0, x21
00000000006f8354	bl	__ZN5boost6detail12shared_countD2Ev
00000000006f8358	mov	x0, x22
00000000006f835c	bl	__ZN5boost6detail12shared_countD2Ev
00000000006f8360	ldur	x0, [x29, #-0x40]
00000000006f8364	add	x22, sp, #0x8
00000000006f8368	add	x8, sp, #0x8
00000000006f836c	sub	x1, x29, #0x30
00000000006f8370	mov	w2, #0x7d0
00000000006f8374	bl	__Z20ccsiPrepareABASQueryRK20ccMoleculeOrReactionRK15ccsiSearchPrefsi
00000000006f8378	ldr	x8, [sp, #0x50]
00000000006f837c	add	x22, x22, #0x8
00000000006f8380	ldp	x9, x10, [sp, #0x8]
00000000006f8384	stp	xzr, xzr, [sp, #0x8]
00000000006f8388	ldp	x11, x12, [x8, #0x10]
00000000006f838c	stp	x9, x10, [x8, #0x10]
00000000006f8390	stp	x11, x12, [sp, #0x28]
00000000006f8394	mov	x0, x21
00000000006f8398	bl	__ZN5boost6detail12shared_countD2Ev
00000000006f839c	mov	x0, x22
00000000006f83a0	bl	__ZN5boost6detail12shared_countD2Ev
00000000006f83a4	add	x0, sp, #0x28
00000000006f83a8	add	x2, sp, #0x50
00000000006f83ac	mov	x1, x20
00000000006f83b0	bl	__ZNSt3__14pairINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost10shared_ptrIN23cceMonomerTemplateTyper9QueryDataEEEEC2B8ue170006IRKS6_RSB_LPv0EEEOT_OT0_
00000000006f83b4	add	x20, sp, #0x28
00000000006f83b8	add	x8, sp, #0x8
00000000006f83bc	add	x1, sp, #0x28
00000000006f83c0	add	x2, sp, #0x28
00000000006f83c4	mov	x0, x19
00000000006f83c8	bl	__ZN5boost9unordered6detail5tableINS1_3mapINSt3__19allocatorINS4_4pairIKNS4_12basic_stringIcNS4_11char_traitsIcEENS5_IcEEEENS_10shared_ptrIN23cceMonomerTemplateTyper9QueryDataEEEEEEESB_SG_NS_4hashISB_EENS4_8equal_toISB_EEEEE14emplace_uniqueIJNS6_ISB_SG_EEEEENS6_INS1_15iterator_detail8iteratorINS1_4nodeISH_PvEENS1_6bucketISV_SU_EEEEbEERSC_DpOT_
00000000006f83cc	add	x0, x20, #0x20
00000000006f83d0	bl	__ZN5boost6detail12shared_countD2Ev
00000000006f83d4	ldrsb	w8, [sp, #0x3f]
00000000006f83d8	tbz	w8, #0x1f, 0x6f83e4
00000000006f83dc	ldr	x0, [sp, #0x28]
00000000006f83e0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f83e4	add	x8, sp, #0x50
00000000006f83e8	add	x0, x8, #0x8
00000000006f83ec	bl	__ZN5boost6detail12shared_countD2Ev
00000000006f83f0	sub	x8, x29, #0x40
00000000006f83f4	add	x0, x8, #0x8
00000000006f83f8	bl	__ZN5boost6detail12shared_countD2Ev
00000000006f83fc	ldp	x29, x30, [sp, #0xa0]
00000000006f8400	ldp	x20, x19, [sp, #0x90]
00000000006f8404	ldp	x22, x21, [sp, #0x80]
00000000006f8408	add	sp, sp, #0xb0
00000000006f840c	ret
00000000006f8410	mov	x19, x0
00000000006f8414	add	x0, sp, #0x28
00000000006f8418	bl	__ZNSt3__14pairINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost10shared_ptrIN23cceMonomerTemplateTyper9QueryDataEEEED1Ev
00000000006f841c	b	0x6f842c
00000000006f8420	b	0x6f8428
00000000006f8424	b	0x6f8428
00000000006f8428	mov	x19, x0
00000000006f842c	add	x8, sp, #0x50
00000000006f8430	add	x0, x8, #0x8
00000000006f8434	bl	__ZN5boost6detail12shared_countD2Ev
00000000006f8438	b	0x6f8444
00000000006f843c	b	0x6f8440
00000000006f8440	mov	x19, x0
00000000006f8444	sub	x8, x29, #0x40
00000000006f8448	add	x0, x8, #0x8
00000000006f844c	bl	__ZN5boost6detail12shared_countD2Ev
00000000006f8450	mov	x0, x19
00000000006f8454	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerTemplateTyper::GetInstance()`

- **符号原名**：`__ZN23cceMonomerTemplateTyper11GetInstanceEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
00000000002ac684	stp	x20, x19, [sp, #-0x20]!
00000000002ac688	stp	x29, x30, [sp, #0x10]
00000000002ac68c	add	x29, sp, #0x10
00000000002ac690	adrp	x8, 1784 ; 0x9a4000
00000000002ac694	ldr	x8, [x8, #0x170] ; literal pool symbol address: __ZGVZN23cceMonomerTemplateTyper11GetInstanceEvE21mMonomerTemplateTyper
00000000002ac698	ldaprb	w8, [x8]
00000000002ac69c	tbz	w8, #0x0, 0x2ac6b4
00000000002ac6a0	adrp	x0, 1784 ; 0x9a4000
00000000002ac6a4	ldr	x0, [x0, #0xa80] ; literal pool symbol address: __ZZN23cceMonomerTemplateTyper11GetInstanceEvE21mMonomerTemplateTyper
00000000002ac6a8	ldp	x29, x30, [sp, #0x10]
00000000002ac6ac	ldp	x20, x19, [sp], #0x20
00000000002ac6b0	ret
00000000002ac6b4	adrp	x0, 1784 ; 0x9a4000
00000000002ac6b8	ldr	x0, [x0, #0x170] ; literal pool symbol address: __ZGVZN23cceMonomerTemplateTyper11GetInstanceEvE21mMonomerTemplateTyper
00000000002ac6bc	bl	0x889310 ; symbol stub for: ___cxa_guard_acquire
00000000002ac6c0	cbz	w0, 0x2ac6a0
00000000002ac6c4	adrp	x0, 1784 ; 0x9a4000
00000000002ac6c8	ldr	x0, [x0, #0xa80] ; literal pool symbol address: __ZZN23cceMonomerTemplateTyper11GetInstanceEvE21mMonomerTemplateTyper
00000000002ac6cc	bl	__ZN23cceMonomerTemplateTyperC1Ev
00000000002ac6d0	adrp	x0, 7 ; 0x2b3000
00000000002ac6d4	add	x0, x0, #0x54
00000000002ac6d8	adrp	x1, 1784 ; 0x9a4000
00000000002ac6dc	ldr	x1, [x1, #0xa80] ; literal pool symbol address: __ZZN23cceMonomerTemplateTyper11GetInstanceEvE21mMonomerTemplateTyper
00000000002ac6e0	adrp	x2, -684 ; 0x0
00000000002ac6e4	add	x2, x2, #0x0
00000000002ac6e8	bl	0x8892bc ; symbol stub for: ___cxa_atexit
00000000002ac6ec	adrp	x0, 1784 ; 0x9a4000
00000000002ac6f0	ldr	x0, [x0, #0x170] ; literal pool symbol address: __ZGVZN23cceMonomerTemplateTyper11GetInstanceEvE21mMonomerTemplateTyper
00000000002ac6f4	bl	0x88931c ; symbol stub for: ___cxa_guard_release
00000000002ac6f8	b	0x2ac6a0
00000000002ac6fc	mov	x19, x0
00000000002ac700	adrp	x0, 1784 ; 0x9a4000
00000000002ac704	ldr	x0, [x0, #0x170] ; literal pool symbol address: __ZGVZN23cceMonomerTemplateTyper11GetInstanceEvE21mMonomerTemplateTyper
00000000002ac708	bl	0x889304 ; symbol stub for: ___cxa_guard_abort
00000000002ac70c	mov	x0, x19
00000000002ac710	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerTemplateTyper::ReplaceTargetAttachmentPointsWithSurrogateTyperAtom(ccMolecule&)`

- **符号原名**：`__ZN23cceMonomerTemplateTyper51ReplaceTargetAttachmentPointsWithSurrogateTyperAtomER10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
00000000006f8458	stp	x22, x21, [sp, #-0x30]!
00000000006f845c	stp	x20, x19, [sp, #0x10]
00000000006f8460	stp	x29, x30, [sp, #0x20]
00000000006f8464	add	x29, sp, #0x20
00000000006f8468	mov	x19, x0
00000000006f846c	ldr	x8, [x0]
00000000006f8470	ldr	x8, [x8, #0x130]
00000000006f8474	blr	x8
00000000006f8478	cmp	w0, #0x1
00000000006f847c	b.lt	0x6f84d8
00000000006f8480	mov	w20, #0x0
00000000006f8484	mov	w21, #0x9
00000000006f8488	mov	w22, #0x14
00000000006f848c	ldr	x8, [x19]
00000000006f8490	ldr	x8, [x8, #0x190]
00000000006f8494	mov	x0, x19
00000000006f8498	mov	x1, x20
00000000006f849c	blr	x8
00000000006f84a0	ldr	w8, [x0, #0x14]
00000000006f84a4	cmp	w8, #0xf3
00000000006f84a8	b.eq	0x6f84b4
00000000006f84ac	cmp	w8, #0xe0
00000000006f84b0	b.ne	0x6f84bc
00000000006f84b4	str	w21, [x0, #0x14]
00000000006f84b8	str	w22, [x0, #0x38]
00000000006f84bc	add	w20, w20, #0x1
00000000006f84c0	ldr	x8, [x19]
00000000006f84c4	ldr	x8, [x8, #0x130]
00000000006f84c8	mov	x0, x19
00000000006f84cc	blr	x8
00000000006f84d0	cmp	w20, w0
00000000006f84d4	b.lt	0x6f848c
00000000006f84d8	ldp	x29, x30, [sp, #0x20]
00000000006f84dc	ldp	x20, x19, [sp, #0x10]
00000000006f84e0	ldp	x22, x21, [sp], #0x30
00000000006f84e4	ret
```

### `cceMonomerTemplateTyper::DeduceTopologyAndStereoType(cceMonomerTemplate const&, TemplateTopologyType&, TemplateStereoType&) const`

- **符号原名**：`__ZNK23cceMonomerTemplateTyper27DeduceTopologyAndStereoTypeERK18cceMonomerTemplateR20TemplateTopologyTypeR18TemplateStereoType`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
00000000006fa0d0	stp	x22, x21, [sp, #-0x30]!
00000000006fa0d4	stp	x20, x19, [sp, #0x10]
00000000006fa0d8	stp	x29, x30, [sp, #0x20]
00000000006fa0dc	add	x29, sp, #0x20
00000000006fa0e0	mov	x19, x3
00000000006fa0e4	mov	x20, x2
00000000006fa0e8	mov	x21, x1
00000000006fa0ec	mov	x22, x0
00000000006fa0f0	mov	x0, x1
00000000006fa0f4	bl	__ZNK18cceMonomerTemplate14GetPolymerTypeEv
00000000006fa0f8	cmp	w0, #0x4
00000000006fa0fc	b.ne	0x6fa120
00000000006fa100	mov	x0, x22
00000000006fa104	mov	x1, x21
00000000006fa108	mov	x2, x20
00000000006fa10c	mov	x3, x19
00000000006fa110	ldp	x29, x30, [sp, #0x20]
00000000006fa114	ldp	x20, x19, [sp, #0x10]
00000000006fa118	ldp	x22, x21, [sp], #0x30
00000000006fa11c	b	__ZNK23cceMonomerTemplateTyper34DeduceTopologyAndStereoTypePeptideERK18cceMonomerTemplateR20TemplateTopologyTypeR18TemplateStereoType
00000000006fa120	mov	w8, #0x8
00000000006fa124	str	w8, [x20]
00000000006fa128	mov	w8, #0x4
00000000006fa12c	str	w8, [x19]
00000000006fa130	ldp	x29, x30, [sp, #0x20]
00000000006fa134	ldp	x20, x19, [sp, #0x10]
00000000006fa138	ldp	x22, x21, [sp], #0x30
00000000006fa13c	ret
```

### `cceMonomerTemplateTyper::QueryData::IsMatch(boost::shared_ptr<ccMolecule const> const&, boost::shared_ptr<ccScreen const> const&)`

- **符号原名**：`__ZN23cceMonomerTemplateTyper9QueryData7IsMatchERKN5boost10shared_ptrIK10ccMoleculeEERKNS2_IK8ccScreenEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：26 行

```asm
00000000006fa140	stp	x22, x21, [sp, #-0x30]!
00000000006fa144	stp	x20, x19, [sp, #0x10]
00000000006fa148	stp	x29, x30, [sp, #0x20]
00000000006fa14c	add	x29, sp, #0x20
00000000006fa150	mov	x19, x1
00000000006fa154	mov	x20, x0
00000000006fa158	ldr	x21, [x0]
00000000006fa15c	ldr	x0, [x2]
00000000006fa160	bl	__ZNK8ccScreen9GetBitsetEv
00000000006fa164	ldr	x1, [x0, #0x38]
00000000006fa168	mov	x0, x21
00000000006fa16c	mov	w2, #0x0
00000000006fa170	bl	__ZNK8ccScreen22MatchesTargetBitscreenEPKvb
00000000006fa174	cbz	w0, 0x6fa198
00000000006fa178	ldr	x0, [x20, #0x10]
00000000006fa17c	ldr	x1, [x19]
00000000006fa180	mov	w2, #0x0
00000000006fa184	mov	w3, #0x1
00000000006fa188	ldp	x29, x30, [sp, #0x20]
00000000006fa18c	ldp	x20, x19, [sp, #0x10]
00000000006fa190	ldp	x22, x21, [sp], #0x30
00000000006fa194	b	__ZN11ccAbasQuery13TargetMatchesEPK20ccMoleculeOrReaction17TransferOwnershipb
00000000006fa198	ldp	x29, x30, [sp, #0x20]
00000000006fa19c	ldp	x20, x19, [sp, #0x10]
00000000006fa1a0	ldp	x22, x21, [sp], #0x30
00000000006fa1a4	ret
```

### `cceMonomerTemplateTyper::IsMatch(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, boost::shared_ptr<ccMolecule const> const&) const`

- **符号原名**：`__ZNK23cceMonomerTemplateTyper7IsMatchERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKN5boost10shared_ptrIK10ccMoleculeEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
00000000006fa088	sub	sp, sp, #0x40
00000000006fa08c	stp	x20, x19, [sp, #0x20]
00000000006fa090	stp	x29, x30, [sp, #0x30]
00000000006fa094	add	x29, sp, #0x30
00000000006fa098	mov	x19, x2
00000000006fa09c	add	x8, sp, #0x8
00000000006fa0a0	bl	__ZNK5boost9unordered6detail5tableINS1_3mapINSt3__19allocatorINS4_4pairIKNS4_12basic_stringIcNS4_11char_traitsIcEENS5_IcEEEENS_10shared_ptrIN23cceMonomerTemplateTyper9QueryDataEEEEEEESB_SG_NS_4hashISB_EENS4_8equal_toISB_EEEEE4findISB_EENS1_15iterator_detail8iteratorINS1_4nodeISH_PvEENS1_6bucketISU_ST_EEEERKT_
00000000006fa0a4	ldr	x8, [sp, #0x8]
00000000006fa0a8	ldr	x8, [x8, #0x20]
00000000006fa0ac	ldr	x0, [x8, #0x10]
00000000006fa0b0	ldr	x1, [x19]
00000000006fa0b4	mov	w2, #0x0
00000000006fa0b8	mov	w3, #0x1
00000000006fa0bc	bl	__ZN11ccAbasQuery13TargetMatchesEPK20ccMoleculeOrReaction17TransferOwnershipb
00000000006fa0c0	ldp	x29, x30, [sp, #0x30]
00000000006fa0c4	ldp	x20, x19, [sp, #0x20]
00000000006fa0c8	add	sp, sp, #0x40
00000000006fa0cc	ret
```

### `cceMonomerTemplateTyper::IsMatch(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, boost::shared_ptr<ccMolecule const> const&, boost::shared_ptr<ccScreen const> const&) const`

- **符号原名**：`__ZNK23cceMonomerTemplateTyper7IsMatchERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKN5boost10shared_ptrIK10ccMoleculeEERKNSA_IK8ccScreenEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
00000000006fa044	sub	sp, sp, #0x40
00000000006fa048	stp	x20, x19, [sp, #0x20]
00000000006fa04c	stp	x29, x30, [sp, #0x30]
00000000006fa050	add	x29, sp, #0x30
00000000006fa054	mov	x19, x3
00000000006fa058	mov	x20, x2
00000000006fa05c	add	x8, sp, #0x8
00000000006fa060	bl	__ZNK5boost9unordered6detail5tableINS1_3mapINSt3__19allocatorINS4_4pairIKNS4_12basic_stringIcNS4_11char_traitsIcEENS5_IcEEEENS_10shared_ptrIN23cceMonomerTemplateTyper9QueryDataEEEEEEESB_SG_NS_4hashISB_EENS4_8equal_toISB_EEEEE4findISB_EENS1_15iterator_detail8iteratorINS1_4nodeISH_PvEENS1_6bucketISU_ST_EEEERKT_
00000000006fa064	ldr	x8, [sp, #0x8]
00000000006fa068	ldr	x0, [x8, #0x20]
00000000006fa06c	mov	x1, x20
00000000006fa070	mov	x2, x19
00000000006fa074	bl	__ZN23cceMonomerTemplateTyper9QueryData7IsMatchERKN5boost10shared_ptrIK10ccMoleculeEERKNS2_IK8ccScreenEE
00000000006fa078	ldp	x29, x30, [sp, #0x30]
00000000006fa07c	ldp	x20, x19, [sp, #0x20]
00000000006fa080	add	sp, sp, #0x40
00000000006fa084	ret
```

### `cceMonomerTemplateTyper::QueryData::IsMatch(boost::shared_ptr<ccMolecule const> const&)`

- **符号原名**：`__ZN23cceMonomerTemplateTyper9QueryData7IsMatchERKN5boost10shared_ptrIK10ccMoleculeEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000006fa1a8	ldr	x0, [x0, #0x10]
00000000006fa1ac	ldr	x1, [x1]
00000000006fa1b0	mov	w2, #0x0
00000000006fa1b4	mov	w3, #0x1
00000000006fa1b8	b	__ZN11ccAbasQuery13TargetMatchesEPK20ccMoleculeOrReaction17TransferOwnershipb
```


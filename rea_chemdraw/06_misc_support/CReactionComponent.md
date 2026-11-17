# 类反汇编规范：`CReactionComponent`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：36

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CReactionComponent::CReactionComponent(CDStoichiometryGrid const*, int)` | 50 | Complex |
| `CReactionComponent::SetWidth(int)` | 11 | Medium |
| `CReactionComponent::CalculateObjectBounds()` | 28 | Medium |
| `CReactionComponent::SetMaxWidth()` | 57 | Complex |
| `CReactionComponent::SetColor(CDColor const&)` | 22 | Medium |
| `CReactionComponent::AnalyzeMolecule(CDObject const*, StyledString<char>&, double&)` | 230 | Complex |
| `CReactionComponent::Update()` | 228 | Complex |
| `CReactionComponent::GetPropertyValue(PropertyType const&)` | 20 | Medium |
| `CReactionComponent::SetPropertyValue(PropertyType const&, StyledString<char> const&)` | 217 | Complex |
| `CReactionComponent::SetPropertyValue(PropertyType const&, double)` | 23 | Medium |
| `CReactionComponent::AddCommonProperties(CDObject const*, bool)` | 265 | Complex |
| `CReactionComponent::AddProperty(PropertyType const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool, bool)` | 30 | Medium |
| `CReactionComponent::AddProperty(PropertyType const&, double, bool, bool)` | 29 | Medium |
| `CReactionComponent::SetPropertyValue(PropertyType const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 24 | Medium |
| `CReactionComponent::GetPropertyName(PropertyType const&)` | 15 | Medium |
| `CReactionComponent::~CReactionComponent()` | 47 | Complex |
| `CReactionComponent::~CReactionComponent()` | 1 | Trivial/Inline |
| `CReactionComponent::~CReactionComponent()` | 1 | Trivial/Inline |
| `CReactionComponent::GetSubIndexOfHit(cs::PointTemplate3D<double> const&)` | 160 | Complex |
| `CReactionComponent::GetSubSelectionBounds(PropertyType const&)` | 39 | Complex |
| `CReactionComponent::SetPropertyTypeVisibility(PropertyType const&, bool)` | 133 | Complex |
| `CReactionComponent::GetPropertyDefaultValue(PropertyType const&)` | 20 | Medium |
| `CReactionComponent::SetVisible(bool)` | 9 | Medium |
| `CReactionComponent::SetLassoed(PropertyType const&, bool)` | 39 | Complex |
| `CReactionComponent::SetLassoed(bool)` | 27 | Medium |
| `CReactionComponent::CanSelect(PropertyType const&)` | 33 | Complex |
| `CReactionComponent::Select(PropertyType const&)` | 84 | Complex |
| `CReactionComponent::Draw(CwPortBase&)` | 98 | Complex |
| `CReactionComponent::AddProperty(PropertyType const&, CDVariant const&, bool, bool)` | 113 | Complex |
| `CReactionComponent::AddProperty(PropertyType const&, bool, bool, bool)` | 30 | Medium |
| `CReactionComponent::SetPropertyValue(PropertyType const&, CDVariant const&)` | 34 | Complex |
| `CReactionComponent::SetPropertyValue(PropertyType const&, bool)` | 24 | Medium |
| `CReactionComponent::SetPos(cs::PointTemplate3D<double> const&)` | 59 | Complex |
| `CReactionComponent::ClearProperty(PropertyType const&, bool)` | 68 | Complex |
| `CReactionComponent::IsProduct() const` | 2 | Trivial/Inline |
| `CReactionComponent::IsReactant() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CReactionComponent::AddCommonProperties(CDObject const*, bool)`

- **符号原名**：`__ZN18CReactionComponent19AddCommonPropertiesEPK8CDObjectb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：265 行

```asm
000000000032563c	sub	sp, sp, #0xc0
0000000000325640	stp	x22, x21, [sp, #0x90]
0000000000325644	stp	x20, x19, [sp, #0xa0]
0000000000325648	stp	x29, x30, [sp, #0xb0]
000000000032564c	add	x29, sp, #0xb0
0000000000325650	mov	x19, x0
0000000000325654	strb	w2, [x0, #0x99]
0000000000325658	tbz	w2, #0x0, 0x3257b0
000000000032565c	mov	w8, #0x1
0000000000325660	str	w8, [sp, #0x58]
0000000000325664	adrp	x1, 751 ; 0x614000
0000000000325668	add	x1, x1, #0xcff ; literal pool for: ""
000000000032566c	add	x0, sp, #0x20
0000000000325670	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000325674	add	x1, sp, #0x58
0000000000325678	add	x2, sp, #0x20
000000000032567c	mov	x0, x19
0000000000325680	mov	w3, #0x1
0000000000325684	mov	w4, #0x0
0000000000325688	bl	__ZN18CReactionComponent11AddPropertyERK12PropertyTypeRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEbb
000000000032568c	ldrsb	w8, [sp, #0x37]
0000000000325690	tbz	w8, #0x1f, 0x32569c
0000000000325694	ldr	x0, [sp, #0x20]
0000000000325698	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000032569c	mov	w8, #0x1
00000000003256a0	str	w8, [sp, #0x58]
00000000003256a4	str	w8, [sp, #0x8]
00000000003256a8	add	x8, sp, #0x8
00000000003256ac	str	x8, [sp, #0x20]
00000000003256b0	adrp	x0, 1002 ; 0x70f000
00000000003256b4	add	x0, x0, #0x510
00000000003256b8	adrp	x2, 853 ; 0x67a000
00000000003256bc	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003256c0	add	x1, sp, #0x8
00000000003256c4	add	x3, sp, #0x20
00000000003256c8	sub	x4, x29, #0x30
00000000003256cc	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIS2_S9_NS_4lessIS2_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
00000000003256d0	add	x2, x0, #0x28
00000000003256d4	add	x1, sp, #0x58
00000000003256d8	mov	x0, x19
00000000003256dc	bl	__ZN18CReactionComponent16SetPropertyValueERK12PropertyTypeRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE
00000000003256e0	mov	w8, #0x2
00000000003256e4	str	w8, [sp, #0x58]
00000000003256e8	adrp	x1, 751 ; 0x614000
00000000003256ec	add	x1, x1, #0xcff ; literal pool for: ""
00000000003256f0	add	x0, sp, #0x20
00000000003256f4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003256f8	add	x1, sp, #0x58
00000000003256fc	add	x2, sp, #0x20
0000000000325700	mov	x0, x19
0000000000325704	mov	w3, #0x1
0000000000325708	mov	w4, #0x0
000000000032570c	bl	__ZN18CReactionComponent11AddPropertyERK12PropertyTypeRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEbb
0000000000325710	ldrsb	w8, [sp, #0x37]
0000000000325714	tbz	w8, #0x1f, 0x325720
0000000000325718	ldr	x0, [sp, #0x20]
000000000032571c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000325720	mov	w8, #0x2
0000000000325724	str	w8, [sp, #0x58]
0000000000325728	str	w8, [sp, #0x8]
000000000032572c	add	x22, sp, #0x8
0000000000325730	str	x22, [sp, #0x20]
0000000000325734	adrp	x20, 1002 ; 0x70f000
0000000000325738	add	x20, x20, #0x510
000000000032573c	adrp	x21, 853 ; 0x67a000
0000000000325740	ldr	x21, [x21, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000325744	add	x1, sp, #0x8
0000000000325748	add	x3, sp, #0x20
000000000032574c	sub	x4, x29, #0x30
0000000000325750	mov	x0, x20
0000000000325754	mov	x2, x21
0000000000325758	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIS2_S9_NS_4lessIS2_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
000000000032575c	add	x2, x0, #0x28
0000000000325760	add	x1, sp, #0x58
0000000000325764	mov	x0, x19
0000000000325768	bl	__ZN18CReactionComponent16SetPropertyValueERK12PropertyTypeRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE
000000000032576c	mov	w8, #0x5
0000000000325770	str	w8, [sp, #0x58]
0000000000325774	str	w8, [sp, #0x8]
0000000000325778	str	x22, [sp, #0x20]
000000000032577c	add	x1, sp, #0x8
0000000000325780	add	x3, sp, #0x20
0000000000325784	sub	x4, x29, #0x30
0000000000325788	mov	x0, x20
000000000032578c	mov	x2, x21
0000000000325790	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIS2_S9_NS_4lessIS2_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
0000000000325794	add	x2, x0, #0x28
0000000000325798	add	x1, sp, #0x58
000000000032579c	mov	x0, x19
00000000003257a0	mov	w3, #0x1
00000000003257a4	mov	w4, #0x1
00000000003257a8	bl	__ZN18CReactionComponent11AddPropertyERK12PropertyTypeRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEbb
00000000003257ac	b	0x3259d4
00000000003257b0	mov	x20, x1
00000000003257b4	cbz	x1, 0x325954
00000000003257b8	ldr	w8, [x20, #0x2c]
00000000003257bc	str	w8, [x19, #0x9c]
00000000003257c0	stur	xzr, [x29, #-0x30]
00000000003257c4	str	wzr, [sp, #0x58]
00000000003257c8	str	xzr, [sp, #0x60]
00000000003257cc	strb	wzr, [sp, #0x68]
00000000003257d0	add	x8, sp, #0x58
00000000003257d4	add	x0, x8, #0x14
00000000003257d8	mov	w1, #0x3
00000000003257dc	bl	__ZN7CDColorC1E11ColorMethod
00000000003257e0	ldr	x0, [x19, #0x90]
00000000003257e4	ldr	x8, [x0]
00000000003257e8	ldr	x9, [x8, #0x308]
00000000003257ec	add	x8, sp, #0x20
00000000003257f0	blr	x9
00000000003257f4	ldr	q0, [sp, #0x20]
00000000003257f8	stur	q0, [sp, #0x6c]
00000000003257fc	mov	w8, #0x60
0000000000325800	strb	w8, [sp, #0x68]
0000000000325804	strh	wzr, [sp, #0x58]
0000000000325808	adrp	x1, 751 ; 0x614000
000000000032580c	add	x1, x1, #0xcff ; literal pool for: ""
0000000000325810	add	x0, sp, #0x8
0000000000325814	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000325818	add	x0, sp, #0x20
000000000032581c	add	x1, sp, #0x8
0000000000325820	add	x2, sp, #0x58
0000000000325824	bl	__ZN12StyledStringIcEC2ERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERK19CaptionStyleElement
0000000000325828	ldrsb	w8, [sp, #0x1f]
000000000032582c	tbz	w8, #0x1f, 0x325838
0000000000325830	ldr	x0, [sp, #0x8]
0000000000325834	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000325838	add	x2, sp, #0x20
000000000032583c	sub	x3, x29, #0x30
0000000000325840	mov	x0, x19
0000000000325844	mov	x1, x20
0000000000325848	bl	__ZN18CReactionComponent15AnalyzeMoleculeEPK8CDObjectR12StyledStringIcERd
000000000032584c	mov	w8, #0x1
0000000000325850	str	w8, [sp, #0x4]
0000000000325854	adrp	x1, 751 ; 0x614000
0000000000325858	add	x1, x1, #0xcff ; literal pool for: ""
000000000032585c	add	x0, sp, #0x8
0000000000325860	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000325864	add	x1, sp, #0x4
0000000000325868	add	x2, sp, #0x8
000000000032586c	mov	x0, x19
0000000000325870	mov	w3, #0x1
0000000000325874	mov	w4, #0x0
0000000000325878	bl	__ZN18CReactionComponent11AddPropertyERK12PropertyTypeRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEbb
000000000032587c	ldrsb	w8, [sp, #0x1f]
0000000000325880	tbz	w8, #0x1f, 0x32588c
0000000000325884	ldr	x0, [sp, #0x8]
0000000000325888	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000032588c	mov	w20, #0x1
0000000000325890	str	w20, [sp, #0x8]
0000000000325894	add	x1, sp, #0x8
0000000000325898	add	x2, sp, #0x20
000000000032589c	mov	x0, x19
00000000003258a0	bl	__ZN18CReactionComponent16SetPropertyValueERK12PropertyTypeRK12StyledStringIcE
00000000003258a4	str	w20, [sp, #0x4]
00000000003258a8	add	x0, x19, #0x20
00000000003258ac	add	x8, sp, #0x4
00000000003258b0	str	x8, [sp, #0x8]
00000000003258b4	adrp	x2, 853 ; 0x67a000
00000000003258b8	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003258bc	add	x1, sp, #0x4
00000000003258c0	add	x3, sp, #0x8
00000000003258c4	sub	x4, x29, #0x28
00000000003258c8	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000003258cc	ldr	x8, [x0, #0x28]
00000000003258d0	ldr	x9, [x8, #0x18]
00000000003258d4	cbz	x9, 0x3258f4
00000000003258d8	ldp	x8, x9, [x9, #0x108]
00000000003258dc	cmp	x8, #0x0
00000000003258e0	ccmp	x8, x9, #0x4, ne
00000000003258e4	b.eq	0x3258f4
00000000003258e8	ldrb	w9, [x8, #0x10]
00000000003258ec	orr	w9, w9, #0x1
00000000003258f0	strb	w9, [x8, #0x10]
00000000003258f4	mov	w20, #0x2
00000000003258f8	str	w20, [sp, #0x8]
00000000003258fc	add	x1, sp, #0x8
0000000000325900	movi	d0, #0000000000000000
0000000000325904	mov	x0, x19
0000000000325908	mov	w2, #0x1
000000000032590c	mov	w3, #0x0
0000000000325910	bl	__ZN18CReactionComponent11AddPropertyERK12PropertyTypedbb
0000000000325914	str	w20, [sp, #0x8]
0000000000325918	ldur	d0, [x29, #-0x30]
000000000032591c	add	x1, sp, #0x8
0000000000325920	mov	x0, x19
0000000000325924	bl	__ZN18CReactionComponent16SetPropertyValueERK12PropertyTyped
0000000000325928	mov	w8, #0x5
000000000032592c	str	w8, [sp, #0x8]
0000000000325930	add	x1, sp, #0x8
0000000000325934	movi	d0, #0000000000000000
0000000000325938	mov	x0, x19
000000000032593c	mov	w2, #0x1
0000000000325940	mov	w3, #0x1
0000000000325944	bl	__ZN18CReactionComponent11AddPropertyERK12PropertyTypedbb
0000000000325948	add	x0, sp, #0x20
000000000032594c	bl	__ZN12StyledStringIcED2Ev
0000000000325950	b	0x3259d4
0000000000325954	mov	w8, #0x1
0000000000325958	str	w8, [sp, #0x58]
000000000032595c	adrp	x1, 751 ; 0x614000
0000000000325960	add	x1, x1, #0xcff ; literal pool for: ""
0000000000325964	add	x0, sp, #0x20
0000000000325968	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000032596c	add	x1, sp, #0x58
0000000000325970	add	x2, sp, #0x20
0000000000325974	mov	x0, x19
0000000000325978	mov	w3, #0x1
000000000032597c	mov	w4, #0x0
0000000000325980	bl	__ZN18CReactionComponent11AddPropertyERK12PropertyTypeRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEbb
0000000000325984	ldrsb	w8, [sp, #0x37]
0000000000325988	tbz	w8, #0x1f, 0x325994
000000000032598c	ldr	x0, [sp, #0x20]
0000000000325990	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000325994	mov	w8, #0x2
0000000000325998	str	w8, [sp, #0x20]
000000000032599c	add	x1, sp, #0x20
00000000003259a0	movi	d0, #0000000000000000
00000000003259a4	mov	x0, x19
00000000003259a8	mov	w2, #0x1
00000000003259ac	mov	w3, #0x0
00000000003259b0	bl	__ZN18CReactionComponent11AddPropertyERK12PropertyTypedbb
00000000003259b4	mov	w8, #0x5
00000000003259b8	str	w8, [sp, #0x20]
00000000003259bc	add	x1, sp, #0x20
00000000003259c0	movi	d0, #0000000000000000
00000000003259c4	mov	x0, x19
00000000003259c8	mov	w2, #0x1
00000000003259cc	mov	w3, #0x1
00000000003259d0	bl	__ZN18CReactionComponent11AddPropertyERK12PropertyTypedbb
00000000003259d4	ldp	x29, x30, [sp, #0xb0]
00000000003259d8	ldp	x20, x19, [sp, #0xa0]
00000000003259dc	ldp	x22, x21, [sp, #0x90]
00000000003259e0	add	sp, sp, #0xc0
00000000003259e4	ret
00000000003259e8	b	0x325a44
00000000003259ec	b	0x325a1c
00000000003259f0	b	0x325a1c
00000000003259f4	b	0x325a1c
00000000003259f8	b	0x325a1c
00000000003259fc	b	0x325a1c
0000000000325a00	mov	x19, x0
0000000000325a04	ldrsb	w8, [sp, #0x1f]
0000000000325a08	tbz	w8, #0x1f, 0x325a20
0000000000325a0c	ldr	x0, [sp, #0x8]
0000000000325a10	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000325a14	b	0x325a20
0000000000325a18	b	0x325a1c
0000000000325a1c	mov	x19, x0
0000000000325a20	add	x0, sp, #0x20
; ... (truncated 15 instructions)
```

### `CReactionComponent::AnalyzeMolecule(CDObject const*, StyledString<char>&, double&)`

- **符号原名**：`__ZN18CReactionComponent15AnalyzeMoleculeEPK8CDObjectR12StyledStringIcERd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：230 行

```asm
0000000000324918	stp	x24, x23, [sp, #-0x40]!
000000000032491c	stp	x22, x21, [sp, #0x10]
0000000000324920	stp	x20, x19, [sp, #0x20]
0000000000324924	stp	x29, x30, [sp, #0x30]
0000000000324928	add	x29, sp, #0x30
000000000032492c	sub	sp, sp, #0x500
0000000000324930	mov	x19, x3
0000000000324934	mov	x20, x2
0000000000324938	mov	x21, x0
000000000032493c	sub	x8, x29, #0x48
0000000000324940	stp	xzr, xzr, [x29, #-0x40]
0000000000324944	add	x8, x8, #0x8
0000000000324948	stur	x8, [x29, #-0x48]
000000000032494c	cbz	x1, 0x3249ac
0000000000324950	adrp	x8, 879 ; 0x693000
0000000000324954	add	x8, x8, #0x818
0000000000324958	adrp	x2, 895 ; 0x6a3000
000000000032495c	add	x2, x2, #0xc78
0000000000324960	mov	x0, x1
0000000000324964	mov	x1, x8
0000000000324968	mov	x3, #0x0
000000000032496c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000324970	cbz	x0, 0x3249ac
0000000000324974	ldr	x8, [x21, #0x90]
0000000000324978	cbz	x8, 0x3249ac
000000000032497c	ldr	x1, [x8, #0x70]
0000000000324980	cbz	x1, 0x3249ac
0000000000324984	add	x22, sp, #0x290
0000000000324988	add	x8, sp, #0x290
000000000032498c	bl	__ZN12_GLOBAL__N_133GetFragmentWithBracketsAndChargesERK16CDGroupLikeThingR4Page
0000000000324990	ldr	x1, [sp, #0x290]
0000000000324994	add	x2, x22, #0x8
0000000000324998	sub	x0, x29, #0x48
000000000032499c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SF_
00000000003249a0	ldr	x1, [sp, #0x298]
00000000003249a4	add	x0, sp, #0x290
00000000003249a8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003249ac	ldr	x8, [x21, #0x90]
00000000003249b0	ldr	x1, [x8, #0x70]
00000000003249b4	add	x0, sp, #0x290
00000000003249b8	sub	x2, x29, #0x48
00000000003249bc	mov	w3, #0x0
00000000003249c0	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
00000000003249c4	add	x0, sp, #0xd0
00000000003249c8	add	x1, sp, #0x290
00000000003249cc	mov	w2, #0x1
00000000003249d0	mov	w3, #0x1
00000000003249d4	mov	w4, #0x0
00000000003249d8	mov	w5, #0x0
00000000003249dc	bl	__ZN16MoleculeAnalyzerC1ERK11CdSelection15PermitQueryFlag17ParseCaptionsFlag18ParseReactionsFlag27ConsiderExternalObjectsFlag
00000000003249e0	stp	xzr, xzr, [sp, #0xb8]
00000000003249e4	str	xzr, [sp, #0xc8]
00000000003249e8	add	x0, sp, #0xd0
00000000003249ec	add	x1, sp, #0xb8
00000000003249f0	bl	0x575038 ; symbol stub for: __ZNK2cs19csFormulaProperties10GetFormulaEPNSt3__16vectorIhNS1_9allocatorIhEEEE
00000000003249f4	ldrsb	w8, [x0, #0x17]
00000000003249f8	tbnz	w8, #0x1f, 0x324a10
00000000003249fc	ldr	q0, [x0]
0000000000324a00	ldr	x8, [x0, #0x10]
0000000000324a04	str	x8, [sp, #0xb0]
0000000000324a08	str	q0, [sp, #0xa0]
0000000000324a0c	b	0x324a1c
0000000000324a10	ldp	x1, x2, [x0]
0000000000324a14	add	x0, sp, #0xa0
0000000000324a18	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000324a1c	str	wzr, [sp, #0x78]
0000000000324a20	str	xzr, [sp, #0x80]
0000000000324a24	strb	wzr, [sp, #0x88]
0000000000324a28	add	x8, sp, #0x78
0000000000324a2c	add	x21, x8, #0x14
0000000000324a30	mov	x0, x21
0000000000324a34	mov	w1, #0x3
0000000000324a38	bl	__ZN7CDColorC1E11ColorMethod
0000000000324a3c	strh	wzr, [sp, #0x78]
0000000000324a40	ldr	x0, [sp, #0x2a0]
0000000000324a44	mov	w1, #0x81b
0000000000324a48	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
0000000000324a4c	bl	__ZNK9CDVariant5AsIntEv
0000000000324a50	strh	w0, [sp, #0x7a]
0000000000324a54	mov	w8, #0x61
0000000000324a58	strb	w8, [sp, #0x88]
0000000000324a5c	ldr	x0, [sp, #0x2a0]
0000000000324a60	mov	w1, #0x81d
0000000000324a64	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
0000000000324a68	bl	__ZNK9CDVariant8AsDoubleEv
0000000000324a6c	str	d0, [sp, #0x80]
0000000000324a70	ldr	x8, [sp, #0x2a0]
0000000000324a74	ldr	x0, [x8, #0x8]
0000000000324a78	mov	x8, sp
0000000000324a7c	bl	__ZNK12DocumentBase18GetForegroundColorEv
0000000000324a80	ldr	q0, [sp]
0000000000324a84	str	q0, [x21]
0000000000324a88	add	x0, sp, #0x50
0000000000324a8c	add	x1, sp, #0xa0
0000000000324a90	bl	0x573874 ; symbol stub for: __ZN12UTF8IteratorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000324a94	stp	xzr, xzr, [sp, #0x38]
0000000000324a98	str	xzr, [sp, #0x48]
0000000000324a9c	ldr	x22, [sp, #0xb8]
0000000000324aa0	ldr	x8, [sp, #0xc0]
0000000000324aa4	cmp	x22, x8
0000000000324aa8	b.eq	0x324b14
0000000000324aac	ldrb	w8, [x22]
0000000000324ab0	orr	w8, w8, #0x1
0000000000324ab4	strb	w8, [sp, #0x88]
0000000000324ab8	add	x0, sp, #0x50
0000000000324abc	bl	0x574b58 ; symbol stub for: __ZNK12UTF8Iterator12GetByteIndexEv
0000000000324ac0	strh	w0, [sp, #0x78]
0000000000324ac4	ldp	x23, x8, [sp, #0x40]
0000000000324ac8	cmp	x23, x8
0000000000324acc	b.eq	0x324af8
0000000000324ad0	ldur	q0, [sp, #0x78]
0000000000324ad4	ldrb	w8, [sp, #0x88]
0000000000324ad8	strb	w8, [x23, #0x10]
0000000000324adc	str	q0, [x23]
0000000000324ae0	add	x0, x23, #0x14
0000000000324ae4	mov	x1, x21
0000000000324ae8	bl	__ZN7CDColorC1ERKS_
0000000000324aec	add	x8, x23, #0x28
0000000000324af0	str	x8, [sp, #0x40]
0000000000324af4	b	0x324b04
0000000000324af8	add	x0, sp, #0x38
0000000000324afc	add	x1, sp, #0x78
0000000000324b00	bl	__ZNSt3__16vectorI19CaptionStyleElementNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
0000000000324b04	add	x0, sp, #0x50
0000000000324b08	bl	0x573850 ; symbol stub for: __ZN12UTF8Iterator4NextEv
0000000000324b0c	add	x22, x22, #0x1
0000000000324b10	b	0x324aa0
0000000000324b14	mov	x21, sp
0000000000324b18	mov	x0, sp
0000000000324b1c	add	x1, sp, #0xa0
0000000000324b20	add	x2, sp, #0x38
0000000000324b24	bl	__ZN12StyledStringIcEC2ERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERKNS1_6vectorI19CaptionStyleElementNS5_ISB_EEEE
0000000000324b28	add	x0, x20, #0x8
0000000000324b2c	add	x1, x21, #0x8
0000000000324b30	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000324b34	mov	x8, sp
0000000000324b38	cmp	x8, x20
0000000000324b3c	b.eq	0x324b60
0000000000324b40	add	x0, x20, #0x20
0000000000324b44	ldp	x1, x2, [sp, #0x20]
0000000000324b48	sub	x8, x2, x1
0000000000324b4c	asr	x8, x8, #3
0000000000324b50	mov	x9, #-0x3333333333333334
0000000000324b54	movk	x9, #0xcccd
0000000000324b58	mul	x3, x8, x9
0000000000324b5c	bl	__ZNSt3__16vectorI19CaptionStyleElementNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
0000000000324b60	mov	x0, sp
0000000000324b64	bl	__ZN12StyledStringIcED2Ev
0000000000324b68	add	x0, sp, #0xd0
0000000000324b6c	bl	0x575068 ; symbol stub for: __ZNK2cs19csFormulaProperties12GetMolWeightEv
0000000000324b70	ldr	d0, [x0]
0000000000324b74	str	d0, [x19]
0000000000324b78	ldr	x0, [sp, #0x38]
0000000000324b7c	cbz	x0, 0x324b88
0000000000324b80	str	x0, [sp, #0x40]
0000000000324b84	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000324b88	ldrsb	w8, [sp, #0xb7]
0000000000324b8c	tbz	w8, #0x1f, 0x324b98
0000000000324b90	ldr	x0, [sp, #0xa0]
0000000000324b94	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000324b98	ldr	x0, [sp, #0xb8]
0000000000324b9c	cbz	x0, 0x324ba8
0000000000324ba0	str	x0, [sp, #0xc0]
0000000000324ba4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000324ba8	add	x0, sp, #0xd0
0000000000324bac	bl	__ZN16MoleculeAnalyzerD2Ev
0000000000324bb0	adrp	x8, 859 ; 0x67f000
0000000000324bb4	add	x8, x8, #0x120
0000000000324bb8	add	x8, x8, #0x10
0000000000324bbc	str	x8, [sp, #0x290]
0000000000324bc0	add	x8, sp, #0x290
0000000000324bc4	add	x0, x8, #0x238
0000000000324bc8	ldr	x1, [sp, #0x4d0]
0000000000324bcc	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000324bd0	add	x0, sp, #0x290
0000000000324bd4	bl	__ZN11CdSelectionD2Ev
0000000000324bd8	ldur	x1, [x29, #-0x40]
0000000000324bdc	sub	x0, x29, #0x48
0000000000324be0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000324be4	add	sp, sp, #0x500
0000000000324be8	ldp	x29, x30, [sp, #0x30]
0000000000324bec	ldp	x20, x19, [sp, #0x20]
0000000000324bf0	ldp	x22, x21, [sp, #0x10]
0000000000324bf4	ldp	x24, x23, [sp], #0x40
0000000000324bf8	ret
0000000000324bfc	mov	x19, x0
0000000000324c00	ldr	x1, [sp, #0x298]
0000000000324c04	add	x0, sp, #0x290
0000000000324c08	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000324c0c	b	0x324c9c
0000000000324c10	b	0x324c2c
0000000000324c14	b	0x324c58
0000000000324c18	b	0x324c58
0000000000324c1c	b	0x324c4c
0000000000324c20	b	0x324c4c
0000000000324c24	mov	x19, x0
0000000000324c28	b	0x324c94
0000000000324c2c	mov	x19, x0
0000000000324c30	b	0x324c9c
0000000000324c34	mov	x19, x0
0000000000324c38	b	0x324c7c
0000000000324c3c	mov	x19, x0
0000000000324c40	mov	x0, sp
0000000000324c44	bl	__ZN12StyledStringIcED2Ev
0000000000324c48	b	0x324c5c
0000000000324c4c	mov	x19, x0
0000000000324c50	b	0x324c6c
0000000000324c54	b	0x324c58
0000000000324c58	mov	x19, x0
0000000000324c5c	ldr	x0, [sp, #0x38]
0000000000324c60	cbz	x0, 0x324c6c
0000000000324c64	str	x0, [sp, #0x40]
0000000000324c68	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000324c6c	ldrsb	w8, [sp, #0xb7]
0000000000324c70	tbz	w8, #0x1f, 0x324c7c
0000000000324c74	ldr	x0, [sp, #0xa0]
0000000000324c78	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000324c7c	ldr	x0, [sp, #0xb8]
0000000000324c80	cbz	x0, 0x324c8c
0000000000324c84	str	x0, [sp, #0xc0]
0000000000324c88	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000324c8c	add	x0, sp, #0xd0
0000000000324c90	bl	__ZN16MoleculeAnalyzerD2Ev
0000000000324c94	add	x0, sp, #0x290
0000000000324c98	bl	__ZN14CdSetSelectionD1Ev
0000000000324c9c	ldur	x1, [x29, #-0x40]
0000000000324ca0	sub	x0, x29, #0x48
0000000000324ca4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000324ca8	mov	x0, x19
0000000000324cac	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CReactionComponent::Update()`

- **符号原名**：`__ZN18CReactionComponent6UpdateEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：228 行

```asm
0000000000324e9c	sub	sp, sp, #0x130
0000000000324ea0	stp	d9, d8, [sp, #0xe0]
0000000000324ea4	stp	x28, x27, [sp, #0xf0]
0000000000324ea8	stp	x22, x21, [sp, #0x100]
0000000000324eac	stp	x20, x19, [sp, #0x110]
0000000000324eb0	stp	x29, x30, [sp, #0x120]
0000000000324eb4	add	x29, sp, #0x120
0000000000324eb8	mov	x19, x0
0000000000324ebc	ldr	x8, [x0, #0x90]
0000000000324ec0	ldr	x0, [x8, #0x70]
0000000000324ec4	ldr	w1, [x19, #0x9c]
0000000000324ec8	bl	__ZN4Page13GetObjectByIDEi
0000000000324ecc	cbz	x0, 0x325198
0000000000324ed0	mov	x20, x0
0000000000324ed4	stur	xzr, [x29, #-0x58]
0000000000324ed8	stur	wzr, [x29, #-0x80]
0000000000324edc	stur	xzr, [x29, #-0x78]
0000000000324ee0	sturb	wzr, [x29, #-0x70]
0000000000324ee4	sub	x8, x29, #0x80
0000000000324ee8	add	x0, x8, #0x14
0000000000324eec	mov	w1, #0x3
0000000000324ef0	bl	__ZN7CDColorC1E11ColorMethod
0000000000324ef4	ldr	x0, [x19, #0x90]
0000000000324ef8	ldr	x8, [x0]
0000000000324efc	ldr	x9, [x8, #0x308]
0000000000324f00	add	x8, sp, #0x8
0000000000324f04	blr	x9
0000000000324f08	ldur	q0, [sp, #0x8]
0000000000324f0c	stur	q0, [x29, #-0x6c]
0000000000324f10	mov	w8, #0x60
0000000000324f14	sturb	w8, [x29, #-0x70]
0000000000324f18	sturh	wzr, [x29, #-0x80]
0000000000324f1c	adrp	x1, 752 ; 0x614000
0000000000324f20	add	x1, x1, #0xcff ; literal pool for: ""
0000000000324f24	add	x0, sp, #0x8
0000000000324f28	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000324f2c	add	x0, sp, #0x68
0000000000324f30	add	x1, sp, #0x8
0000000000324f34	sub	x2, x29, #0x80
0000000000324f38	bl	__ZN12StyledStringIcEC2ERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERK19CaptionStyleElement
0000000000324f3c	ldrsb	w8, [sp, #0x1f]
0000000000324f40	tbz	w8, #0x1f, 0x324f4c
0000000000324f44	ldr	x0, [sp, #0x8]
0000000000324f48	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000324f4c	add	x21, sp, #0x68
0000000000324f50	add	x2, sp, #0x68
0000000000324f54	sub	x3, x29, #0x58
0000000000324f58	mov	x0, x19
0000000000324f5c	mov	x1, x20
0000000000324f60	bl	__ZN18CReactionComponent15AnalyzeMoleculeEPK8CDObjectR12StyledStringIcERd
0000000000324f64	mov	w8, #0x1
0000000000324f68	str	w8, [sp]
0000000000324f6c	add	x20, x19, #0x20
0000000000324f70	mov	x8, sp
0000000000324f74	stur	x8, [x29, #-0x48]
0000000000324f78	adrp	x2, 854 ; 0x67a000
0000000000324f7c	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000324f80	mov	x1, sp
0000000000324f84	sub	x3, x29, #0x48
0000000000324f88	sub	x4, x29, #0x50
0000000000324f8c	mov	x0, x20
0000000000324f90	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000324f94	ldr	x8, [x0, #0x28]
0000000000324f98	add	x1, x8, #0x78
0000000000324f9c	add	x0, sp, #0x8
0000000000324fa0	bl	__ZN9CDVariantC1ERKS_
0000000000324fa4	add	x8, sp, #0x50
0000000000324fa8	add	x0, sp, #0x8
0000000000324fac	bl	__ZNK9CDVariant8AsStringEv
0000000000324fb0	ldrb	w8, [sp, #0x87]
0000000000324fb4	sxtb	w9, w8
0000000000324fb8	ldr	x10, [sp, #0x78]
0000000000324fbc	cmp	w9, #0x0
0000000000324fc0	csel	x2, x10, x8, lt
0000000000324fc4	ldrb	w9, [sp, #0x67]
0000000000324fc8	sxtb	w22, w9
0000000000324fcc	ldr	x10, [sp, #0x58]
0000000000324fd0	cmp	w22, #0x0
0000000000324fd4	csel	x9, x10, x9, lt
0000000000324fd8	cmp	x2, x9
0000000000324fdc	b.ne	0x325020
0000000000324fe0	ldr	x9, [sp, #0x50]
0000000000324fe4	cmp	w22, #0x0
0000000000324fe8	add	x10, sp, #0x50
0000000000324fec	csel	x1, x9, x10, lt
0000000000324ff0	tbnz	w8, #0x7, 0x32502c
0000000000324ff4	cbz	x2, 0x3251b4
0000000000324ff8	add	x9, x21, #0x8
0000000000324ffc	sub	x8, x8, #0x1
0000000000325000	ldrb	w10, [x9], #0x1
0000000000325004	ldrb	w11, [x1], #0x1
0000000000325008	cmp	w10, w11
000000000032500c	cset	w21, ne
0000000000325010	ccmp	x8, #0x0, #0x4, eq
0000000000325014	sub	x8, x8, #0x1
0000000000325018	b.ne	0x325000
000000000032501c	b	0x32503c
0000000000325020	mov	w21, #0x1
0000000000325024	tbz	w22, #0x1f, 0x325048
0000000000325028	b	0x325040
000000000032502c	ldr	x0, [sp, #0x70]
0000000000325030	bl	0x575e84 ; symbol stub for: _memcmp
0000000000325034	cmp	w0, #0x0
0000000000325038	cset	w21, ne
000000000032503c	tbz	w22, #0x1f, 0x325048
0000000000325040	ldr	x0, [sp, #0x50]
0000000000325044	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000325048	add	x0, sp, #0x8
000000000032504c	bl	__ZN9CDVariantD1Ev
0000000000325050	ldur	d8, [x29, #-0x58]
0000000000325054	mov	w8, #0x2
0000000000325058	stur	w8, [x29, #-0x48]
000000000032505c	sub	x8, x29, #0x48
0000000000325060	str	x8, [sp, #0x50]
0000000000325064	adrp	x2, 853 ; 0x67a000
0000000000325068	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032506c	sub	x1, x29, #0x48
0000000000325070	add	x3, sp, #0x50
0000000000325074	mov	x4, sp
0000000000325078	mov	x0, x20
000000000032507c	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000325080	ldr	x8, [x0, #0x28]
0000000000325084	add	x1, x8, #0x78
0000000000325088	add	x0, sp, #0x8
000000000032508c	bl	__ZN9CDVariantC1ERKS_
0000000000325090	add	x0, sp, #0x8
0000000000325094	bl	__ZNK9CDVariant8AsDoubleEv
0000000000325098	fmov	d9, d0
000000000032509c	add	x0, sp, #0x8
00000000003250a0	bl	__ZN9CDVariantD1Ev
00000000003250a4	cbz	w21, 0x325138
00000000003250a8	ldr	x8, [x19, #0x90]
00000000003250ac	ldr	x8, [x8, #0x70]
00000000003250b0	ldr	x1, [x8, #0x8]
00000000003250b4	add	x0, sp, #0x8
00000000003250b8	bl	__ZN12UndoResetterC1EP12DocumentBase
00000000003250bc	mov	w21, #0x1
00000000003250c0	str	w21, [sp, #0x50]
00000000003250c4	add	x1, sp, #0x50
00000000003250c8	add	x2, sp, #0x68
00000000003250cc	mov	x0, x19
00000000003250d0	bl	__ZN18CReactionComponent16SetPropertyValueERK12PropertyTypeRK12StyledStringIcE
00000000003250d4	stur	w21, [x29, #-0x48]
00000000003250d8	sub	x8, x29, #0x48
00000000003250dc	str	x8, [sp, #0x50]
00000000003250e0	adrp	x2, 853 ; 0x67a000
00000000003250e4	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003250e8	sub	x1, x29, #0x48
00000000003250ec	add	x3, sp, #0x50
00000000003250f0	mov	x4, sp
00000000003250f4	mov	x0, x20
00000000003250f8	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000003250fc	ldr	x8, [x0, #0x28]
0000000000325100	ldr	x9, [x8, #0x18]
0000000000325104	cbz	x9, 0x325124
0000000000325108	ldp	x8, x9, [x9, #0x108]
000000000032510c	cmp	x8, #0x0
0000000000325110	ccmp	x8, x9, #0x4, ne
0000000000325114	b.eq	0x325124
0000000000325118	ldrb	w9, [x8, #0x10]
000000000032511c	orr	w9, w9, #0x1
0000000000325120	strb	w9, [x8, #0x10]
0000000000325124	add	x0, sp, #0x8
0000000000325128	bl	__ZN12UndoResetterD1Ev
000000000032512c	fcmp	d8, d9
0000000000325130	b.ne	0x325140
0000000000325134	b	0x325174
0000000000325138	fcmp	d8, d9
000000000032513c	b.eq	0x325190
0000000000325140	ldr	x8, [x19, #0x90]
0000000000325144	ldr	x8, [x8, #0x70]
0000000000325148	ldr	x1, [x8, #0x8]
000000000032514c	add	x0, sp, #0x8
0000000000325150	bl	__ZN12UndoResetterC1EP12DocumentBase
0000000000325154	mov	w8, #0x2
0000000000325158	str	w8, [sp, #0x50]
000000000032515c	add	x1, sp, #0x50
0000000000325160	mov	x0, x19
0000000000325164	fmov	d0, d8
0000000000325168	bl	__ZN18CReactionComponent16SetPropertyValueERK12PropertyTyped
000000000032516c	add	x0, sp, #0x8
0000000000325170	bl	__ZN12UndoResetterD1Ev
0000000000325174	mov	w8, #0x2
0000000000325178	str	w8, [sp, #0x8]
000000000032517c	ldr	x8, [x19]
0000000000325180	ldr	x8, [x8, #0x10]
0000000000325184	add	x1, sp, #0x8
0000000000325188	mov	x0, x19
000000000032518c	blr	x8
0000000000325190	add	x0, sp, #0x68
0000000000325194	bl	__ZN12StyledStringIcED2Ev
0000000000325198	ldp	x29, x30, [sp, #0x120]
000000000032519c	ldp	x20, x19, [sp, #0x110]
00000000003251a0	ldp	x22, x21, [sp, #0x100]
00000000003251a4	ldp	x28, x27, [sp, #0xf0]
00000000003251a8	ldp	d9, d8, [sp, #0xe0]
00000000003251ac	add	sp, sp, #0x130
00000000003251b0	ret
00000000003251b4	mov	w21, #0x0
00000000003251b8	tbz	w22, #0x1f, 0x325048
00000000003251bc	b	0x325040
00000000003251c0	b	0x3251cc
00000000003251c4	b	0x3251cc
00000000003251c8	b	0x325218
00000000003251cc	mov	x19, x0
00000000003251d0	add	x0, sp, #0x8
00000000003251d4	bl	__ZN12UndoResetterD1Ev
00000000003251d8	b	0x32521c
00000000003251dc	b	0x325218
00000000003251e0	b	0x325218
00000000003251e4	b	0x3251e8
00000000003251e8	mov	x19, x0
00000000003251ec	add	x0, sp, #0x8
00000000003251f0	bl	__ZN9CDVariantD1Ev
00000000003251f4	b	0x32521c
00000000003251f8	b	0x325218
00000000003251fc	mov	x19, x0
0000000000325200	ldrsb	w8, [sp, #0x1f]
0000000000325204	tbz	w8, #0x1f, 0x325224
0000000000325208	ldr	x0, [sp, #0x8]
000000000032520c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000325210	b	0x325224
0000000000325214	b	0x325218
0000000000325218	mov	x19, x0
000000000032521c	add	x0, sp, #0x68
0000000000325220	bl	__ZN12StyledStringIcED2Ev
0000000000325224	mov	x0, x19
0000000000325228	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CReactionComponent::SetPropertyValue(PropertyType const&, StyledString<char> const&)`

- **符号原名**：`__ZN18CReactionComponent16SetPropertyValueERK12PropertyTypeRK12StyledStringIcE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：217 行

```asm
000000000032527c	sub	sp, sp, #0x70
0000000000325280	stp	x24, x23, [sp, #0x30]
0000000000325284	stp	x22, x21, [sp, #0x40]
0000000000325288	stp	x20, x19, [sp, #0x50]
000000000032528c	stp	x29, x30, [sp, #0x60]
0000000000325290	add	x29, sp, #0x60
0000000000325294	mov	x20, x2
0000000000325298	mov	x19, x1
000000000032529c	add	x21, x0, #0x20
00000000003252a0	str	x1, [sp, #0x18]
00000000003252a4	adrp	x2, 853 ; 0x67a000
00000000003252a8	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003252ac	add	x3, sp, #0x18
00000000003252b0	mov	x4, sp
00000000003252b4	mov	x0, x21
00000000003252b8	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000003252bc	ldr	x8, [x0, #0x28]
00000000003252c0	cbz	x8, 0x325484
00000000003252c4	str	x19, [sp, #0x18]
00000000003252c8	adrp	x2, 853 ; 0x67a000
00000000003252cc	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003252d0	add	x3, sp, #0x18
00000000003252d4	mov	x4, sp
00000000003252d8	mov	x0, x21
00000000003252dc	mov	x1, x19
00000000003252e0	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000003252e4	ldr	x8, [x0, #0x28]
00000000003252e8	ldr	x19, [x8, #0x18]
00000000003252ec	cbz	x19, 0x3254e8
00000000003252f0	add	x21, x20, #0x8
00000000003252f4	ldrb	w9, [x19, #0x107]
00000000003252f8	sxtb	w8, w9
00000000003252fc	ldr	x10, [x19, #0xf8]
0000000000325300	cmp	w8, #0x0
0000000000325304	csel	x2, x10, x9, lt
0000000000325308	ldrb	w8, [x20, #0x1f]
000000000032530c	sxtb	w10, w8
0000000000325310	ldr	x11, [x20, #0x10]
0000000000325314	cmp	w10, #0x0
0000000000325318	csel	x8, x11, x8, lt
000000000032531c	cmp	x2, x8
0000000000325320	b.ne	0x3253b4
0000000000325324	add	x8, x19, #0xf0
0000000000325328	ldr	x11, [x21]
000000000032532c	cmp	w10, #0x0
0000000000325330	csel	x1, x11, x21, lt
0000000000325334	tbnz	w9, #0x7, 0x325364
0000000000325338	cbz	x2, 0x325370
000000000032533c	sub	x9, x9, #0x1
0000000000325340	ldrb	w10, [x8], #0x1
0000000000325344	ldrb	w11, [x1], #0x1
0000000000325348	cmp	w10, w11
000000000032534c	ccmp	x9, #0x0, #0x4, eq
0000000000325350	sub	x9, x9, #0x1
0000000000325354	b.ne	0x325340
0000000000325358	cmp	w10, w11
000000000032535c	b.eq	0x325370
0000000000325360	b	0x3253b4
0000000000325364	ldr	x0, [x8]
0000000000325368	bl	0x575e84 ; symbol stub for: _memcmp
000000000032536c	cbnz	w0, 0x3253b4
0000000000325370	ldp	x22, x24, [x20, #0x20]
0000000000325374	sub	x8, x24, x22
0000000000325378	ldp	x23, x9, [x19, #0x108]
000000000032537c	sub	x9, x9, x23
0000000000325380	cmp	x8, x9
0000000000325384	b.ne	0x3253b4
0000000000325388	cmp	x22, x24
000000000032538c	b.eq	0x32546c
0000000000325390	mov	x0, x22
0000000000325394	mov	x1, x23
0000000000325398	bl	__ZNK19CaptionStyleElementeqERKS_
000000000032539c	cbz	w0, 0x3253b0
00000000003253a0	add	x22, x22, #0x28
00000000003253a4	add	x23, x23, #0x28
00000000003253a8	cmp	x22, x24
00000000003253ac	b.ne	0x325390
00000000003253b0	tbnz	w0, #0x0, 0x32546c
00000000003253b4	mov	w0, #0x50
00000000003253b8	bl	0x5759bc ; symbol stub for: __Znwm
00000000003253bc	mov	x22, x0
00000000003253c0	mov	x1, x19
00000000003253c4	bl	__ZN13UndoTitleTextC1EP6CDText
00000000003253c8	ldr	x8, [x19]
00000000003253cc	ldr	x8, [x8, #0x1c8]
00000000003253d0	mov	x0, x19
00000000003253d4	mov	x1, x22
00000000003253d8	mov	w2, #0x0
00000000003253dc	blr	x8
00000000003253e0	ldr	x8, [x19]
00000000003253e4	ldr	x8, [x8, #0x480]
00000000003253e8	mov	x0, x19
00000000003253ec	mov	x1, x21
00000000003253f0	mov	w2, #0x0
00000000003253f4	blr	x8
00000000003253f8	stp	xzr, xzr, [sp, #0x18]
00000000003253fc	str	xzr, [sp, #0x28]
0000000000325400	ldp	x1, x2, [x20, #0x20]
0000000000325404	sub	x8, x2, x1
0000000000325408	asr	x8, x8, #3
000000000032540c	mov	x9, #-0x3333333333333334
0000000000325410	movk	x9, #0xcccd
0000000000325414	mul	x3, x8, x9
0000000000325418	add	x0, sp, #0x18
000000000032541c	bl	__ZNSt3__16vectorI19CaptionStyleElementNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
0000000000325420	ldp	x20, x21, [sp, #0x18]
0000000000325424	cmp	x20, x21
0000000000325428	b.eq	0x325450
000000000032542c	ldr	x8, [x19]
0000000000325430	ldr	x9, [x8, #0x308]
0000000000325434	mov	x8, sp
0000000000325438	mov	x0, x19
000000000032543c	blr	x9
0000000000325440	ldr	q0, [sp]
0000000000325444	stur	q0, [x20, #0x14]
0000000000325448	add	x20, x20, #0x28
000000000032544c	b	0x325424
0000000000325450	add	x1, sp, #0x18
0000000000325454	mov	x0, x19
0000000000325458	bl	__ZN6CDText9SetStylesERKNSt3__16vectorI19CaptionStyleElementNS0_9allocatorIS2_EEEE
000000000032545c	ldr	x0, [sp, #0x18]
0000000000325460	cbz	x0, 0x32546c
0000000000325464	str	x0, [sp, #0x20]
0000000000325468	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000032546c	ldp	x29, x30, [sp, #0x60]
0000000000325470	ldp	x20, x19, [sp, #0x50]
0000000000325474	ldp	x22, x21, [sp, #0x40]
0000000000325478	ldp	x24, x23, [sp, #0x30]
000000000032547c	add	sp, sp, #0x70
0000000000325480	ret
0000000000325484	mov	w0, #0x20
0000000000325488	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000032548c	mov	x20, x0
0000000000325490	adrp	x1, 775 ; 0x62c000
0000000000325494	add	x1, x1, #0xd3a ; literal pool for: "GetPropertyData(type)"
0000000000325498	add	x0, sp, #0x18
000000000032549c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003254a0	adrp	x1, 775 ; 0x62c000
00000000003254a4	add	x1, x1, #0xd50 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/CDStoichiometryGrid.cpp"
00000000003254a8	mov	x0, sp
00000000003254ac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003254b0	mov	w21, #0x1
00000000003254b4	add	x1, sp, #0x18
00000000003254b8	mov	x2, sp
00000000003254bc	mov	x0, x20
00000000003254c0	mov	w3, #0x393
00000000003254c4	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000003254c8	mov	w21, #0x0
00000000003254cc	adrp	x1, 853 ; 0x67a000
00000000003254d0	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000003254d4	adrp	x2, 852 ; 0x679000
00000000003254d8	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000003254dc	mov	x0, x20
00000000003254e0	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000003254e4	b	0x325548
00000000003254e8	mov	w0, #0x20
00000000003254ec	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000003254f0	mov	x20, x0
00000000003254f4	adrp	x1, 767 ; 0x624000
00000000003254f8	add	x1, x1, #0xf4d ; literal pool for: "t"
00000000003254fc	add	x0, sp, #0x18
0000000000325500	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000325504	adrp	x1, 775 ; 0x62c000
0000000000325508	add	x1, x1, #0xd50 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/CDStoichiometryGrid.cpp"
000000000032550c	mov	x0, sp
0000000000325510	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000325514	mov	w21, #0x1
0000000000325518	add	x1, sp, #0x18
000000000032551c	mov	x2, sp
0000000000325520	mov	x0, x20
0000000000325524	mov	w3, #0x396
0000000000325528	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
000000000032552c	mov	w21, #0x0
0000000000325530	adrp	x1, 853 ; 0x67a000
0000000000325534	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
0000000000325538	adrp	x2, 852 ; 0x679000
000000000032553c	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
0000000000325540	mov	x0, x20
0000000000325544	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000325548	brk	#0x1
000000000032554c	b	0x325554
0000000000325550	b	0x325588
0000000000325554	mov	x19, x0
0000000000325558	ldrsb	w8, [sp, #0x17]
000000000032555c	tbz	w8, #0x1f, 0x325568
0000000000325560	ldr	x0, [sp]
0000000000325564	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000325568	ldrsb	w8, [sp, #0x2f]
000000000032556c	tbz	w8, #0x1f, 0x325580
0000000000325570	ldr	x0, [sp, #0x18]
0000000000325574	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000325578	tbnz	w21, #0x0, 0x3255a8
000000000032557c	b	0x3255d8
0000000000325580	cbnz	w21, 0x3255a8
0000000000325584	b	0x3255d8
0000000000325588	mov	x19, x0
000000000032558c	ldrsb	w8, [sp, #0x2f]
0000000000325590	tbz	w8, #0x1f, 0x3255a8
0000000000325594	ldr	x0, [sp, #0x18]
0000000000325598	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000032559c	b	0x3255a8
00000000003255a0	b	0x3255a4
00000000003255a4	mov	x19, x0
00000000003255a8	mov	x0, x20
00000000003255ac	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000003255b0	b	0x3255d8
00000000003255b4	b	0x3255c4
00000000003255b8	mov	x19, x0
00000000003255bc	mov	x0, x22
00000000003255c0	b	0x3255d4
00000000003255c4	mov	x19, x0
00000000003255c8	ldr	x0, [sp, #0x18]
00000000003255cc	cbz	x0, 0x3255d8
00000000003255d0	str	x0, [sp, #0x20]
00000000003255d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003255d8	mov	x0, x19
00000000003255dc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CReactionComponent::GetSubIndexOfHit(cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN18CReactionComponent16GetSubIndexOfHitERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：160 行

```asm
0000000000325cac	stp	d15, d14, [sp, #-0x80]!
0000000000325cb0	stp	d13, d12, [sp, #0x10]
0000000000325cb4	stp	d11, d10, [sp, #0x20]
0000000000325cb8	stp	d9, d8, [sp, #0x30]
0000000000325cbc	stp	x24, x23, [sp, #0x40]
0000000000325cc0	stp	x22, x21, [sp, #0x50]
0000000000325cc4	stp	x20, x19, [sp, #0x60]
0000000000325cc8	stp	x29, x30, [sp, #0x70]
0000000000325ccc	add	x29, sp, #0x70
0000000000325cd0	ldrb	w8, [x0, #0x98]
0000000000325cd4	cbz	w8, 0x325f00
0000000000325cd8	mov	x19, x1
0000000000325cdc	mov	x20, x0
0000000000325ce0	ldp	d3, d2, [x0, #0x48]
0000000000325ce4	ldp	d5, d4, [x0, #0x38]
0000000000325ce8	ldp	d0, d1, [x1]
0000000000325cec	adrp	x8, 611 ; 0x588000
0000000000325cf0	ldr	d9, [x8, #0x3a0]
0000000000325cf4	fadd	d6, d0, d9
0000000000325cf8	fadd	d2, d2, d9
0000000000325cfc	fadd	d7, d1, d9
0000000000325d00	fadd	d3, d3, d9
0000000000325d04	fcmp	d4, d6
0000000000325d08	fccmp	d2, d0, #0x4, ls
0000000000325d0c	fccmp	d5, d7, #0x2, gt
0000000000325d10	fccmp	d3, d1, #0x4, ls
0000000000325d14	b.le	0x325f00
0000000000325d18	ldr	x23, [x20, #0x20]
0000000000325d1c	add	x22, x20, #0x28
0000000000325d20	cmp	x23, x22
0000000000325d24	b.eq	0x325f00
0000000000325d28	mov	w21, #-0x1
0000000000325d2c	adrp	x8, 611 ; 0x588000
0000000000325d30	ldr	d10, [x8, #0x530]
0000000000325d34	ldr	x8, [x23, #0x28]
0000000000325d38	cbz	x8, 0x325d44
0000000000325d3c	ldrb	w9, [x8, #0x10a]
0000000000325d40	cbz	w9, 0x325d80
0000000000325d44	ldr	x9, [x23, #0x8]
0000000000325d48	cbz	x9, 0x325d5c
0000000000325d4c	mov	x8, x9
0000000000325d50	ldr	x9, [x9]
0000000000325d54	cbnz	x9, 0x325d4c
0000000000325d58	b	0x325d70
0000000000325d5c	ldr	x8, [x23, #0x10]
0000000000325d60	ldr	x9, [x8]
0000000000325d64	cmp	x9, x23
0000000000325d68	mov	x23, x8
0000000000325d6c	b.ne	0x325d5c
0000000000325d70	mov	x23, x8
0000000000325d74	cmp	x8, x22
0000000000325d78	b.ne	0x325d34
0000000000325d7c	b	0x325f04
0000000000325d80	ldrb	w9, [x8, #0x108]
0000000000325d84	cbz	w9, 0x325d44
0000000000325d88	ldp	d13, d12, [x8, #0x58]
0000000000325d8c	ldp	d11, d14, [x8, #0x68]
0000000000325d90	fadd	d2, d0, d9
0000000000325d94	fadd	d3, d14, d9
0000000000325d98	fadd	d4, d1, d9
0000000000325d9c	fadd	d5, d11, d9
0000000000325da0	fcmp	d12, d2
0000000000325da4	fccmp	d3, d0, #0x4, ls
0000000000325da8	fccmp	d13, d4, #0x2, gt
0000000000325dac	fccmp	d5, d1, #0x4, ls
0000000000325db0	b.le	0x325d44
0000000000325db4	ldr	w8, [x23, #0x20]
0000000000325db8	ldr	w9, [x20, #0x70]
0000000000325dbc	lsl	w9, w9, #8
0000000000325dc0	add	w21, w9, w8, lsl #16
0000000000325dc4	ldr	x0, [x20, #0x90]
0000000000325dc8	bl	__ZNK8CDObject18GetInternToleranceEv
0000000000325dcc	fmov	d8, d0
0000000000325dd0	ldr	x0, [x20, #0x90]
0000000000325dd4	bl	__ZNK8CDObject18GetInternToleranceEv
0000000000325dd8	fmul	d2, d8, d0
0000000000325ddc	ldp	d0, d1, [x19]
0000000000325de0	fsub	d5, d14, d14
0000000000325de4	fsub	d3, d11, d13
0000000000325de8	fmul	d4, d3, d3
0000000000325dec	fmadd	d7, d5, d5, d4
0000000000325df0	fcmp	d7, d10
0000000000325df4	fsub	d16, d0, d14
0000000000325df8	fsub	d6, d1, d13
0000000000325dfc	fneg	d6, d6
0000000000325e00	fmul	d5, d5, d6
0000000000325e04	fmadd	d5, d16, d3, d5
0000000000325e08	fmul	d5, d5, d5
0000000000325e0c	fdiv	d5, d5, d7
0000000000325e10	fabs	d5, d5
0000000000325e14	fsub	d7, d14, d0
0000000000325e18	fsub	d16, d13, d1
0000000000325e1c	fmul	d17, d16, d16
0000000000325e20	fmadd	d7, d7, d7, d17
0000000000325e24	fcsel	d5, d5, d7, pl
0000000000325e28	fcmp	d5, d2
0000000000325e2c	b.ls	0x325ee8
0000000000325e30	fsub	d5, d14, d12
0000000000325e34	fsub	d16, d13, d13
0000000000325e38	fmul	d7, d16, d16
0000000000325e3c	fmadd	d18, d5, d5, d7
0000000000325e40	fcmp	d18, d10
0000000000325e44	fsub	d7, d0, d12
0000000000325e48	fmul	d19, d5, d6
0000000000325e4c	fmadd	d16, d7, d16, d19
0000000000325e50	fmul	d16, d16, d16
0000000000325e54	fdiv	d16, d16, d18
0000000000325e58	fabs	d18, d16
0000000000325e5c	fsub	d16, d12, d0
0000000000325e60	fmadd	d17, d16, d16, d17
0000000000325e64	fcsel	d18, d18, d17, pl
0000000000325e68	fcmp	d18, d2
0000000000325e6c	b.ls	0x325ef0
0000000000325e70	fsub	d18, d12, d12
0000000000325e74	fmadd	d4, d18, d18, d4
0000000000325e78	fcmp	d4, d10
0000000000325e7c	fmul	d6, d18, d6
0000000000325e80	fmadd	d3, d7, d3, d6
0000000000325e84	fmul	d3, d3, d3
0000000000325e88	fdiv	d3, d3, d4
0000000000325e8c	fabs	d3, d3
0000000000325e90	fcsel	d3, d3, d17, pl
0000000000325e94	fcmp	d3, d2
0000000000325e98	b.ls	0x325ef8
0000000000325e9c	fsub	d3, d11, d11
0000000000325ea0	fmul	d4, d3, d3
0000000000325ea4	fmadd	d4, d5, d5, d4
0000000000325ea8	fcmp	d4, d10
0000000000325eac	fsub	d6, d1, d11
0000000000325eb0	fneg	d6, d6
0000000000325eb4	fmul	d5, d5, d6
0000000000325eb8	fmadd	d3, d7, d3, d5
0000000000325ebc	fmul	d3, d3, d3
0000000000325ec0	fdiv	d3, d3, d4
0000000000325ec4	fabs	d3, d3
0000000000325ec8	fsub	d4, d11, d1
0000000000325ecc	fmul	d4, d4, d4
0000000000325ed0	fmadd	d4, d16, d16, d4
0000000000325ed4	fcsel	d3, d3, d4, pl
0000000000325ed8	fcmp	d3, d2
0000000000325edc	b.hi	0x325d44
0000000000325ee0	orr	w21, w21, #0x4
0000000000325ee4	b	0x325d44
0000000000325ee8	orr	w21, w21, #0x2
0000000000325eec	b	0x325d44
0000000000325ef0	orr	w21, w21, #0x1
0000000000325ef4	b	0x325d44
0000000000325ef8	orr	w21, w21, #0x8
0000000000325efc	b	0x325d44
0000000000325f00	mov	w21, #-0x1
0000000000325f04	mov	x0, x21
0000000000325f08	ldp	x29, x30, [sp, #0x70]
0000000000325f0c	ldp	x20, x19, [sp, #0x60]
0000000000325f10	ldp	x22, x21, [sp, #0x50]
0000000000325f14	ldp	x24, x23, [sp, #0x40]
0000000000325f18	ldp	d9, d8, [sp, #0x30]
0000000000325f1c	ldp	d11, d10, [sp, #0x20]
0000000000325f20	ldp	d13, d12, [sp, #0x10]
0000000000325f24	ldp	d15, d14, [sp], #0x80
0000000000325f28	ret
```

### `CReactionComponent::SetPropertyTypeVisibility(PropertyType const&, bool)`

- **符号原名**：`__ZN18CReactionComponent25SetPropertyTypeVisibilityERK12PropertyTypeb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：133 行

```asm
0000000000325fc8	sub	sp, sp, #0x140
0000000000325fcc	stp	d9, d8, [sp, #0xf0]
0000000000325fd0	stp	x24, x23, [sp, #0x100]
0000000000325fd4	stp	x22, x21, [sp, #0x110]
0000000000325fd8	stp	x20, x19, [sp, #0x120]
0000000000325fdc	stp	x29, x30, [sp, #0x130]
0000000000325fe0	add	x29, sp, #0x130
0000000000325fe4	mov	x21, x2
0000000000325fe8	mov	x19, x1
0000000000325fec	add	x20, x0, #0x20
0000000000325ff0	str	x1, [sp, #0x98]
0000000000325ff4	adrp	x22, 853 ; 0x67a000
0000000000325ff8	ldr	x22, [x22, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000325ffc	add	x3, sp, #0x98
0000000000326000	add	x4, sp, #0x50
0000000000326004	mov	x0, x20
0000000000326008	mov	x2, x22
000000000032600c	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000326010	ldr	x23, [x0, #0x28]
0000000000326014	ldrb	w8, [x23, #0x10a]
0000000000326018	cmp	w8, #0x0
000000000032601c	cset	w8, eq
0000000000326020	and	w21, w8, w21
0000000000326024	ldr	x0, [x23, #0x18]
0000000000326028	ldr	x8, [x0]
000000000032602c	ldr	x8, [x8, #0x28]
0000000000326030	mov	x1, x21
0000000000326034	blr	x8
0000000000326038	strb	w21, [x23, #0x108]
000000000032603c	str	x19, [sp, #0x50]
0000000000326040	add	x3, sp, #0x50
0000000000326044	add	x4, sp, #0x8
0000000000326048	mov	x0, x20
000000000032604c	mov	x1, x19
0000000000326050	mov	x2, x22
0000000000326054	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000326058	ldr	x8, [x0, #0x28]
000000000032605c	add	x1, x8, #0x78
0000000000326060	add	x0, sp, #0x98
0000000000326064	bl	__ZN9CDVariantC1ERKS_
0000000000326068	ldr	w8, [sp, #0xdc]
000000000032606c	cmp	w8, #0x3
0000000000326070	b.ne	0x326180
0000000000326074	str	x19, [sp, #0x8]
0000000000326078	adrp	x2, 852 ; 0x67a000
000000000032607c	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000326080	add	x3, sp, #0x8
0000000000326084	sub	x4, x29, #0x48
0000000000326088	mov	x0, x20
000000000032608c	mov	x1, x19
0000000000326090	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000326094	ldr	x8, [x0, #0x28]
0000000000326098	add	x1, x8, #0x78
000000000032609c	add	x0, sp, #0x50
00000000003260a0	bl	__ZN9CDVariantC1ERKS_
00000000003260a4	add	x0, sp, #0x50
00000000003260a8	bl	__ZNK9CDVariant8AsDoubleEv
00000000003260ac	fmov	d8, d0
00000000003260b0	stur	x19, [x29, #-0x48]
00000000003260b4	adrp	x2, 852 ; 0x67a000
00000000003260b8	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003260bc	sub	x3, x29, #0x48
00000000003260c0	sub	x4, x29, #0x50
00000000003260c4	mov	x0, x20
00000000003260c8	mov	x1, x19
00000000003260cc	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000003260d0	ldr	x8, [x0, #0x28]
00000000003260d4	add	x1, x8, #0xc0
00000000003260d8	add	x0, sp, #0x8
00000000003260dc	bl	__ZN9CDVariantC1ERKS_
00000000003260e0	add	x0, sp, #0x8
00000000003260e4	bl	__ZNK9CDVariant8AsDoubleEv
00000000003260e8	fcmp	d8, d0
00000000003260ec	b.ne	0x326170
00000000003260f0	stur	x19, [x29, #-0x48]
00000000003260f4	adrp	x2, 852 ; 0x67a000
00000000003260f8	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003260fc	sub	x3, x29, #0x48
0000000000326100	sub	x4, x29, #0x50
0000000000326104	mov	x0, x20
0000000000326108	mov	x1, x19
000000000032610c	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000326110	ldr	x8, [x0, #0x28]
0000000000326114	ldrb	w21, [x8, #0x109]
0000000000326118	add	x0, sp, #0x8
000000000032611c	bl	__ZN9CDVariantD1Ev
0000000000326120	add	x0, sp, #0x50
0000000000326124	bl	__ZN9CDVariantD1Ev
0000000000326128	add	x0, sp, #0x98
000000000032612c	bl	__ZN9CDVariantD1Ev
0000000000326130	cbnz	w21, 0x326188
0000000000326134	str	x19, [sp, #0x98]
0000000000326138	adrp	x2, 852 ; 0x67a000
000000000032613c	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000326140	add	x3, sp, #0x98
0000000000326144	add	x4, sp, #0x50
0000000000326148	mov	x0, x20
000000000032614c	mov	x1, x19
0000000000326150	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000326154	ldr	x8, [x0, #0x28]
0000000000326158	ldr	x0, [x8, #0x18]
000000000032615c	ldr	x8, [x0]
0000000000326160	ldr	x8, [x8, #0x28]
0000000000326164	mov	w1, #0x0
0000000000326168	blr	x8
000000000032616c	b	0x326188
0000000000326170	add	x0, sp, #0x8
0000000000326174	bl	__ZN9CDVariantD1Ev
0000000000326178	add	x0, sp, #0x50
000000000032617c	bl	__ZN9CDVariantD1Ev
0000000000326180	add	x0, sp, #0x98
0000000000326184	bl	__ZN9CDVariantD1Ev
0000000000326188	ldp	x29, x30, [sp, #0x130]
000000000032618c	ldp	x20, x19, [sp, #0x120]
0000000000326190	ldp	x22, x21, [sp, #0x110]
0000000000326194	ldp	x24, x23, [sp, #0x100]
0000000000326198	ldp	d9, d8, [sp, #0xf0]
000000000032619c	add	sp, sp, #0x140
00000000003261a0	ret
00000000003261a4	b	0x3261b8
00000000003261a8	mov	x19, x0
00000000003261ac	add	x0, sp, #0x8
00000000003261b0	bl	__ZN9CDVariantD1Ev
00000000003261b4	b	0x3261bc
00000000003261b8	mov	x19, x0
00000000003261bc	add	x0, sp, #0x50
00000000003261c0	bl	__ZN9CDVariantD1Ev
00000000003261c4	b	0x3261cc
00000000003261c8	mov	x19, x0
00000000003261cc	add	x0, sp, #0x98
00000000003261d0	bl	__ZN9CDVariantD1Ev
00000000003261d4	mov	x0, x19
00000000003261d8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CReactionComponent::AddProperty(PropertyType const&, CDVariant const&, bool, bool)`

- **符号原名**：`__ZN18CReactionComponent11AddPropertyERK12PropertyTypeRK9CDVariantbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：113 行

```asm
000000000032671c	sub	sp, sp, #0x60
0000000000326720	stp	x26, x25, [sp, #0x10]
0000000000326724	stp	x24, x23, [sp, #0x20]
0000000000326728	stp	x22, x21, [sp, #0x30]
000000000032672c	stp	x20, x19, [sp, #0x40]
0000000000326730	stp	x29, x30, [sp, #0x50]
0000000000326734	add	x29, sp, #0x50
0000000000326738	mov	x24, x4
000000000032673c	mov	x22, x3
0000000000326740	mov	x23, x2
0000000000326744	mov	x19, x1
0000000000326748	mov	x21, x0
000000000032674c	mov	w0, #0x130
0000000000326750	bl	0x5759bc ; symbol stub for: __Znwm
0000000000326754	mov	x20, x0
0000000000326758	mov	x1, x21
000000000032675c	mov	x2, x19
0000000000326760	bl	__ZN13CPropertyDataC2EPK18CReactionComponentRK12PropertyType
0000000000326764	eor	w25, w24, #0x1
0000000000326768	ldrb	w8, [x20, #0x10a]
000000000032676c	cmp	w8, #0x0
0000000000326770	cset	w8, eq
0000000000326774	and	w26, w8, w25
0000000000326778	ldr	x0, [x20, #0x18]
000000000032677c	ldr	x8, [x0]
0000000000326780	ldr	x8, [x8, #0x28]
0000000000326784	mov	x1, x26
0000000000326788	blr	x8
000000000032678c	strb	w26, [x20, #0x108]
0000000000326790	ldrb	w8, [x20, #0x10a]
0000000000326794	cmp	w8, w24
0000000000326798	b.eq	0x3267b8
000000000032679c	strb	w24, [x20, #0x10a]
00000000003267a0	ldr	x0, [x20, #0x18]
00000000003267a4	ldr	x8, [x0]
00000000003267a8	ldr	x8, [x8, #0x28]
00000000003267ac	mov	x1, x25
00000000003267b0	blr	x8
00000000003267b4	strb	w25, [x20, #0x108]
00000000003267b8	mov	x0, x20
00000000003267bc	mov	x1, x23
00000000003267c0	mov	w2, #0x1
00000000003267c4	bl	__ZN13CPropertyData8SetValueERK9CDVariantb
00000000003267c8	strb	w22, [x20, #0x10b]
00000000003267cc	ldr	x0, [x20, #0x18]
00000000003267d0	eor	w8, w22, #0x1
00000000003267d4	strb	w8, [sp]
00000000003267d8	ldr	x8, [x0]
00000000003267dc	ldr	x8, [x8, #0x498]
00000000003267e0	mov	x1, sp
00000000003267e4	blr	x8
00000000003267e8	mov	x0, x21
00000000003267ec	ldr	x9, [x0, #0x18]!
00000000003267f0	ldur	x8, [x0, #-0x8]
00000000003267f4	cmp	x8, x9
00000000003267f8	b.eq	0x326808
00000000003267fc	str	x20, [x8], #0x8
0000000000326800	str	x8, [x21, #0x10]
0000000000326804	b	0x326890
0000000000326808	sub	x22, x0, #0x10
000000000032680c	ldr	x9, [x22]
0000000000326810	sub	x8, x8, x9
0000000000326814	asr	x23, x8, #3
0000000000326818	add	x9, x23, #0x1
000000000032681c	lsr	x10, x9, #61
0000000000326820	cbnz	x10, 0x3268c4
0000000000326824	asr	x10, x8, #2
0000000000326828	cmp	x10, x9
000000000032682c	csel	x9, x10, x9, hi
0000000000326830	mov	x10, #0x7ffffffffffffff8
0000000000326834	mov	x11, #0x1fffffffffffffff
0000000000326838	cmp	x8, x10
000000000032683c	csel	x1, x9, x11, lo
0000000000326840	cbz	x1, 0x32684c
0000000000326844	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP13CPropertyDataEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000326848	b	0x326850
000000000032684c	mov	x0, #0x0
0000000000326850	add	x9, x0, x23, lsl #3
0000000000326854	add	x8, x0, x1, lsl #3
0000000000326858	mov	x10, x9
000000000032685c	str	x20, [x10], #0x8
0000000000326860	ldp	x11, x0, [x21, #0x8]
0000000000326864	cmp	x0, x11
0000000000326868	b.eq	0x326880
000000000032686c	ldr	x12, [x0, #-0x8]!
0000000000326870	str	x12, [x9, #-0x8]!
0000000000326874	cmp	x0, x11
0000000000326878	b.ne	0x32686c
000000000032687c	ldr	x0, [x22]
0000000000326880	stp	x9, x10, [x21, #0x8]
0000000000326884	str	x8, [x21, #0x18]
0000000000326888	cbz	x0, 0x326890
000000000032688c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000326890	add	x0, x21, #0x20
0000000000326894	ldr	w8, [x19]
0000000000326898	stp	x8, x20, [sp]
000000000032689c	mov	x1, sp
00000000003268a0	mov	x2, sp
00000000003268a4	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JNS_4pairIS2_S4_EEEEENSE_INS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000003268a8	ldp	x29, x30, [sp, #0x50]
00000000003268ac	ldp	x20, x19, [sp, #0x40]
00000000003268b0	ldp	x22, x21, [sp, #0x30]
00000000003268b4	ldp	x24, x23, [sp, #0x20]
00000000003268b8	ldp	x26, x25, [sp, #0x10]
00000000003268bc	add	sp, sp, #0x60
00000000003268c0	ret
00000000003268c4	mov	x0, x22
00000000003268c8	bl	__ZNKSt3__16vectorIP13CPropertyDataNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
00000000003268cc	mov	x19, x0
00000000003268d0	mov	x0, x20
00000000003268d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003268d8	mov	x0, x19
00000000003268dc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CReactionComponent::Draw(CwPortBase&)`

- **符号原名**：`__ZN18CReactionComponent4DrawER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：98 行

```asm
000000000032652c	sub	sp, sp, #0xc0
0000000000326530	stp	x22, x21, [sp, #0x90]
0000000000326534	stp	x20, x19, [sp, #0xa0]
0000000000326538	stp	x29, x30, [sp, #0xb0]
000000000032653c	add	x29, sp, #0xb0
0000000000326540	ldrb	w8, [x0, #0x98]
0000000000326544	cbz	w8, 0x32667c
0000000000326548	mov	x19, x1
000000000032654c	mov	x20, x0
0000000000326550	ldur	q0, [x0, #0x38]
0000000000326554	str	q0, [sp, #0x10]
0000000000326558	stur	q0, [x29, #-0x40]
000000000032655c	ldr	d0, [x0, #0x50]
0000000000326560	stur	d0, [x29, #-0x28]
0000000000326564	ldr	x21, [x0, #0x90]
0000000000326568	mov	x0, x21
000000000032656c	bl	__ZNK19CDStoichiometryGrid21GetMaxComponentHeightEv
0000000000326570	ldr	q1, [sp, #0x10]
0000000000326574	fadd	d0, d1, d0
0000000000326578	stur	d0, [x29, #-0x30]
000000000032657c	ldr	x8, [x21]
0000000000326580	ldr	x9, [x8, #0x370]
0000000000326584	add	x8, sp, #0x50
0000000000326588	sub	x1, x29, #0x40
000000000032658c	mov	x0, x21
0000000000326590	blr	x9
0000000000326594	ldr	x0, [x20, #0x90]
0000000000326598	ldr	x8, [x0]
000000000032659c	ldr	x9, [x8, #0x308]
00000000003265a0	add	x8, sp, #0x20
00000000003265a4	blr	x9
00000000003265a8	ldr	x8, [x20, #0x90]
00000000003265ac	ldrb	w2, [x8, #0x3b]
00000000003265b0	add	x1, sp, #0x20
00000000003265b4	mov	x0, x19
00000000003265b8	bl	__ZN10CwPortBase14ChoosePenColorERK7CDColorb
00000000003265bc	ldr	x0, [x20, #0x90]
00000000003265c0	ldr	x8, [x0]
00000000003265c4	ldr	x8, [x8, #0x50]
00000000003265c8	mov	w1, #0x807
00000000003265cc	blr	x8
00000000003265d0	bl	__ZNK9CDVariant8AsDoubleEv
00000000003265d4	movi	d1, #0000000000000000
00000000003265d8	fmov	d2, #1.00000000
00000000003265dc	mov	x0, x19
00000000003265e0	bl	__Z9MyPenSizeR10CwPortBaseddd
00000000003265e4	add	x1, sp, #0x50
00000000003265e8	mov	x0, x19
00000000003265ec	bl	__ZN10CwPortBase9FramePolyERK6CwPoly
00000000003265f0	ldp	x21, x8, [x20, #0x8]
00000000003265f4	cmp	x21, x8
00000000003265f8	b.eq	0x32666c
00000000003265fc	mov	w22, #0x1
0000000000326600	mov	x9, #0x10000000000000
0000000000326604	dup.2d	v1, x9
0000000000326608	mov	x9, #0x7fefffffffffffff
000000000032660c	dup.2d	v0, x9
0000000000326610	stp	q0, q1, [sp]
0000000000326614	ldr	x9, [x21]
0000000000326618	ldrb	w10, [x9, #0x10a]
000000000032661c	cbnz	w10, 0x326660
0000000000326620	ldrb	w10, [x9, #0x108]
0000000000326624	cbz	w10, 0x326660
0000000000326628	ldr	x0, [x9, #0x18]
000000000032662c	str	xzr, [sp, #0x20]
0000000000326630	strb	w22, [sp, #0x24]
0000000000326634	ldr	q0, [sp, #0x10]
0000000000326638	stur	q0, [sp, #0x28]
000000000032663c	ldr	q0, [sp]
0000000000326640	stur	q0, [sp, #0x38]
0000000000326644	str	xzr, [sp, #0x48]
0000000000326648	ldr	x8, [x0]
000000000032664c	ldr	x8, [x8, #0x238]
0000000000326650	add	x2, sp, #0x20
0000000000326654	mov	x1, x19
0000000000326658	blr	x8
000000000032665c	ldr	x8, [x20, #0x10]
0000000000326660	add	x21, x21, #0x8
0000000000326664	cmp	x21, x8
0000000000326668	b.ne	0x326614
000000000032666c	ldr	x0, [sp, #0x50]
0000000000326670	cbz	x0, 0x32667c
0000000000326674	str	x0, [sp, #0x58]
0000000000326678	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000032667c	ldp	x29, x30, [sp, #0xb0]
0000000000326680	ldp	x20, x19, [sp, #0xa0]
0000000000326684	ldp	x22, x21, [sp, #0x90]
0000000000326688	add	sp, sp, #0xc0
000000000032668c	ret
0000000000326690	b	0x326698
0000000000326694	b	0x326698
0000000000326698	mov	x19, x0
000000000032669c	ldr	x0, [sp, #0x50]
00000000003266a0	cbz	x0, 0x3266ac
00000000003266a4	str	x0, [sp, #0x58]
00000000003266a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003266ac	mov	x0, x19
00000000003266b0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CReactionComponent::Select(PropertyType const&)`

- **符号原名**：`__ZN18CReactionComponent6SelectERK12PropertyType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：84 行

```asm
00000000003263dc	sub	sp, sp, #0x80
00000000003263e0	stp	x24, x23, [sp, #0x40]
00000000003263e4	stp	x22, x21, [sp, #0x50]
00000000003263e8	stp	x20, x19, [sp, #0x60]
00000000003263ec	stp	x29, x30, [sp, #0x70]
00000000003263f0	add	x29, sp, #0x70
00000000003263f4	mov	x19, x1
00000000003263f8	mov	x21, x0
00000000003263fc	bl	__ZN18CReactionComponent9CanSelectERK12PropertyType
0000000000326400	cbz	w0, 0x326514
0000000000326404	add	x20, x21, #0x20
0000000000326408	str	x19, [sp, #0x8]
000000000032640c	adrp	x2, 852 ; 0x67a000
0000000000326410	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000326414	add	x3, sp, #0x8
0000000000326418	add	x4, sp, #0x38
000000000032641c	mov	x0, x20
0000000000326420	mov	x1, x19
0000000000326424	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000326428	ldr	x8, [x0, #0x28]
000000000032642c	ldr	x8, [x8, #0x18]
0000000000326430	ldrb	w8, [x8, #0x3c]
0000000000326434	cbnz	w8, 0x3264e0
0000000000326438	ldr	x8, [x21, #0x90]
000000000032643c	ldr	x0, [x8, #0x70]
0000000000326440	bl	__ZNK4Page7GetPortEv
0000000000326444	mov	x21, x0
0000000000326448	str	x19, [sp, #0x8]
000000000032644c	adrp	x22, 852 ; 0x67a000
0000000000326450	ldr	x22, [x22, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000326454	add	x3, sp, #0x8
0000000000326458	add	x4, sp, #0x38
000000000032645c	mov	x0, x20
0000000000326460	mov	x1, x19
0000000000326464	mov	x2, x22
0000000000326468	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032646c	ldr	x8, [x0, #0x28]
0000000000326470	ldr	x0, [x8, #0x18]
0000000000326474	ldr	x8, [x0]
0000000000326478	ldr	x8, [x8, #0x28]
000000000032647c	mov	w23, #0x1
0000000000326480	mov	w1, #0x1
0000000000326484	blr	x8
0000000000326488	str	x19, [sp, #0x8]
000000000032648c	add	x3, sp, #0x8
0000000000326490	add	x4, sp, #0x38
0000000000326494	mov	x0, x20
0000000000326498	mov	x1, x19
000000000032649c	mov	x2, x22
00000000003264a0	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000003264a4	ldr	x8, [x0, #0x28]
00000000003264a8	ldr	x0, [x8, #0x18]
00000000003264ac	str	xzr, [sp, #0x8]
00000000003264b0	strb	w23, [sp, #0xc]
00000000003264b4	mov	x8, #0x10000000000000
00000000003264b8	dup.2d	v1, x8
00000000003264bc	mov	x8, #0x7fefffffffffffff
00000000003264c0	dup.2d	v0, x8
00000000003264c4	stp	q1, q0, [sp, #0x10]
00000000003264c8	str	xzr, [sp, #0x30]
00000000003264cc	ldr	x8, [x0]
00000000003264d0	ldr	x8, [x8, #0x238]
00000000003264d4	add	x2, sp, #0x8
00000000003264d8	mov	x1, x21
00000000003264dc	blr	x8
00000000003264e0	str	x19, [sp, #0x8]
00000000003264e4	adrp	x2, 852 ; 0x67a000
00000000003264e8	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003264ec	add	x3, sp, #0x8
00000000003264f0	add	x4, sp, #0x38
00000000003264f4	mov	x0, x20
00000000003264f8	mov	x1, x19
00000000003264fc	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000326500	ldr	x8, [x0, #0x28]
0000000000326504	ldr	x0, [x8, #0x18]
0000000000326508	ldr	x8, [x0]
000000000032650c	ldr	x8, [x8, #0x320]
0000000000326510	blr	x8
0000000000326514	ldp	x29, x30, [sp, #0x70]
0000000000326518	ldp	x20, x19, [sp, #0x60]
000000000032651c	ldp	x22, x21, [sp, #0x50]
0000000000326520	ldp	x24, x23, [sp, #0x40]
0000000000326524	add	sp, sp, #0x80
0000000000326528	ret
```

### `CReactionComponent::ClearProperty(PropertyType const&, bool)`

- **符号原名**：`__ZN18CReactionComponent13ClearPropertyERK12PropertyTypeb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：68 行

```asm
0000000000326b2c	sub	sp, sp, #0x90
0000000000326b30	stp	x22, x21, [sp, #0x60]
0000000000326b34	stp	x20, x19, [sp, #0x70]
0000000000326b38	stp	x29, x30, [sp, #0x80]
0000000000326b3c	add	x29, sp, #0x80
0000000000326b40	mov	x22, x2
0000000000326b44	mov	x19, x1
0000000000326b48	mov	x20, x0
0000000000326b4c	add	x21, x0, #0x20
0000000000326b50	str	x1, [sp, #0x8]
0000000000326b54	adrp	x2, 852 ; 0x67a000
0000000000326b58	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000326b5c	add	x3, sp, #0x8
0000000000326b60	sub	x4, x29, #0x28
0000000000326b64	mov	x0, x21
0000000000326b68	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000326b6c	ldr	x8, [x0, #0x28]
0000000000326b70	ldrb	w8, [x8, #0x109]
0000000000326b74	cmp	w8, #0x0
0000000000326b78	ccmp	w22, #0x0, #0x0, ne
0000000000326b7c	b.eq	0x326c14
0000000000326b80	str	x19, [sp, #0x8]
0000000000326b84	adrp	x2, 852 ; 0x67a000
0000000000326b88	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000326b8c	add	x3, sp, #0x8
0000000000326b90	sub	x4, x29, #0x28
0000000000326b94	mov	x0, x21
0000000000326b98	mov	x1, x19
0000000000326b9c	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000326ba0	ldr	x8, [x0, #0x28]
0000000000326ba4	ldr	x10, [x8, #0x18]
0000000000326ba8	cbz	x10, 0x326bc8
0000000000326bac	ldp	x9, x10, [x10, #0x108]
0000000000326bb0	cmp	x9, #0x0
0000000000326bb4	ccmp	x9, x10, #0x4, ne
0000000000326bb8	b.eq	0x326bc8
0000000000326bbc	ldrb	w10, [x9, #0x10]
0000000000326bc0	orr	w10, w10, #0x60
0000000000326bc4	strb	w10, [x9, #0x10]
0000000000326bc8	strb	wzr, [x8, #0x109]
0000000000326bcc	stur	x19, [x29, #-0x28]
0000000000326bd0	adrp	x2, 852 ; 0x67a000
0000000000326bd4	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000326bd8	sub	x3, x29, #0x28
0000000000326bdc	sub	x4, x29, #0x30
0000000000326be0	mov	x0, x21
0000000000326be4	mov	x1, x19
0000000000326be8	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000326bec	ldr	x8, [x0, #0x28]
0000000000326bf0	add	x1, x8, #0xc0
0000000000326bf4	add	x0, sp, #0x8
0000000000326bf8	bl	__ZN9CDVariantC1ERKS_
0000000000326bfc	add	x2, sp, #0x8
0000000000326c00	mov	x0, x20
0000000000326c04	mov	x1, x19
0000000000326c08	bl	__ZN18CReactionComponent16SetPropertyValueERK12PropertyTypeRK9CDVariant
0000000000326c0c	add	x0, sp, #0x8
0000000000326c10	bl	__ZN9CDVariantD1Ev
0000000000326c14	ldp	x29, x30, [sp, #0x80]
0000000000326c18	ldp	x20, x19, [sp, #0x70]
0000000000326c1c	ldp	x22, x21, [sp, #0x60]
0000000000326c20	add	sp, sp, #0x90
0000000000326c24	ret
0000000000326c28	mov	x19, x0
0000000000326c2c	add	x0, sp, #0x8
0000000000326c30	bl	__ZN9CDVariantD1Ev
0000000000326c34	mov	x0, x19
0000000000326c38	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CReactionComponent::SetPos(cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN18CReactionComponent6SetPosERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
0000000000326a40	sub	sp, sp, #0x80
0000000000326a44	stp	d13, d12, [sp, #0x20]
0000000000326a48	stp	d11, d10, [sp, #0x30]
0000000000326a4c	stp	d9, d8, [sp, #0x40]
0000000000326a50	stp	x22, x21, [sp, #0x50]
0000000000326a54	stp	x20, x19, [sp, #0x60]
0000000000326a58	stp	x29, x30, [sp, #0x70]
0000000000326a5c	add	x29, sp, #0x70
0000000000326a60	mov	x19, x0
0000000000326a64	ldr	q0, [x1]
0000000000326a68	stur	q0, [x0, #0x58]
0000000000326a6c	ldr	d0, [x1, #0x10]
0000000000326a70	str	d0, [x0, #0x68]
0000000000326a74	ldp	d8, d9, [x1]
0000000000326a78	stp	d8, d9, [sp, #0x8]
0000000000326a7c	ldr	d10, [x1, #0x10]
0000000000326a80	str	d10, [sp, #0x18]
0000000000326a84	ldp	x20, x8, [x0, #0x8]
0000000000326a88	cmp	x20, x8
0000000000326a8c	b.eq	0x326b08
0000000000326a90	adrp	x21, 932 ; 0x6ca000
0000000000326a94	add	x21, x21, #0xb18
0000000000326a98	fmov	d11, #15.00000000
0000000000326a9c	movi	d12, #0000000000000000
0000000000326aa0	ldr	x0, [x20]
0000000000326aa4	ldrb	w9, [x0, #0x10a]
0000000000326aa8	cbnz	w9, 0x326afc
0000000000326aac	ldrb	w9, [x0, #0x108]
0000000000326ab0	cbz	w9, 0x326afc
0000000000326ab4	add	x1, sp, #0x8
0000000000326ab8	bl	__ZN13CPropertyData6SetPosERKN2cs15PointTemplate3DIdEE
0000000000326abc	ldr	x0, [x19, #0x90]
0000000000326ac0	ldr	x8, [x0]
0000000000326ac4	ldr	x8, [x8, #0x50]
0000000000326ac8	mov	w1, #0x81d
0000000000326acc	blr	x8
0000000000326ad0	bl	__ZNK9CDVariant8AsDoubleEv
0000000000326ad4	ldr	d1, [x21]
0000000000326ad8	fdiv	d0, d0, d1
0000000000326adc	fmul	d0, d0, d11
0000000000326ae0	fadd	d0, d0, d0
0000000000326ae4	fadd	d8, d8, d12
0000000000326ae8	fadd	d9, d9, d0
0000000000326aec	stp	d8, d9, [sp, #0x8]
0000000000326af0	fadd	d10, d10, d12
0000000000326af4	str	d10, [sp, #0x18]
0000000000326af8	ldr	x8, [x19, #0x10]
0000000000326afc	add	x20, x20, #0x8
0000000000326b00	cmp	x20, x8
0000000000326b04	b.ne	0x326aa0
0000000000326b08	mov	x0, x19
0000000000326b0c	ldp	x29, x30, [sp, #0x70]
0000000000326b10	ldp	x20, x19, [sp, #0x60]
0000000000326b14	ldp	x22, x21, [sp, #0x50]
0000000000326b18	ldp	d9, d8, [sp, #0x40]
0000000000326b1c	ldp	d11, d10, [sp, #0x30]
0000000000326b20	ldp	d13, d12, [sp, #0x20]
0000000000326b24	add	sp, sp, #0x80
0000000000326b28	b	__ZN18CReactionComponent21CalculateObjectBoundsEv
```

### `CReactionComponent::SetMaxWidth()`

- **符号原名**：`__ZN18CReactionComponent11SetMaxWidthEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：57 行

```asm
00000000003247dc	sub	sp, sp, #0x60
00000000003247e0	stp	d9, d8, [sp, #0x20]
00000000003247e4	stp	x22, x21, [sp, #0x30]
00000000003247e8	stp	x20, x19, [sp, #0x40]
00000000003247ec	stp	x29, x30, [sp, #0x50]
00000000003247f0	add	x29, sp, #0x50
00000000003247f4	mov	x19, x0
00000000003247f8	ldp	x21, x8, [x0, #0x8]
00000000003247fc	cmp	x21, x8
0000000000324800	b.eq	0x324898
0000000000324804	mov	w20, #0x0
0000000000324808	adrp	x22, 934 ; 0x6ca000
000000000032480c	add	x22, x22, #0xb18
0000000000324810	fmov	d8, #15.00000000
0000000000324814	ldr	x8, [x21], #0x8
0000000000324818	ldr	x0, [x8, #0x18]
000000000032481c	ldr	x8, [x0]
0000000000324820	ldr	x9, [x8, #0x1d0]
0000000000324824	mov	x8, sp
0000000000324828	blr	x9
000000000032482c	ldr	d0, [sp, #0x18]
0000000000324830	ldr	d1, [sp, #0x8]
0000000000324834	fsub	d9, d0, d1
0000000000324838	ldr	x0, [x19, #0x90]
000000000032483c	ldr	x8, [x0]
0000000000324840	ldr	x8, [x8, #0x50]
0000000000324844	mov	w1, #0x81d
0000000000324848	blr	x8
000000000032484c	bl	__ZNK9CDVariant8AsDoubleEv
0000000000324850	ldr	d1, [x22]
0000000000324854	fdiv	d0, d0, d1
0000000000324858	fmul	d0, d0, d8
000000000032485c	fadd	d0, d0, d0
0000000000324860	fadd	d0, d9, d0
0000000000324864	fcvtzs	w8, d0
0000000000324868	ldr	d0, [x19, #0x50]
000000000032486c	ldr	d1, [x19, #0x40]
0000000000324870	fsub	d0, d0, d1
0000000000324874	cmp	w20, w8
0000000000324878	csel	w8, w20, w8, gt
000000000032487c	fcvtzs	w9, d0
0000000000324880	cmp	w8, w9
0000000000324884	csel	w20, w8, w9, gt
0000000000324888	ldr	x8, [x19, #0x10]
000000000032488c	cmp	x21, x8
0000000000324890	b.ne	0x324814
0000000000324894	b	0x32489c
0000000000324898	mov	w20, #0x0
000000000032489c	mov	x0, x19
00000000003248a0	mov	x1, x20
00000000003248a4	bl	__ZN18CReactionComponent8SetWidthEi
00000000003248a8	ldp	x29, x30, [sp, #0x50]
00000000003248ac	ldp	x20, x19, [sp, #0x40]
00000000003248b0	ldp	x22, x21, [sp, #0x30]
00000000003248b4	ldp	d9, d8, [sp, #0x20]
00000000003248b8	add	sp, sp, #0x60
00000000003248bc	ret
```

### `CReactionComponent::CReactionComponent(CDStoichiometryGrid const*, int)`

- **符号原名**：`__ZN18CReactionComponentC2EPK19CDStoichiometryGridi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：50 行

```asm
0000000000324678	stp	x24, x23, [sp, #-0x40]!
000000000032467c	stp	x22, x21, [sp, #0x10]
0000000000324680	stp	x20, x19, [sp, #0x20]
0000000000324684	stp	x29, x30, [sp, #0x30]
0000000000324688	add	x29, sp, #0x30
000000000032468c	mov	x21, x2
0000000000324690	mov	x20, x1
0000000000324694	mov	x19, x0
0000000000324698	adrp	x8, 889 ; 0x69d000
000000000032469c	add	x8, x8, #0x70
00000000003246a0	str	x8, [x0]
00000000003246a4	mov	x23, x0
00000000003246a8	str	xzr, [x23, #0x8]!
00000000003246ac	stp	xzr, xzr, [x0, #0x10]
00000000003246b0	mov	x24, x0
00000000003246b4	str	xzr, [x24, #0x28]!
00000000003246b8	mov	x22, x0
00000000003246bc	str	x24, [x22, #0x20]!
00000000003246c0	str	xzr, [x0, #0x30]
00000000003246c4	movi.2d	v0, #0000000000000000
00000000003246c8	stur	q0, [x0, #0x38]
00000000003246cc	stur	q0, [x0, #0x48]
00000000003246d0	add	x8, x0, #0x58
00000000003246d4	ldr	x9, [x1]
00000000003246d8	ldr	x9, [x9, #0x1f8]
00000000003246dc	mov	x0, x1
00000000003246e0	blr	x9
00000000003246e4	str	w21, [x19, #0x70]
00000000003246e8	stp	xzr, xzr, [x19, #0x78]
00000000003246ec	stp	xzr, x20, [x19, #0x88]
00000000003246f0	mov	w8, #0x1
00000000003246f4	strh	w8, [x19, #0x98]
00000000003246f8	mov	w8, #-0x1
00000000003246fc	str	w8, [x19, #0x9c]
0000000000324700	mov	x0, x19
0000000000324704	ldp	x29, x30, [sp, #0x30]
0000000000324708	ldp	x20, x19, [sp, #0x20]
000000000032470c	ldp	x22, x21, [sp, #0x10]
0000000000324710	ldp	x24, x23, [sp], #0x40
0000000000324714	ret
0000000000324718	mov	x20, x0
000000000032471c	ldr	x1, [x24]
0000000000324720	mov	x0, x22
0000000000324724	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
0000000000324728	ldr	x0, [x23]
000000000032472c	cbz	x0, 0x324738
0000000000324730	str	x0, [x19, #0x10]
0000000000324734	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000324738	mov	x0, x20
000000000032473c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CReactionComponent::~CReactionComponent()`

- **符号原名**：`__ZN18CReactionComponentD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：47 行

```asm
0000000000325be8	stp	x22, x21, [sp, #-0x30]!
0000000000325bec	stp	x20, x19, [sp, #0x10]
0000000000325bf0	stp	x29, x30, [sp, #0x20]
0000000000325bf4	add	x29, sp, #0x20
0000000000325bf8	mov	x19, x0
0000000000325bfc	adrp	x8, 888 ; 0x69d000
0000000000325c00	add	x8, x8, #0x70
0000000000325c04	str	x8, [x0]
0000000000325c08	ldp	x20, x8, [x0, #0x8]
0000000000325c0c	cmp	x20, x8
0000000000325c10	b.eq	0x325c3c
0000000000325c14	ldr	x0, [x20]
0000000000325c18	cbz	x0, 0x325c2c
0000000000325c1c	ldr	x8, [x0]
0000000000325c20	ldr	x8, [x8, #0x8]
0000000000325c24	blr	x8
0000000000325c28	ldr	x8, [x19, #0x10]
0000000000325c2c	add	x20, x20, #0x8
0000000000325c30	cmp	x20, x8
0000000000325c34	b.ne	0x325c14
0000000000325c38	ldr	x20, [x19, #0x8]
0000000000325c3c	mov	x21, x19
0000000000325c40	ldr	x1, [x21, #0x28]!
0000000000325c44	stur	x20, [x21, #-0x18]
0000000000325c48	sub	x20, x21, #0x8
0000000000325c4c	mov	x0, x20
0000000000325c50	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
0000000000325c54	stp	x21, xzr, [x21, #-0x8]
0000000000325c58	str	xzr, [x21, #0x8]
0000000000325c5c	ldr	x0, [x21, #0x50]
0000000000325c60	cbz	x0, 0x325c74
0000000000325c64	str	x0, [x19, #0x80]
0000000000325c68	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000325c6c	ldr	x1, [x19, #0x28]
0000000000325c70	b	0x325c78
0000000000325c74	mov	x1, #0x0
0000000000325c78	mov	x0, x20
0000000000325c7c	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
0000000000325c80	ldr	x0, [x19, #0x8]
0000000000325c84	cbz	x0, 0x325c90
0000000000325c88	str	x0, [x19, #0x10]
0000000000325c8c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000325c90	mov	x0, x19
0000000000325c94	ldp	x29, x30, [sp, #0x20]
0000000000325c98	ldp	x20, x19, [sp, #0x10]
0000000000325c9c	ldp	x22, x21, [sp], #0x30
0000000000325ca0	ret
```

### `CReactionComponent::GetSubSelectionBounds(PropertyType const&)`

- **符号原名**：`__ZN18CReactionComponent21GetSubSelectionBoundsERK12PropertyType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：39 行

```asm
0000000000325f2c	sub	sp, sp, #0x30
0000000000325f30	stp	x20, x19, [sp, #0x10]
0000000000325f34	stp	x29, x30, [sp, #0x20]
0000000000325f38	add	x29, sp, #0x20
0000000000325f3c	mov	x19, x8
0000000000325f40	mov	x8, x0
0000000000325f44	ldr	x9, [x8, #0x28]!
0000000000325f48	ldp	q0, q1, [x8, #0x10]
0000000000325f4c	stp	q0, q1, [x19]
0000000000325f50	cbz	x9, 0x325fb8
0000000000325f54	ldr	w10, [x1]
0000000000325f58	mov	x11, x8
0000000000325f5c	ldr	w12, [x9, #0x20]
0000000000325f60	add	x13, x9, #0x8
0000000000325f64	cmp	w12, w10
0000000000325f68	csel	x12, x13, x9, lt
0000000000325f6c	csel	x11, x11, x9, lt
0000000000325f70	ldr	x9, [x12]
0000000000325f74	cbnz	x9, 0x325f5c
0000000000325f78	cmp	x11, x8
0000000000325f7c	b.eq	0x325fb8
0000000000325f80	ldr	w8, [x11, #0x20]
0000000000325f84	cmp	w10, w8
0000000000325f88	b.lt	0x325fb8
0000000000325f8c	add	x0, x0, #0x20
0000000000325f90	str	x1, [sp, #0x8]
0000000000325f94	adrp	x2, 853 ; 0x67a000
0000000000325f98	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000325f9c	add	x3, sp, #0x8
0000000000325fa0	mov	x4, sp
0000000000325fa4	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000325fa8	ldr	x8, [x0, #0x28]
0000000000325fac	ldur	q0, [x8, #0x58]
0000000000325fb0	ldur	q1, [x8, #0x68]
0000000000325fb4	stp	q0, q1, [x19]
0000000000325fb8	ldp	x29, x30, [sp, #0x20]
0000000000325fbc	ldp	x20, x19, [sp, #0x10]
0000000000325fc0	add	sp, sp, #0x30
0000000000325fc4	ret
```

### `CReactionComponent::SetLassoed(PropertyType const&, bool)`

- **符号原名**：`__ZN18CReactionComponent10SetLassoedERK12PropertyTypeb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：39 行

```asm
0000000000326250	sub	sp, sp, #0x40
0000000000326254	stp	x22, x21, [sp, #0x10]
0000000000326258	stp	x20, x19, [sp, #0x20]
000000000032625c	stp	x29, x30, [sp, #0x30]
0000000000326260	add	x29, sp, #0x30
0000000000326264	mov	x19, x2
0000000000326268	mov	x20, x1
000000000032626c	add	x21, x0, #0x20
0000000000326270	str	x1, [sp, #0x8]
0000000000326274	adrp	x2, 852 ; 0x67a000
0000000000326278	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032627c	add	x3, sp, #0x8
0000000000326280	mov	x4, sp
0000000000326284	mov	x0, x21
0000000000326288	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032628c	ldr	x8, [x0, #0x28]
0000000000326290	ldrb	w9, [x8, #0x10a]
0000000000326294	cbnz	w9, 0x3262d8
0000000000326298	ldrb	w8, [x8, #0x108]
000000000032629c	cbz	w8, 0x3262d8
00000000003262a0	str	x20, [sp, #0x8]
00000000003262a4	adrp	x2, 852 ; 0x67a000
00000000003262a8	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003262ac	add	x3, sp, #0x8
00000000003262b0	mov	x4, sp
00000000003262b4	mov	x0, x21
00000000003262b8	mov	x1, x20
00000000003262bc	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000003262c0	ldr	x8, [x0, #0x28]
00000000003262c4	ldr	x0, [x8, #0x18]
00000000003262c8	ldr	x8, [x0]
00000000003262cc	ldr	x8, [x8, #0x10]
00000000003262d0	mov	x1, x19
00000000003262d4	blr	x8
00000000003262d8	ldp	x29, x30, [sp, #0x30]
00000000003262dc	ldp	x20, x19, [sp, #0x20]
00000000003262e0	ldp	x22, x21, [sp, #0x10]
00000000003262e4	add	sp, sp, #0x40
00000000003262e8	ret
```

### `CReactionComponent::SetPropertyValue(PropertyType const&, CDVariant const&)`

- **符号原名**：`__ZN18CReactionComponent16SetPropertyValueERK12PropertyTypeRK9CDVariant`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：34 行

```asm
0000000000326958	sub	sp, sp, #0x40
000000000032695c	stp	x22, x21, [sp, #0x10]
0000000000326960	stp	x20, x19, [sp, #0x20]
0000000000326964	stp	x29, x30, [sp, #0x30]
0000000000326968	add	x29, sp, #0x30
000000000032696c	mov	x19, x2
0000000000326970	mov	x20, x1
0000000000326974	add	x21, x0, #0x20
0000000000326978	str	x1, [sp, #0x8]
000000000032697c	adrp	x2, 852 ; 0x67a000
0000000000326980	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000326984	add	x3, sp, #0x8
0000000000326988	mov	x4, sp
000000000032698c	mov	x0, x21
0000000000326990	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000326994	ldr	x8, [x0, #0x28]
0000000000326998	cbz	x8, 0x3269cc
000000000032699c	str	x20, [sp, #0x8]
00000000003269a0	adrp	x2, 852 ; 0x67a000
00000000003269a4	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003269a8	add	x3, sp, #0x8
00000000003269ac	mov	x4, sp
00000000003269b0	mov	x0, x21
00000000003269b4	mov	x1, x20
00000000003269b8	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000003269bc	ldr	x0, [x0, #0x28]
00000000003269c0	mov	x1, x19
00000000003269c4	mov	w2, #0x0
00000000003269c8	bl	__ZN13CPropertyData8SetValueERK9CDVariantb
00000000003269cc	ldp	x29, x30, [sp, #0x30]
00000000003269d0	ldp	x20, x19, [sp, #0x20]
00000000003269d4	ldp	x22, x21, [sp, #0x10]
00000000003269d8	add	sp, sp, #0x40
00000000003269dc	ret
```

### `CReactionComponent::CanSelect(PropertyType const&)`

- **符号原名**：`__ZN18CReactionComponent9CanSelectERK12PropertyType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：33 行

```asm
0000000000326358	sub	sp, sp, #0x30
000000000032635c	stp	x20, x19, [sp, #0x10]
0000000000326360	stp	x29, x30, [sp, #0x20]
0000000000326364	add	x29, sp, #0x20
0000000000326368	mov	x19, x1
000000000032636c	add	x20, x0, #0x20
0000000000326370	str	x1, [sp, #0x8]
0000000000326374	adrp	x2, 852 ; 0x67a000
0000000000326378	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032637c	add	x3, sp, #0x8
0000000000326380	mov	x4, sp
0000000000326384	mov	x0, x20
0000000000326388	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032638c	ldr	x8, [x0, #0x28]
0000000000326390	cbz	x8, 0x3263c8
0000000000326394	str	x19, [sp, #0x8]
0000000000326398	adrp	x2, 852 ; 0x67a000
000000000032639c	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003263a0	add	x3, sp, #0x8
00000000003263a4	mov	x4, sp
00000000003263a8	mov	x0, x20
00000000003263ac	mov	x1, x19
00000000003263b0	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000003263b4	ldr	x8, [x0, #0x28]
00000000003263b8	ldrb	w8, [x8, #0x10b]
00000000003263bc	cmp	w8, #0x0
00000000003263c0	cset	w0, eq
00000000003263c4	b	0x3263cc
00000000003263c8	mov	w0, #0x0
00000000003263cc	ldp	x29, x30, [sp, #0x20]
00000000003263d0	ldp	x20, x19, [sp, #0x10]
00000000003263d4	add	sp, sp, #0x30
00000000003263d8	ret
```

### `CReactionComponent::AddProperty(PropertyType const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool, bool)`

- **符号原名**：`__ZN18CReactionComponent11AddPropertyERK12PropertyTypeRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：30 行

```asm
0000000000325a60	sub	sp, sp, #0x80
0000000000325a64	stp	x22, x21, [sp, #0x50]
0000000000325a68	stp	x20, x19, [sp, #0x60]
0000000000325a6c	stp	x29, x30, [sp, #0x70]
0000000000325a70	add	x29, sp, #0x70
0000000000325a74	mov	x19, x4
0000000000325a78	mov	x20, x3
0000000000325a7c	mov	x21, x1
0000000000325a80	mov	x22, x0
0000000000325a84	add	x0, sp, #0x8
0000000000325a88	mov	x1, x2
0000000000325a8c	bl	__ZN9CDVariantC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000325a90	add	x2, sp, #0x8
0000000000325a94	mov	x0, x22
0000000000325a98	mov	x1, x21
0000000000325a9c	mov	x3, x20
0000000000325aa0	mov	x4, x19
0000000000325aa4	bl	__ZN18CReactionComponent11AddPropertyERK12PropertyTypeRK9CDVariantbb
0000000000325aa8	add	x0, sp, #0x8
0000000000325aac	bl	__ZN9CDVariantD1Ev
0000000000325ab0	ldp	x29, x30, [sp, #0x70]
0000000000325ab4	ldp	x20, x19, [sp, #0x60]
0000000000325ab8	ldp	x22, x21, [sp, #0x50]
0000000000325abc	add	sp, sp, #0x80
0000000000325ac0	ret
0000000000325ac4	mov	x19, x0
0000000000325ac8	add	x0, sp, #0x8
0000000000325acc	bl	__ZN9CDVariantD1Ev
0000000000325ad0	mov	x0, x19
0000000000325ad4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CReactionComponent::AddProperty(PropertyType const&, bool, bool, bool)`

- **符号原名**：`__ZN18CReactionComponent11AddPropertyERK12PropertyTypebbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：30 行

```asm
00000000003268e0	sub	sp, sp, #0x80
00000000003268e4	stp	x22, x21, [sp, #0x50]
00000000003268e8	stp	x20, x19, [sp, #0x60]
00000000003268ec	stp	x29, x30, [sp, #0x70]
00000000003268f0	add	x29, sp, #0x70
00000000003268f4	mov	x19, x4
00000000003268f8	mov	x20, x3
00000000003268fc	mov	x21, x1
0000000000326900	mov	x22, x0
0000000000326904	add	x0, sp, #0x8
0000000000326908	mov	x1, x2
000000000032690c	bl	__ZN9CDVariantC1Eb
0000000000326910	add	x2, sp, #0x8
0000000000326914	mov	x0, x22
0000000000326918	mov	x1, x21
000000000032691c	mov	x3, x20
0000000000326920	mov	x4, x19
0000000000326924	bl	__ZN18CReactionComponent11AddPropertyERK12PropertyTypeRK9CDVariantbb
0000000000326928	add	x0, sp, #0x8
000000000032692c	bl	__ZN9CDVariantD1Ev
0000000000326930	ldp	x29, x30, [sp, #0x70]
0000000000326934	ldp	x20, x19, [sp, #0x60]
0000000000326938	ldp	x22, x21, [sp, #0x50]
000000000032693c	add	sp, sp, #0x80
0000000000326940	ret
0000000000326944	mov	x19, x0
0000000000326948	add	x0, sp, #0x8
000000000032694c	bl	__ZN9CDVariantD1Ev
0000000000326950	mov	x0, x19
0000000000326954	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CReactionComponent::AddProperty(PropertyType const&, double, bool, bool)`

- **符号原名**：`__ZN18CReactionComponent11AddPropertyERK12PropertyTypedbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
0000000000325ad8	sub	sp, sp, #0x80
0000000000325adc	stp	x22, x21, [sp, #0x50]
0000000000325ae0	stp	x20, x19, [sp, #0x60]
0000000000325ae4	stp	x29, x30, [sp, #0x70]
0000000000325ae8	add	x29, sp, #0x70
0000000000325aec	mov	x19, x3
0000000000325af0	mov	x20, x2
0000000000325af4	mov	x21, x1
0000000000325af8	mov	x22, x0
0000000000325afc	add	x0, sp, #0x8
0000000000325b00	bl	__ZN9CDVariantC1Ed
0000000000325b04	add	x2, sp, #0x8
0000000000325b08	mov	x0, x22
0000000000325b0c	mov	x1, x21
0000000000325b10	mov	x3, x20
0000000000325b14	mov	x4, x19
0000000000325b18	bl	__ZN18CReactionComponent11AddPropertyERK12PropertyTypeRK9CDVariantbb
0000000000325b1c	add	x0, sp, #0x8
0000000000325b20	bl	__ZN9CDVariantD1Ev
0000000000325b24	ldp	x29, x30, [sp, #0x70]
0000000000325b28	ldp	x20, x19, [sp, #0x60]
0000000000325b2c	ldp	x22, x21, [sp, #0x50]
0000000000325b30	add	sp, sp, #0x80
0000000000325b34	ret
0000000000325b38	mov	x19, x0
0000000000325b3c	add	x0, sp, #0x8
0000000000325b40	bl	__ZN9CDVariantD1Ev
0000000000325b44	mov	x0, x19
0000000000325b48	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CReactionComponent::CalculateObjectBounds()`

- **符号原名**：`__ZN18CReactionComponent21CalculateObjectBoundsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
000000000032476c	ldp	x8, x9, [x0, #0x8]
0000000000324770	cmp	x8, x9
0000000000324774	b.eq	0x3247cc
0000000000324778	mov	x10, x8
000000000032477c	ldr	x11, [x10]
0000000000324780	ldrb	w12, [x11, #0x10a]
0000000000324784	cbnz	w12, 0x324790
0000000000324788	ldrb	w12, [x11, #0x108]
000000000032478c	cbnz	w12, 0x3247a0
0000000000324790	add	x10, x10, #0x8
0000000000324794	cmp	x10, x9
0000000000324798	b.ne	0x32477c
000000000032479c	b	0x3247a8
00000000003247a0	ldur	q0, [x11, #0x58]
00000000003247a4	stur	q0, [x0, #0x38]
00000000003247a8	cmp	x8, x9
00000000003247ac	b.eq	0x3247cc
00000000003247b0	ldr	x10, [x9, #-0x8]!
00000000003247b4	ldrb	w11, [x10, #0x10a]
00000000003247b8	cbnz	w11, 0x3247c4
00000000003247bc	ldrb	w11, [x10, #0x108]
00000000003247c0	cbnz	w11, 0x3247d0
00000000003247c4	cmp	x9, x8
00000000003247c8	b.ne	0x3247b0
00000000003247cc	ret
00000000003247d0	ldur	q0, [x10, #0x68]
00000000003247d4	stur	q0, [x0, #0x48]
00000000003247d8	ret
```

### `CReactionComponent::SetLassoed(bool)`

- **符号原名**：`__ZN18CReactionComponent10SetLassoedEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
00000000003262ec	stp	x22, x21, [sp, #-0x30]!
00000000003262f0	stp	x20, x19, [sp, #0x10]
00000000003262f4	stp	x29, x30, [sp, #0x20]
00000000003262f8	add	x29, sp, #0x20
00000000003262fc	ldp	x21, x8, [x0, #0x8]
0000000000326300	cmp	x21, x8
0000000000326304	b.eq	0x326348
0000000000326308	mov	x19, x1
000000000032630c	mov	x20, x0
0000000000326310	ldr	x9, [x21]
0000000000326314	ldrb	w10, [x9, #0x10a]
0000000000326318	cbnz	w10, 0x32633c
000000000032631c	ldrb	w10, [x9, #0x108]
0000000000326320	cbz	w10, 0x32633c
0000000000326324	ldr	x0, [x9, #0x18]
0000000000326328	ldr	x8, [x0]
000000000032632c	ldr	x8, [x8, #0x10]
0000000000326330	mov	x1, x19
0000000000326334	blr	x8
0000000000326338	ldr	x8, [x20, #0x10]
000000000032633c	add	x21, x21, #0x8
0000000000326340	cmp	x21, x8
0000000000326344	b.ne	0x326310
0000000000326348	ldp	x29, x30, [sp, #0x20]
000000000032634c	ldp	x20, x19, [sp, #0x10]
0000000000326350	ldp	x22, x21, [sp], #0x30
0000000000326354	ret
```

### `CReactionComponent::SetPropertyValue(PropertyType const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN18CReactionComponent16SetPropertyValueERK12PropertyTypeRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
0000000000325b4c	sub	sp, sp, #0x70
0000000000325b50	stp	x20, x19, [sp, #0x50]
0000000000325b54	stp	x29, x30, [sp, #0x60]
0000000000325b58	add	x29, sp, #0x60
0000000000325b5c	mov	x19, x1
0000000000325b60	mov	x20, x0
0000000000325b64	add	x0, sp, #0x8
0000000000325b68	mov	x1, x2
0000000000325b6c	bl	__ZN9CDVariantC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000325b70	add	x2, sp, #0x8
0000000000325b74	mov	x0, x20
0000000000325b78	mov	x1, x19
0000000000325b7c	bl	__ZN18CReactionComponent16SetPropertyValueERK12PropertyTypeRK9CDVariant
0000000000325b80	add	x0, sp, #0x8
0000000000325b84	bl	__ZN9CDVariantD1Ev
0000000000325b88	ldp	x29, x30, [sp, #0x60]
0000000000325b8c	ldp	x20, x19, [sp, #0x50]
0000000000325b90	add	sp, sp, #0x70
0000000000325b94	ret
0000000000325b98	mov	x19, x0
0000000000325b9c	add	x0, sp, #0x8
0000000000325ba0	bl	__ZN9CDVariantD1Ev
0000000000325ba4	mov	x0, x19
0000000000325ba8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CReactionComponent::SetPropertyValue(PropertyType const&, bool)`

- **符号原名**：`__ZN18CReactionComponent16SetPropertyValueERK12PropertyTypeb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
00000000003269e0	sub	sp, sp, #0x70
00000000003269e4	stp	x20, x19, [sp, #0x50]
00000000003269e8	stp	x29, x30, [sp, #0x60]
00000000003269ec	add	x29, sp, #0x60
00000000003269f0	mov	x19, x1
00000000003269f4	mov	x20, x0
00000000003269f8	add	x0, sp, #0x8
00000000003269fc	mov	x1, x2
0000000000326a00	bl	__ZN9CDVariantC1Eb
0000000000326a04	add	x2, sp, #0x8
0000000000326a08	mov	x0, x20
0000000000326a0c	mov	x1, x19
0000000000326a10	bl	__ZN18CReactionComponent16SetPropertyValueERK12PropertyTypeRK9CDVariant
0000000000326a14	add	x0, sp, #0x8
0000000000326a18	bl	__ZN9CDVariantD1Ev
0000000000326a1c	ldp	x29, x30, [sp, #0x60]
0000000000326a20	ldp	x20, x19, [sp, #0x50]
0000000000326a24	add	sp, sp, #0x70
0000000000326a28	ret
0000000000326a2c	mov	x19, x0
0000000000326a30	add	x0, sp, #0x8
0000000000326a34	bl	__ZN9CDVariantD1Ev
0000000000326a38	mov	x0, x19
0000000000326a3c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CReactionComponent::SetPropertyValue(PropertyType const&, double)`

- **符号原名**：`__ZN18CReactionComponent16SetPropertyValueERK12PropertyTyped`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
00000000003255e0	sub	sp, sp, #0x70
00000000003255e4	stp	x20, x19, [sp, #0x50]
00000000003255e8	stp	x29, x30, [sp, #0x60]
00000000003255ec	add	x29, sp, #0x60
00000000003255f0	mov	x19, x1
00000000003255f4	mov	x20, x0
00000000003255f8	add	x0, sp, #0x8
00000000003255fc	bl	__ZN9CDVariantC1Ed
0000000000325600	add	x2, sp, #0x8
0000000000325604	mov	x0, x20
0000000000325608	mov	x1, x19
000000000032560c	bl	__ZN18CReactionComponent16SetPropertyValueERK12PropertyTypeRK9CDVariant
0000000000325610	add	x0, sp, #0x8
0000000000325614	bl	__ZN9CDVariantD1Ev
0000000000325618	ldp	x29, x30, [sp, #0x60]
000000000032561c	ldp	x20, x19, [sp, #0x50]
0000000000325620	add	sp, sp, #0x70
0000000000325624	ret
0000000000325628	mov	x19, x0
000000000032562c	add	x0, sp, #0x8
0000000000325630	bl	__ZN9CDVariantD1Ev
0000000000325634	mov	x0, x19
0000000000325638	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CReactionComponent::SetColor(CDColor const&)`

- **符号原名**：`__ZN18CReactionComponent8SetColorERK7CDColor`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
00000000003248c0	stp	x22, x21, [sp, #-0x30]!
00000000003248c4	stp	x20, x19, [sp, #0x10]
00000000003248c8	stp	x29, x30, [sp, #0x20]
00000000003248cc	add	x29, sp, #0x20
00000000003248d0	ldp	x21, x8, [x0, #0x8]
00000000003248d4	cmp	x21, x8
00000000003248d8	b.eq	0x324908
00000000003248dc	mov	x19, x1
00000000003248e0	mov	x20, x0
00000000003248e4	ldr	x8, [x21], #0x8
00000000003248e8	ldr	x0, [x8, #0x18]
00000000003248ec	ldr	x8, [x0]
00000000003248f0	ldr	x8, [x8, #0x318]
00000000003248f4	mov	x1, x19
00000000003248f8	blr	x8
00000000003248fc	ldr	x8, [x20, #0x10]
0000000000324900	cmp	x21, x8
0000000000324904	b.ne	0x3248e4
0000000000324908	ldp	x29, x30, [sp, #0x20]
000000000032490c	ldp	x20, x19, [sp, #0x10]
0000000000324910	ldp	x22, x21, [sp], #0x30
0000000000324914	ret
```

### `CReactionComponent::GetPropertyValue(PropertyType const&)`

- **符号原名**：`__ZN18CReactionComponent16GetPropertyValueERK12PropertyType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
000000000032522c	sub	sp, sp, #0x30
0000000000325230	stp	x20, x19, [sp, #0x10]
0000000000325234	stp	x29, x30, [sp, #0x20]
0000000000325238	add	x29, sp, #0x20
000000000032523c	mov	x19, x8
0000000000325240	add	x0, x0, #0x20
0000000000325244	str	x1, [sp, #0x8]
0000000000325248	adrp	x2, 853 ; 0x67a000
000000000032524c	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000325250	add	x3, sp, #0x8
0000000000325254	mov	x4, sp
0000000000325258	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032525c	ldr	x8, [x0, #0x28]
0000000000325260	add	x1, x8, #0x78
0000000000325264	mov	x0, x19
0000000000325268	bl	__ZN9CDVariantC1ERKS_
000000000032526c	ldp	x29, x30, [sp, #0x20]
0000000000325270	ldp	x20, x19, [sp, #0x10]
0000000000325274	add	sp, sp, #0x30
0000000000325278	ret
```

### `CReactionComponent::GetPropertyDefaultValue(PropertyType const&)`

- **符号原名**：`__ZN18CReactionComponent23GetPropertyDefaultValueERK12PropertyType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
00000000003261dc	sub	sp, sp, #0x30
00000000003261e0	stp	x20, x19, [sp, #0x10]
00000000003261e4	stp	x29, x30, [sp, #0x20]
00000000003261e8	add	x29, sp, #0x20
00000000003261ec	mov	x19, x8
00000000003261f0	add	x0, x0, #0x20
00000000003261f4	str	x1, [sp, #0x8]
00000000003261f8	adrp	x2, 852 ; 0x67a000
00000000003261fc	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000326200	add	x3, sp, #0x8
0000000000326204	mov	x4, sp
0000000000326208	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000032620c	ldr	x8, [x0, #0x28]
0000000000326210	add	x1, x8, #0xc0
0000000000326214	mov	x0, x19
0000000000326218	bl	__ZN9CDVariantC1ERKS_
000000000032621c	ldp	x29, x30, [sp, #0x20]
0000000000326220	ldp	x20, x19, [sp, #0x10]
0000000000326224	add	sp, sp, #0x30
0000000000326228	ret
```

### `CReactionComponent::GetPropertyName(PropertyType const&)`

- **符号原名**：`__ZN18CReactionComponent15GetPropertyNameERK12PropertyType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
0000000000325bac	sub	sp, sp, #0x20
0000000000325bb0	stp	x29, x30, [sp, #0x10]
0000000000325bb4	add	x29, sp, #0x10
0000000000325bb8	str	x1, [sp, #0x8]
0000000000325bbc	adrp	x0, 1002 ; 0x70f000
0000000000325bc0	add	x0, x0, #0x510
0000000000325bc4	adrp	x2, 853 ; 0x67a000
0000000000325bc8	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000325bcc	add	x3, sp, #0x8
0000000000325bd0	mov	x4, sp
0000000000325bd4	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIS2_S9_NS_4lessIS2_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
0000000000325bd8	add	x0, x0, #0x28
0000000000325bdc	ldp	x29, x30, [sp, #0x10]
0000000000325be0	add	sp, sp, #0x20
0000000000325be4	ret
```

### `CReactionComponent::SetWidth(int)`

- **符号原名**：`__ZN18CReactionComponent8SetWidthEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
0000000000324740	ldp	x8, x9, [x0, #0x8]
0000000000324744	cmp	x8, x9
0000000000324748	b.eq	0x324768
000000000032474c	scvtf	d0, w1
0000000000324750	ldr	x10, [x8], #0x8
0000000000324754	ldr	d1, [x10, #0x60]
0000000000324758	fadd	d1, d1, d0
000000000032475c	str	d1, [x10, #0x70]
0000000000324760	cmp	x8, x9
0000000000324764	b.ne	0x324750
0000000000324768	b	__ZN18CReactionComponent21CalculateObjectBoundsEv
```

### `CReactionComponent::SetVisible(bool)`

- **符号原名**：`__ZN18CReactionComponent10SetVisibleEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
000000000032622c	ldrb	w8, [x0, #0x98]
0000000000326230	cmp	w8, w1
0000000000326234	b.ne	0x32623c
0000000000326238	ret
000000000032623c	strb	w1, [x0, #0x98]
0000000000326240	ldr	x0, [x0, #0x90]
0000000000326244	ldr	x8, [x0]
0000000000326248	ldr	x1, [x8, #0xb0]
000000000032624c	br	x1
```


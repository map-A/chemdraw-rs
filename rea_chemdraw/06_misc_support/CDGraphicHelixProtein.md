# 类反汇编规范：`CDGraphicHelixProtein`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：37

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDGraphicHelixProtein::CDGraphicHelixProtein(Page const*, CDXBioShapeType)` | 96 | Complex |
| `CDGraphicHelixProtein::CDGraphicHelixProtein(Page const*, CDXBioShapeType)` | 1 | Trivial/Inline |
| `CDGraphicHelixProtein::~CDGraphicHelixProtein()` | 65 | Complex |
| `CDGraphicHelixProtein::~CDGraphicHelixProtein()` | 1 | Trivial/Inline |
| `CDGraphicHelixProtein::~CDGraphicHelixProtein()` | 5 | Medium |
| `CDGraphicHelixProtein::DrawShapes(CwPortBase&) const` | 96 | Complex |
| `CDGraphicHelixProtein::CreateStyleSplines() const` | 213 | Complex |
| `CDGraphicHelixProtein::GetStyleSpline(int) const` | 56 | Complex |
| `CDGraphicHelixProtein::IsSubselectable(SubIndex const&) const` | 4 | Trivial/Inline |
| `CDGraphicHelixProtein::IsSubObjectInPolygon(CwPoly const&) const` | 43 | Complex |
| `CDGraphicHelixProtein::GetSubObjectHit(cs::PointTemplate3D<double> const&) const` | 102 | Complex |
| `CDGraphicHelixProtein::Near(cs::PointTemplate3D<double> const&) const` | 32 | Medium |
| `CDGraphicHelixProtein::GetSubObjectsInPolygon(CwPoly const&) const` | 57 | Complex |
| `CDGraphicHelixProtein::GetSelectionLogicalBounds() const` | 64 | Complex |
| `CDGraphicHelixProtein::GetSelectionInkBounds() const` | 3 | Trivial/Inline |
| `CDGraphicHelixProtein::DrawLassoOverlay(CwPortBase&) const` | 42 | Complex |
| `CDGraphicHelixProtein::GetPaletteTool() const` | 2 | Trivial/Inline |
| `CDGraphicHelixProtein::CreateDefaultStyleSpline() const` | 83 | Complex |
| `CDGraphicHelixProtein::IsCylinder(int) const` | 16 | Medium |
| `CDGraphicHelixProtein::UpdateCursor(short&, ToolID, short, cs::PointTemplate3D<double> const&, bool, bool) const` | 76 | Complex |
| `CDGraphicHelixProtein::WillTrack(cs::PointTemplate3D<double> const&, unsigned int, bool, bool, bool, bool) const` | 44 | Complex |
| `CDGraphicHelixProtein::GetSelectedColorSet() const` | 73 | Complex |
| `CDGraphicHelixProtein::IsControlPointSubSelected(int) const` | 3 | Trivial/Inline |
| `CDGraphicHelixProtein::Transform(cs::MatrixTemplate2D<double> const&)` | 56 | Complex |
| `CDGraphicHelixProtein::SetBold(bool)` | 88 | Complex |
| `CDGraphicHelixProtein::SetColor(CDColor const&)` | 124 | Complex |
| `CDGraphicHelixProtein::SetDashed(bool)` | 88 | Complex |
| `CDGraphicHelixProtein::SetFaded(bool)` | 88 | Complex |
| `CDGraphicHelixProtein::SetFilled(bool)` | 88 | Complex |
| `CDGraphicHelixProtein::SetShaded(bool)` | 88 | Complex |
| `CDGraphicHelixProtein::CalcSplines() const` | 783 | Complex |
| `CDGraphicHelixProtein::ControlPointChanged(int, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&)` | 21 | Medium |
| `CDGraphicHelixProtein::CanDistort() const` | 2 | Trivial/Inline |
| `CDGraphicHelixProtein::CtrlPtSelectsWholeObject() const` | 22 | Medium |
| `CDGraphicHelixProtein::AddBelowTubeStyle(CDSpline*)` | 56 | Complex |
| `CDGraphicHelixProtein::AddAboveTubeStyle(CDSpline*)` | 55 | Complex |
| `CDGraphicHelixProtein::AddCylinderStyle(CDSpline*)` | 58 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDGraphicHelixProtein::CalcSplines() const`

- **符号原名**：`__ZNK21CDGraphicHelixProtein11CalcSplinesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：783 行

```asm
00000000001d175c	stp	d15, d14, [sp, #-0xa0]!
00000000001d1760	stp	d13, d12, [sp, #0x10]
00000000001d1764	stp	d11, d10, [sp, #0x20]
00000000001d1768	stp	d9, d8, [sp, #0x30]
00000000001d176c	stp	x28, x27, [sp, #0x40]
00000000001d1770	stp	x26, x25, [sp, #0x50]
00000000001d1774	stp	x24, x23, [sp, #0x60]
00000000001d1778	stp	x22, x21, [sp, #0x70]
00000000001d177c	stp	x20, x19, [sp, #0x80]
00000000001d1780	stp	x29, x30, [sp, #0x90]
00000000001d1784	add	x29, sp, #0x90
00000000001d1788	sub	sp, sp, #0x1a0
00000000001d178c	mov	x19, x0
00000000001d1790	ldr	x8, [x0, #0x1c0]
00000000001d1794	ldr	d8, [x8, #0x8]
00000000001d1798	ldr	d0, [x8, #0x28]
00000000001d179c	str	q0, [sp, #0x40]
00000000001d17a0	ldr	d15, [x8, #0x48]
00000000001d17a4	ldr	d0, [x8, #0x68]
00000000001d17a8	str	d0, [sp, #0x28]
00000000001d17ac	ldr	d10, [x8, #0x88]
00000000001d17b0	stp	xzr, xzr, [x29, #-0xb0]
00000000001d17b4	stur	xzr, [x29, #-0xa0]
00000000001d17b8	adrp	x1, 1104 ; 0x621000
00000000001d17bc	add	x1, x1, #0xd7c ; literal pool for: "250 D 400 L "
00000000001d17c0	sub	x0, x29, #0xb0
00000000001d17c4	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000001d17c8	adrp	x1, 1101 ; 0x61e000
00000000001d17cc	add	x1, x1, #0x7e ; literal pool for: "0 0 moveto "
00000000001d17d0	sub	x0, x29, #0xb0
00000000001d17d4	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001d17d8	adrp	x1, 1104 ; 0x621000
00000000001d17dc	add	x1, x1, #0xd89 ; literal pool for: "0 L line "
00000000001d17e0	sub	x0, x29, #0xb0
00000000001d17e4	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001d17e8	adrp	x1, 1104 ; 0x621000
00000000001d17ec	add	x1, x1, #0xd93 ; literal pool for: "0 D 4 div D D 4 div D 0 curve "
00000000001d17f0	sub	x0, x29, #0xb0
00000000001d17f4	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001d17f8	adrp	x1, 1104 ; 0x621000
00000000001d17fc	add	x1, x1, #0xdb2 ; literal pool for: "0 L neg line "
00000000001d1800	sub	x0, x29, #0xb0
00000000001d1804	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001d1808	adrp	x1, 1100 ; 0x61d000
00000000001d180c	add	x1, x1, #0xedf ; literal pool for: "finishy "
00000000001d1810	sub	x0, x29, #0xb0
00000000001d1814	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001d1818	adrp	x1, 1104 ; 0x621000
00000000001d181c	add	x1, x1, #0xdc0 ; literal pool for: "0 L neg moveto "
00000000001d1820	sub	x0, x29, #0xb0
00000000001d1824	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001d1828	adrp	x1, 1104 ; 0x621000
00000000001d182c	add	x1, x1, #0xd93 ; literal pool for: "0 D 4 div D D 4 div D 0 curve "
00000000001d1830	sub	x0, x29, #0xb0
00000000001d1834	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001d1838	adrp	x1, 1104 ; 0x621000
00000000001d183c	add	x1, x1, #0xdd0 ; literal pool for: "0 D 4 div neg  D neg D 4 div neg D neg 0 curve "
00000000001d1840	sub	x20, x29, #0xb0
00000000001d1844	sub	x0, x29, #0xb0
00000000001d1848	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001d184c	add	x21, x19, #0x1c0
00000000001d1850	stp	xzr, xzr, [x29, #-0xc8]
00000000001d1854	stur	xzr, [x29, #-0xb8]
00000000001d1858	ldursb	w8, [x29, #-0x99]
00000000001d185c	ldur	x9, [x29, #-0xb0]
00000000001d1860	cmp	w8, #0x0
00000000001d1864	csel	x0, x9, x20, lt
00000000001d1868	add	x23, x19, #0x1a8
00000000001d186c	ldr	x4, [x19, #0x1d8]
00000000001d1870	sub	x2, x29, #0xc8
00000000001d1874	mov	x1, x21
00000000001d1878	mov	x3, x23
00000000001d187c	bl	__ZL16ProcessAlgorithmPKcRKNSt3__16vectorI8CDPParamNS1_9allocatorIS3_EEEERNS2_I10ShapeDescrNS4_IS9_EEEERNS2_I10CDPControlNS4_ISD_EEEEP13ParamProvider
00000000001d1880	adrp	x1, 1104 ; 0x621000
00000000001d1884	add	x1, x1, #0xe00 ; literal pool for: "250 D 400 L 150 W 50 d 0 E "
00000000001d1888	sub	x0, x29, #0xb0
00000000001d188c	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000001d1890	adrp	x1, 1101 ; 0x61e000
00000000001d1894	add	x1, x1, #0x7e ; literal pool for: "0 0 moveto "
00000000001d1898	sub	x0, x29, #0xb0
00000000001d189c	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001d18a0	adrp	x1, 1104 ; 0x621000
00000000001d18a4	add	x1, x1, #0xe1c ; literal pool for: "D W add d add 2 div D W add d add 2 div gxcurveto "
00000000001d18a8	sub	x0, x29, #0xb0
00000000001d18ac	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001d18b0	adrp	x1, 1104 ; 0x621000
00000000001d18b4	add	x1, x1, #0xe4f ; literal pool for: "E 2 mul vline "
00000000001d18b8	sub	x0, x29, #0xb0
00000000001d18bc	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001d18c0	adrp	x1, 1104 ; 0x621000
00000000001d18c4	add	x1, x1, #0xe5e ; literal pool for: "0 d d neg d d neg 0 curve "
00000000001d18c8	sub	x0, x29, #0xb0
00000000001d18cc	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001d18d0	adrp	x1, 1104 ; 0x621000
00000000001d18d4	add	x1, x1, #0xe79 ; literal pool for: "E 2 mul neg vline "
00000000001d18d8	sub	x0, x29, #0xb0
00000000001d18dc	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001d18e0	adrp	x1, 1104 ; 0x621000
00000000001d18e4	add	x1, x1, #0xe8c ; literal pool for: "D W add d sub 2 div neg D W add d sub 2 div neg gycurve "
00000000001d18e8	sub	x0, x29, #0xb0
00000000001d18ec	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001d18f0	adrp	x1, 1104 ; 0x621000
00000000001d18f4	add	x1, x1, #0xec5 ; literal pool for: "d 10 mul neg hline d neg vline "
00000000001d18f8	sub	x0, x29, #0xb0
00000000001d18fc	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001d1900	adrp	x1, 1104 ; 0x621000
00000000001d1904	add	x1, x1, #0xee5 ; literal pool for: "0 0 lineto "
00000000001d1908	sub	x0, x29, #0xb0
00000000001d190c	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001d1910	stp	xzr, xzr, [x29, #-0xe0]
00000000001d1914	stur	xzr, [x29, #-0xd0]
00000000001d1918	ldp	x22, x8, [x19, #0x1a8]
00000000001d191c	cmp	x8, x22
00000000001d1920	b.eq	0x1d1948
00000000001d1924	sub	x20, x8, #0x30
00000000001d1928	mov	x24, x20
00000000001d192c	ldr	x8, [x24], #-0x30
00000000001d1930	ldr	x8, [x8]
00000000001d1934	mov	x0, x20
00000000001d1938	blr	x8
00000000001d193c	cmp	x20, x22
00000000001d1940	mov	x20, x24
00000000001d1944	b.ne	0x1d192c
00000000001d1948	str	x22, [x19, #0x1b0]
00000000001d194c	ldursb	w8, [x29, #-0x99]
00000000001d1950	ldur	x9, [x29, #-0xb0]
00000000001d1954	cmp	w8, #0x0
00000000001d1958	sub	x8, x29, #0xb0
00000000001d195c	csel	x0, x9, x8, lt
00000000001d1960	ldr	x4, [x19, #0x1d8]
00000000001d1964	sub	x2, x29, #0xe0
00000000001d1968	mov	x1, x21
00000000001d196c	mov	x3, x23
00000000001d1970	bl	__ZL16ProcessAlgorithmPKcRKNSt3__16vectorI8CDPParamNS1_9allocatorIS3_EEEERNS2_I10ShapeDescrNS4_IS9_EEEERNS2_I10CDPControlNS4_ISD_EEEEP13ParamProvider
00000000001d1974	ldur	x26, [x29, #-0xe0]
00000000001d1978	adrp	x1, 1104 ; 0x621000
00000000001d197c	add	x1, x1, #0xe00 ; literal pool for: "250 D 400 L 150 W 50 d 0 E "
00000000001d1980	sub	x0, x29, #0xb0
00000000001d1984	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000001d1988	adrp	x1, 1104 ; 0x621000
00000000001d198c	add	x1, x1, #0xef1 ; literal pool for: "1 D L 0 control 2 0 L neg 0 control 3 D W add L 0 control 4 D 2 div L 0 control "
00000000001d1990	sub	x0, x29, #0xb0
00000000001d1994	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001d1998	adrp	x1, 1104 ; 0x621000
00000000001d199c	add	x1, x1, #0xf42 ; literal pool for: "0 E neg moveto "
00000000001d19a0	sub	x0, x29, #0xb0
00000000001d19a4	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001d19a8	adrp	x1, 1104 ; 0x621000
00000000001d19ac	add	x1, x1, #0xe1c ; literal pool for: "D W add d add 2 div D W add d add 2 div gxcurveto "
00000000001d19b0	sub	x0, x29, #0xb0
00000000001d19b4	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001d19b8	adrp	x1, 1104 ; 0x621000
00000000001d19bc	add	x1, x1, #0xe5e ; literal pool for: "0 d d neg d d neg 0 curve "
00000000001d19c0	sub	x0, x29, #0xb0
00000000001d19c4	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001d19c8	adrp	x1, 1104 ; 0x621000
00000000001d19cc	add	x1, x1, #0xf52 ; literal pool for: "D W add d sub 2 div neg D W add d sub 2 div neg E sub gycurve "
00000000001d19d0	sub	x0, x29, #0xb0
00000000001d19d4	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001d19d8	adrp	x1, 1101 ; 0x61e000
00000000001d19dc	add	x1, x1, #0x11d ; literal pool for: "finishx "
00000000001d19e0	sub	x0, x29, #0xb0
00000000001d19e4	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001d19e8	stp	xzr, xzr, [x29, #-0xf8]
00000000001d19ec	stur	xzr, [x29, #-0xe8]
00000000001d19f0	ldp	x20, x8, [x19, #0x1a8]
00000000001d19f4	cmp	x8, x20
00000000001d19f8	b.eq	0x1d1a20
00000000001d19fc	sub	x22, x8, #0x30
00000000001d1a00	mov	x24, x22
00000000001d1a04	ldr	x8, [x24], #-0x30
00000000001d1a08	ldr	x8, [x8]
00000000001d1a0c	mov	x0, x22
00000000001d1a10	blr	x8
00000000001d1a14	cmp	x22, x20
00000000001d1a18	mov	x22, x24
00000000001d1a1c	b.ne	0x1d1a04
00000000001d1a20	str	x20, [x19, #0x1b0]
00000000001d1a24	ldursb	w8, [x29, #-0x99]
00000000001d1a28	ldur	x9, [x29, #-0xb0]
00000000001d1a2c	cmp	w8, #0x0
00000000001d1a30	sub	x8, x29, #0xb0
00000000001d1a34	csel	x0, x9, x8, lt
00000000001d1a38	ldr	x4, [x19, #0x1d8]
00000000001d1a3c	sub	x2, x29, #0xf8
00000000001d1a40	mov	x1, x21
00000000001d1a44	mov	x3, x23
00000000001d1a48	bl	__ZL16ProcessAlgorithmPKcRKNSt3__16vectorI8CDPParamNS1_9allocatorIS3_EEEERNS2_I10ShapeDescrNS4_IS9_EEEERNS2_I10CDPControlNS4_ISD_EEEEP13ParamProvider
00000000001d1a4c	ldr	x8, [x21]
00000000001d1a50	ldr	d0, [x8, #0x90]
00000000001d1a54	fcmp	d0, #0.0
00000000001d1a58	b.gt	0x1d1a68
00000000001d1a5c	ldr	d0, [x8, #0x98]
00000000001d1a60	movi	d1, #0000000000000000
00000000001d1a64	fminnm	d0, d0, d1
00000000001d1a68	ldur	x22, [x29, #-0xf8]
00000000001d1a6c	str	d0, [x8, #0x88]
00000000001d1a70	stp	xzr, xzr, [sp, #0x120]
00000000001d1a74	str	xzr, [sp, #0x130]
00000000001d1a78	ldp	x20, x8, [x19, #0x1a8]
00000000001d1a7c	cmp	x8, x20
00000000001d1a80	b.eq	0x1d1aa8
00000000001d1a84	sub	x24, x8, #0x30
00000000001d1a88	mov	x25, x24
00000000001d1a8c	ldr	x8, [x25], #-0x30
00000000001d1a90	ldr	x8, [x8]
00000000001d1a94	mov	x0, x24
00000000001d1a98	blr	x8
00000000001d1a9c	cmp	x24, x20
00000000001d1aa0	mov	x24, x25
00000000001d1aa4	b.ne	0x1d1a8c
00000000001d1aa8	str	x20, [x19, #0x1b0]
00000000001d1aac	ldursb	w8, [x29, #-0x99]
00000000001d1ab0	ldur	x9, [x29, #-0xb0]
00000000001d1ab4	cmp	w8, #0x0
00000000001d1ab8	sub	x8, x29, #0xb0
00000000001d1abc	csel	x0, x9, x8, lt
00000000001d1ac0	ldr	x4, [x19, #0x1d8]
00000000001d1ac4	add	x2, sp, #0x120
00000000001d1ac8	mov	x1, x21
00000000001d1acc	mov	x3, x23
00000000001d1ad0	bl	__ZL16ProcessAlgorithmPKcRKNSt3__16vectorI8CDPParamNS1_9allocatorIS3_EEEERNS2_I10ShapeDescrNS4_IS9_EEEERNS2_I10CDPControlNS4_ISD_EEEEP13ParamProvider
00000000001d1ad4	ldr	x8, [x21]
00000000001d1ad8	ldr	d0, [x8, #0x90]
00000000001d1adc	fcmp	d0, d10
00000000001d1ae0	b.gt	0x1d1af0
00000000001d1ae4	ldr	d0, [x8, #0x98]
00000000001d1ae8	fcmp	d0, d10
00000000001d1aec	fcsel	d0, d0, d10, mi
00000000001d1af0	ldr	x21, [sp, #0x120]
00000000001d1af4	str	d0, [x8, #0x88]
00000000001d1af8	ldr	x8, [x19]
00000000001d1afc	ldr	x9, [x8, #0x458]
00000000001d1b00	add	x8, sp, #0xf0
00000000001d1b04	mov	x0, x19
00000000001d1b08	blr	x9
00000000001d1b0c	ldr	x8, [x19]
00000000001d1b10	ldr	x9, [x8, #0x1f8]
00000000001d1b14	add	x8, sp, #0x70
00000000001d1b18	mov	x0, x19
00000000001d1b1c	blr	x9
00000000001d1b20	ldp	d0, d1, [sp, #0x70]
00000000001d1b24	ldp	d2, d3, [sp, #0xf0]
00000000001d1b28	fsub	d0, d0, d2
00000000001d1b2c	fsub	d1, d1, d3
00000000001d1b30	fmul	d1, d1, d1
00000000001d1b34	fmadd	d0, d0, d0, d1
00000000001d1b38	fsqrt	d0, d0
00000000001d1b3c	fadd	d0, d0, d0
00000000001d1b40	fadd	d1, d8, d15
; ... (truncated 533 instructions)
```

### `CDGraphicHelixProtein::CreateStyleSplines() const`

- **符号原名**：`__ZNK21CDGraphicHelixProtein18CreateStyleSplinesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：213 行

```asm
00000000001cff68	sub	sp, sp, #0x70
00000000001cff6c	stp	x28, x27, [sp, #0x10]
00000000001cff70	stp	x26, x25, [sp, #0x20]
00000000001cff74	stp	x24, x23, [sp, #0x30]
00000000001cff78	stp	x22, x21, [sp, #0x40]
00000000001cff7c	stp	x20, x19, [sp, #0x50]
00000000001cff80	stp	x29, x30, [sp, #0x60]
00000000001cff84	add	x29, sp, #0x60
00000000001cff88	mov	x19, x0
00000000001cff8c	ldp	x9, x8, [x0, #0x170]
00000000001cff90	sub	x8, x8, x9
00000000001cff94	asr	x8, x8, #3
00000000001cff98	mov	x9, #-0x5555555555555556
00000000001cff9c	movk	x9, #0xaaab
00000000001cffa0	umulh	x9, x8, x9
00000000001cffa4	lsr	x9, x9, #1
00000000001cffa8	str	x9, [sp, #0x8]
00000000001cffac	sub	w9, w8, w9, lsl #1
00000000001cffb0	ldp	x10, x8, [x0, #0x1e0]
00000000001cffb4	sub	x8, x8, x10
00000000001cffb8	cmp	w9, #0x0
00000000001cffbc	cinc	w9, w9, lt
00000000001cffc0	sbfx	x24, x9, #1, #31
00000000001cffc4	cmp	x24, x8, asr #3
00000000001cffc8	b.ls	0x1d00a4
00000000001cffcc	lsr	x8, x8, #3
00000000001cffd0	sub	w25, w24, w8
00000000001cffd4	cmp	w25, #0x1
00000000001cffd8	b.lt	0x1d00a4
00000000001cffdc	mov	w26, #0x0
00000000001cffe0	add	x20, x19, #0x1e0
00000000001cffe4	add	x21, x19, #0x1f0
00000000001cffe8	mov	x27, #0x7ffffffffffffff8
00000000001cffec	mov	x28, #0x1fffffffffffffff
00000000001cfff0	mov	x0, x19
00000000001cfff4	bl	__ZNK21CDGraphicHelixProtein24CreateDefaultStyleSplineEv
00000000001cfff8	mov	x22, x0
00000000001cfffc	ldp	x8, x9, [x19, #0x1e8]
00000000001d0000	cmp	x8, x9
00000000001d0004	b.eq	0x1d0014
00000000001d0008	str	x22, [x8], #0x8
00000000001d000c	str	x8, [x19, #0x1e8]
00000000001d0010	b	0x1d0098
00000000001d0014	ldr	x9, [x20]
00000000001d0018	sub	x8, x8, x9
00000000001d001c	asr	x23, x8, #3
00000000001d0020	add	x9, x23, #0x1
00000000001d0024	lsr	x10, x9, #61
00000000001d0028	cbnz	x10, 0x1d02b4
00000000001d002c	asr	x10, x8, #2
00000000001d0030	cmp	x10, x9
00000000001d0034	csel	x9, x10, x9, hi
00000000001d0038	cmp	x8, x27
00000000001d003c	csel	x1, x9, x28, lo
00000000001d0040	cbz	x1, 0x1d0050
00000000001d0044	mov	x0, x21
00000000001d0048	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP8CDSplineEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000001d004c	b	0x1d0054
00000000001d0050	mov	x0, #0x0
00000000001d0054	add	x9, x0, x23, lsl #3
00000000001d0058	mov	x10, x9
00000000001d005c	str	x22, [x10], #0x8
00000000001d0060	ldp	x11, x8, [x19, #0x1e0]
00000000001d0064	cmp	x8, x11
00000000001d0068	b.eq	0x1d0080
00000000001d006c	ldr	x12, [x8, #-0x8]!
00000000001d0070	str	x12, [x9, #-0x8]!
00000000001d0074	cmp	x8, x11
00000000001d0078	b.ne	0x1d006c
00000000001d007c	ldr	x8, [x20]
00000000001d0080	add	x11, x0, x1, lsl #3
00000000001d0084	stp	x9, x10, [x19, #0x1e0]
00000000001d0088	str	x11, [x19, #0x1f0]
00000000001d008c	cbz	x8, 0x1d0098
00000000001d0090	mov	x0, x8
00000000001d0094	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001d0098	add	w26, w26, #0x1
00000000001d009c	cmp	w26, w25
00000000001d00a0	b.ne	0x1cfff0
00000000001d00a4	ldp	x9, x8, [x19, #0x1f8]
00000000001d00a8	sub	x8, x8, x9
00000000001d00ac	cmp	x24, x8, asr #3
00000000001d00b0	b.ls	0x1d0190
00000000001d00b4	lsr	x8, x8, #3
00000000001d00b8	sub	w24, w24, w8
00000000001d00bc	cmp	w24, #0x1
00000000001d00c0	b.lt	0x1d0190
00000000001d00c4	mov	w25, #0x0
00000000001d00c8	add	x20, x19, #0x1f8
00000000001d00cc	add	x21, x19, #0x208
00000000001d00d0	mov	x26, #0x7ffffffffffffff8
00000000001d00d4	mov	x27, #0x1fffffffffffffff
00000000001d00d8	mov	x0, x19
00000000001d00dc	bl	__ZNK21CDGraphicHelixProtein24CreateDefaultStyleSplineEv
00000000001d00e0	mov	x22, x0
00000000001d00e4	ldr	x8, [x19, #0x200]
00000000001d00e8	ldr	x9, [x19, #0x208]
00000000001d00ec	cmp	x8, x9
00000000001d00f0	b.eq	0x1d0100
00000000001d00f4	str	x22, [x8], #0x8
00000000001d00f8	str	x8, [x19, #0x200]
00000000001d00fc	b	0x1d0184
00000000001d0100	ldr	x9, [x20]
00000000001d0104	sub	x8, x8, x9
00000000001d0108	asr	x23, x8, #3
00000000001d010c	add	x9, x23, #0x1
00000000001d0110	lsr	x10, x9, #61
00000000001d0114	cbnz	x10, 0x1d02b4
00000000001d0118	asr	x10, x8, #2
00000000001d011c	cmp	x10, x9
00000000001d0120	csel	x9, x10, x9, hi
00000000001d0124	cmp	x8, x26
00000000001d0128	csel	x1, x9, x27, lo
00000000001d012c	cbz	x1, 0x1d013c
00000000001d0130	mov	x0, x21
00000000001d0134	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP8CDSplineEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000001d0138	b	0x1d0140
00000000001d013c	mov	x0, #0x0
00000000001d0140	add	x9, x0, x23, lsl #3
00000000001d0144	mov	x10, x9
00000000001d0148	str	x22, [x10], #0x8
00000000001d014c	ldp	x11, x8, [x19, #0x1f8]
00000000001d0150	cmp	x8, x11
00000000001d0154	b.eq	0x1d016c
00000000001d0158	ldr	x12, [x8, #-0x8]!
00000000001d015c	str	x12, [x9, #-0x8]!
00000000001d0160	cmp	x8, x11
00000000001d0164	b.ne	0x1d0158
00000000001d0168	ldr	x8, [x20]
00000000001d016c	add	x11, x0, x1, lsl #3
00000000001d0170	stp	x9, x10, [x19, #0x1f8]
00000000001d0174	str	x11, [x19, #0x208]
00000000001d0178	cbz	x8, 0x1d0184
00000000001d017c	mov	x0, x8
00000000001d0180	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001d0184	add	w25, w25, #0x1
00000000001d0188	cmp	w25, w24
00000000001d018c	b.ne	0x1d00d8
00000000001d0190	ldr	x8, [x19, #0x218]
00000000001d0194	ldr	x9, [x19, #0x210]
00000000001d0198	sub	x8, x8, x9
00000000001d019c	asr	x9, x8, #3
00000000001d01a0	ldr	x10, [sp, #0x8]
00000000001d01a4	cmp	x9, w10, sxtw
00000000001d01a8	b.hs	0x1d0294
00000000001d01ac	mov	x9, x10
00000000001d01b0	lsr	x8, x8, #3
00000000001d01b4	sub	w23, w9, w8
00000000001d01b8	cmp	w23, #0x1
00000000001d01bc	b.lt	0x1d0294
00000000001d01c0	mov	w24, #0x0
00000000001d01c4	add	x20, x19, #0x210
00000000001d01c8	add	x21, x19, #0x220
00000000001d01cc	mov	x25, #0x7ffffffffffffff8
00000000001d01d0	mov	x26, #0x1fffffffffffffff
00000000001d01d4	mov	x0, x19
00000000001d01d8	bl	__ZNK21CDGraphicHelixProtein24CreateDefaultStyleSplineEv
00000000001d01dc	mov	x22, x0
00000000001d01e0	ldr	x8, [x19, #0x218]
00000000001d01e4	ldr	x9, [x19, #0x220]
00000000001d01e8	cmp	x8, x9
00000000001d01ec	b.eq	0x1d01fc
00000000001d01f0	str	x22, [x8], #0x8
00000000001d01f4	str	x8, [x19, #0x218]
00000000001d01f8	b	0x1d0288
00000000001d01fc	ldr	x9, [x20]
00000000001d0200	sub	x8, x8, x9
00000000001d0204	asr	x27, x8, #3
00000000001d0208	add	x9, x27, #0x1
00000000001d020c	lsr	x10, x9, #61
00000000001d0210	cbnz	x10, 0x1d02b4
00000000001d0214	asr	x10, x8, #2
00000000001d0218	cmp	x10, x9
00000000001d021c	csel	x9, x10, x9, hi
00000000001d0220	cmp	x8, x25
00000000001d0224	csel	x1, x9, x26, lo
00000000001d0228	cbz	x1, 0x1d0238
00000000001d022c	mov	x0, x21
00000000001d0230	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP8CDSplineEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000001d0234	b	0x1d023c
00000000001d0238	mov	x0, #0x0
00000000001d023c	add	x9, x0, x27, lsl #3
00000000001d0240	mov	x10, x9
00000000001d0244	str	x22, [x10], #0x8
00000000001d0248	ldr	x8, [x19, #0x218]
00000000001d024c	ldr	x11, [x19, #0x210]
00000000001d0250	cmp	x8, x11
00000000001d0254	b.eq	0x1d026c
00000000001d0258	ldr	x12, [x8, #-0x8]!
00000000001d025c	str	x12, [x9, #-0x8]!
00000000001d0260	cmp	x8, x11
00000000001d0264	b.ne	0x1d0258
00000000001d0268	ldr	x8, [x20]
00000000001d026c	str	x9, [x19, #0x210]
00000000001d0270	add	x9, x0, x1, lsl #3
00000000001d0274	str	x10, [x19, #0x218]
00000000001d0278	str	x9, [x19, #0x220]
00000000001d027c	cbz	x8, 0x1d0288
00000000001d0280	mov	x0, x8
00000000001d0284	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001d0288	add	w24, w24, #0x1
00000000001d028c	cmp	w24, w23
00000000001d0290	b.ne	0x1d01d4
00000000001d0294	ldp	x29, x30, [sp, #0x60]
00000000001d0298	ldp	x20, x19, [sp, #0x50]
00000000001d029c	ldp	x22, x21, [sp, #0x40]
00000000001d02a0	ldp	x24, x23, [sp, #0x30]
00000000001d02a4	ldp	x26, x25, [sp, #0x20]
00000000001d02a8	ldp	x28, x27, [sp, #0x10]
00000000001d02ac	add	sp, sp, #0x70
00000000001d02b0	ret
00000000001d02b4	mov	x0, x20
00000000001d02b8	bl	__ZNKSt3__16vectorIP8CDSplineNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
```

### `CDGraphicHelixProtein::SetColor(CDColor const&)`

- **符号原名**：`__ZN21CDGraphicHelixProtein8SetColorERK7CDColor`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：124 行

```asm
00000000001d0fec	sub	sp, sp, #0x40
00000000001d0ff0	stp	x22, x21, [sp, #0x10]
00000000001d0ff4	stp	x20, x19, [sp, #0x20]
00000000001d0ff8	stp	x29, x30, [sp, #0x30]
00000000001d0ffc	add	x29, sp, #0x30
00000000001d1000	mov	x20, x1
00000000001d1004	mov	x19, x0
00000000001d1008	bl	__ZNK8CDObject9IsUndoingEv
00000000001d100c	tbnz	w0, #0x0, 0x1d1044
00000000001d1010	ldr	x8, [x19]
00000000001d1014	ldr	x8, [x8, #0xd8]
00000000001d1018	mov	x0, x19
00000000001d101c	blr	x8
00000000001d1020	ldr	x8, [x0, #0x10]
00000000001d1024	cbz	x8, 0x1d1044
00000000001d1028	ldr	x8, [x19]
00000000001d102c	ldr	x8, [x8, #0xd8]
00000000001d1030	mov	x0, x19
00000000001d1034	blr	x8
00000000001d1038	ldr	x8, [x0]
00000000001d103c	ldrh	w8, [x8, #0x1c]
00000000001d1040	cbz	w8, 0x1d10d8
00000000001d1044	ldr	x21, [x19, #0x1e0]
00000000001d1048	ldr	x8, [x19, #0x1e8]
00000000001d104c	cmp	x21, x8
00000000001d1050	b.eq	0x1d106c
00000000001d1054	ldr	x0, [x21], #0x8
00000000001d1058	ldr	x8, [x0]
00000000001d105c	ldr	x8, [x8, #0x318]
00000000001d1060	mov	x1, x20
00000000001d1064	blr	x8
00000000001d1068	b	0x1d1048
00000000001d106c	ldr	x21, [x19, #0x1f8]
00000000001d1070	ldr	x8, [x19, #0x200]
00000000001d1074	cmp	x21, x8
00000000001d1078	b.eq	0x1d1094
00000000001d107c	ldr	x0, [x21], #0x8
00000000001d1080	ldr	x8, [x0]
00000000001d1084	ldr	x8, [x8, #0x318]
00000000001d1088	mov	x1, x20
00000000001d108c	blr	x8
00000000001d1090	b	0x1d1070
00000000001d1094	ldr	x21, [x19, #0x210]
00000000001d1098	ldr	x8, [x19, #0x218]
00000000001d109c	cmp	x21, x8
00000000001d10a0	b.eq	0x1d10bc
00000000001d10a4	ldr	x0, [x21], #0x8
00000000001d10a8	ldr	x8, [x0]
00000000001d10ac	ldr	x8, [x8, #0x318]
00000000001d10b0	mov	x1, x20
00000000001d10b4	blr	x8
00000000001d10b8	b	0x1d1098
00000000001d10bc	mov	x0, x19
00000000001d10c0	mov	x1, x20
00000000001d10c4	ldp	x29, x30, [sp, #0x30]
00000000001d10c8	ldp	x20, x19, [sp, #0x20]
00000000001d10cc	ldp	x22, x21, [sp, #0x10]
00000000001d10d0	add	sp, sp, #0x40
00000000001d10d4	b	__ZN8CDObject8SetColorERK7CDColor
00000000001d10d8	ldr	x8, [x19]
00000000001d10dc	ldr	x8, [x8, #0xd8]
00000000001d10e0	mov	x0, x19
00000000001d10e4	blr	x8
00000000001d10e8	ldr	x21, [x0]
00000000001d10ec	ldr	x8, [x19]
00000000001d10f0	ldr	x8, [x8, #0xd8]
00000000001d10f4	mov	x0, x19
00000000001d10f8	blr	x8
00000000001d10fc	add	x8, x0, #0x8
00000000001d1100	cmp	x21, x8
00000000001d1104	b.eq	0x1d1170
00000000001d1108	ldr	w1, [x21, #0x1c]
00000000001d110c	mov	x0, x19
00000000001d1110	bl	__ZNK21CDGraphicHelixProtein14GetStyleSplineEi
00000000001d1114	ldr	x8, [x0]
00000000001d1118	ldr	x8, [x8, #0x318]
00000000001d111c	mov	x1, x20
00000000001d1120	blr	x8
00000000001d1124	ldr	x8, [x21, #0x8]
00000000001d1128	cbz	x8, 0x1d113c
00000000001d112c	mov	x22, x8
00000000001d1130	ldr	x8, [x8]
00000000001d1134	cbnz	x8, 0x1d112c
00000000001d1138	b	0x1d1150
00000000001d113c	ldr	x22, [x21, #0x10]
00000000001d1140	ldr	x8, [x22]
00000000001d1144	cmp	x8, x21
00000000001d1148	mov	x21, x22
00000000001d114c	b.ne	0x1d113c
00000000001d1150	ldr	x8, [x19]
00000000001d1154	ldr	x8, [x8, #0xd8]
00000000001d1158	mov	x0, x19
00000000001d115c	blr	x8
00000000001d1160	add	x8, x0, #0x8
00000000001d1164	mov	x21, x22
00000000001d1168	cmp	x22, x8
00000000001d116c	b.ne	0x1d1108
00000000001d1170	ldr	x8, [x19, #0x70]
00000000001d1174	add	x0, x8, #0xc8
00000000001d1178	str	x19, [sp, #0x8]
00000000001d117c	add	x1, sp, #0x8
00000000001d1180	bl	__ZNSt3__16__treeIP8CDObject6CDlessNS_9allocatorIS2_EEE4findIS2_EENS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000001d1184	ldr	x8, [x19, #0x70]
00000000001d1188	add	x8, x8, #0xd0
00000000001d118c	cmp	x8, x0
00000000001d1190	b.eq	0x1d11c8
00000000001d1194	ldr	x8, [x19]
00000000001d1198	ldr	x8, [x8, #0x1c0]
00000000001d119c	mov	x0, x19
00000000001d11a0	blr	x8
00000000001d11a4	ldr	x8, [x19, #0x70]
00000000001d11a8	add	x0, x8, #0x518
00000000001d11ac	bl	__ZNK12CdAllObjects18InvalidateDocumentEv
00000000001d11b0	ldr	x8, [x19, #0x70]
00000000001d11b4	add	x0, x8, #0x2b8
00000000001d11b8	bl	__ZNK13CdLassoedOnly18InvalidateDocumentEv
00000000001d11bc	ldr	x8, [x19, #0x70]
00000000001d11c0	add	x0, x8, #0x760
00000000001d11c4	bl	__ZNK13CdStatusStyle10InvalidateEv
00000000001d11c8	ldp	x29, x30, [sp, #0x30]
00000000001d11cc	ldp	x20, x19, [sp, #0x20]
00000000001d11d0	ldp	x22, x21, [sp, #0x10]
00000000001d11d4	add	sp, sp, #0x40
00000000001d11d8	ret
```

### `CDGraphicHelixProtein::GetSubObjectHit(cs::PointTemplate3D<double> const&) const`

- **符号原名**：`__ZNK21CDGraphicHelixProtein15GetSubObjectHitERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：102 行

```asm
00000000001d0458	sub	sp, sp, #0x60
00000000001d045c	stp	d9, d8, [sp, #0x20]
00000000001d0460	stp	x22, x21, [sp, #0x30]
00000000001d0464	stp	x20, x19, [sp, #0x40]
00000000001d0468	stp	x29, x30, [sp, #0x50]
00000000001d046c	add	x29, sp, #0x50
00000000001d0470	mov	x19, x1
00000000001d0474	mov	x20, x0
00000000001d0478	bl	__ZNK14CDBioShapeBase15GetSubObjectHitERKN2cs15PointTemplate3DIdEE
00000000001d047c	mov	x21, x0
00000000001d0480	cbnz	w0, 0x1d05b8
00000000001d0484	ldr	x8, [x20]
00000000001d0488	ldr	x9, [x8, #0x1d0]
00000000001d048c	mov	x8, sp
00000000001d0490	mov	x0, x20
00000000001d0494	blr	x9
00000000001d0498	ldr	d0, [x19]
00000000001d049c	ldr	d1, [sp, #0x8]
00000000001d04a0	adrp	x8, 952 ; 0x588000
00000000001d04a4	ldr	d8, [x8, #0x3a0]
00000000001d04a8	fadd	d2, d0, d8
00000000001d04ac	fcmp	d1, d2
00000000001d04b0	b.hi	0x1d05b4
00000000001d04b4	ldr	d1, [sp, #0x18]
00000000001d04b8	fadd	d1, d1, d8
00000000001d04bc	fcmp	d1, d0
00000000001d04c0	b.le	0x1d05b4
00000000001d04c4	ldr	d0, [x19, #0x8]
00000000001d04c8	ldr	d1, [sp]
00000000001d04cc	fadd	d2, d0, d8
00000000001d04d0	fcmp	d1, d2
00000000001d04d4	b.hi	0x1d05b4
00000000001d04d8	ldr	d1, [sp, #0x10]
00000000001d04dc	fadd	d1, d1, d8
00000000001d04e0	fcmp	d1, d0
00000000001d04e4	b.le	0x1d05b4
00000000001d04e8	ldp	x22, x8, [x20, #0x170]
00000000001d04ec	cmp	x22, x8
00000000001d04f0	b.eq	0x1d05b4
00000000001d04f4	mov	w21, #0x0
00000000001d04f8	ldr	x0, [x22]
00000000001d04fc	ldr	x8, [x0]
00000000001d0500	ldr	x9, [x8, #0x1d0]
00000000001d0504	mov	x8, sp
00000000001d0508	blr	x9
00000000001d050c	ldr	d0, [x19]
00000000001d0510	ldr	d1, [sp, #0x8]
00000000001d0514	fadd	d2, d0, d8
00000000001d0518	fcmp	d1, d2
00000000001d051c	b.hi	0x1d05a0
00000000001d0520	ldr	d1, [sp, #0x18]
00000000001d0524	fadd	d1, d1, d8
00000000001d0528	fcmp	d1, d0
00000000001d052c	b.le	0x1d05a0
00000000001d0530	ldr	d0, [x19, #0x8]
00000000001d0534	ldr	d1, [sp]
00000000001d0538	fadd	d2, d0, d8
00000000001d053c	fcmp	d1, d2
00000000001d0540	b.hi	0x1d05a0
00000000001d0544	ldr	d1, [sp, #0x10]
00000000001d0548	fadd	d1, d1, d8
00000000001d054c	fcmp	d1, d0
00000000001d0550	b.le	0x1d05a0
00000000001d0554	mov	x0, x20
00000000001d0558	bl	__ZNK8CDObject8GetScaleEv
00000000001d055c	mov	x1, x0
00000000001d0560	mov	x0, sp
00000000001d0564	bl	__ZN6CwPolyC1EPK8DocScale
00000000001d0568	ldr	x0, [x22]
00000000001d056c	mov	x1, sp
00000000001d0570	bl	__ZNK8CDSpline6AsPolyER6CwPoly
00000000001d0574	ldp	d0, d1, [x19]
00000000001d0578	mov	x0, sp
00000000001d057c	bl	__ZNK6CwPoly8IsInsideEdd
00000000001d0580	cbz	w0, 0x1d0590
00000000001d0584	ldr	x8, [x22]
00000000001d0588	ldr	w8, [x8, #0x2c]
00000000001d058c	orr	w21, w8, w21
00000000001d0590	ldr	x0, [sp]
00000000001d0594	cbz	x0, 0x1d05a0
00000000001d0598	str	x0, [sp, #0x8]
00000000001d059c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001d05a0	add	x22, x22, #0x8
00000000001d05a4	ldr	x8, [x20, #0x178]
00000000001d05a8	cmp	x22, x8
00000000001d05ac	b.ne	0x1d04f8
00000000001d05b0	b	0x1d05b8
00000000001d05b4	mov	w21, #0x0
00000000001d05b8	mov	x0, x21
00000000001d05bc	ldp	x29, x30, [sp, #0x50]
00000000001d05c0	ldp	x20, x19, [sp, #0x40]
00000000001d05c4	ldp	x22, x21, [sp, #0x30]
00000000001d05c8	ldp	d9, d8, [sp, #0x20]
00000000001d05cc	add	sp, sp, #0x60
00000000001d05d0	ret
00000000001d05d4	mov	x19, x0
00000000001d05d8	ldr	x0, [sp]
00000000001d05dc	cbz	x0, 0x1d05e8
00000000001d05e0	str	x0, [sp, #0x8]
00000000001d05e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001d05e8	mov	x0, x19
00000000001d05ec	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGraphicHelixProtein::CDGraphicHelixProtein(Page const*, CDXBioShapeType)`

- **符号原名**：`__ZN21CDGraphicHelixProteinC2EPK4Page15CDXBioShapeType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：96 行

```asm
00000000001cfb48	stp	x22, x21, [sp, #-0x30]!
00000000001cfb4c	stp	x20, x19, [sp, #0x10]
00000000001cfb50	stp	x29, x30, [sp, #0x20]
00000000001cfb54	add	x29, sp, #0x20
00000000001cfb58	mov	x19, x0
00000000001cfb5c	bl	__ZN14CDBioShapeBaseC2EPK4Page15CDXBioShapeType
00000000001cfb60	adrp	x8, 1214 ; 0x68d000
00000000001cfb64	add	x8, x8, #0x500
00000000001cfb68	str	x8, [x0]
00000000001cfb6c	add	x20, x0, #0x1c0
00000000001cfb70	movi.2d	v0, #0000000000000000
00000000001cfb74	stp	q0, q0, [x0, #0x1e0]
00000000001cfb78	stp	q0, q0, [x0, #0x200]
00000000001cfb7c	str	xzr, [x0, #0x220]
00000000001cfb80	mov	x0, x20
00000000001cfb84	mov	w1, #0x5
00000000001cfb88	bl	__ZNSt3__16vectorI8CDPParamNS_9allocatorIS1_EEE6resizeEm
00000000001cfb8c	ldr	x8, [x19]
00000000001cfb90	ldr	x8, [x8, #0x50]
00000000001cfb94	mov	x0, x19
00000000001cfb98	mov	w1, #0x805
00000000001cfb9c	blr	x8
00000000001cfba0	bl	__ZNK9CDVariant8AsDoubleEv
00000000001cfba4	ldr	x8, [x20]
00000000001cfba8	adrp	x9, 961 ; 0x590000
00000000001cfbac	ldr	d1, [x9, #0x8]
00000000001cfbb0	fmul	d2, d0, d1
00000000001cfbb4	ldr	d1, [x8, #0x10]
00000000001cfbb8	fcmp	d1, d2
00000000001cfbbc	b.gt	0x1cfbcc
00000000001cfbc0	ldr	d1, [x8, #0x18]
00000000001cfbc4	fcmp	d1, d2
00000000001cfbc8	fcsel	d1, d1, d2, mi
00000000001cfbcc	str	d1, [x8, #0x8]
00000000001cfbd0	fmov	d2, #0.50000000
00000000001cfbd4	fmul	d2, d0, d2
00000000001cfbd8	ldr	d3, [x8, #0x30]
00000000001cfbdc	fcmp	d3, d2
00000000001cfbe0	b.gt	0x1cfbf0
00000000001cfbe4	ldr	d3, [x8, #0x38]
00000000001cfbe8	fcmp	d3, d2
00000000001cfbec	fcsel	d3, d3, d2, mi
00000000001cfbf0	str	d3, [x8, #0x28]
00000000001cfbf4	adrp	x9, 961 ; 0x590000
00000000001cfbf8	ldr	d2, [x9, #0x10]
00000000001cfbfc	fmul	d2, d0, d2
00000000001cfc00	ldr	d3, [x8, #0x50]
00000000001cfc04	fcmp	d3, d2
00000000001cfc08	b.gt	0x1cfc18
00000000001cfc0c	ldr	d3, [x8, #0x58]
00000000001cfc10	fcmp	d3, d2
00000000001cfc14	fcsel	d3, d3, d2, mi
00000000001cfc18	str	d3, [x8, #0x48]
00000000001cfc1c	str	d1, [x8, #0x78]
00000000001cfc20	adrp	x9, 961 ; 0x590000
00000000001cfc24	ldr	d2, [x9, #0x18]
00000000001cfc28	fmul	d2, d0, d2
00000000001cfc2c	ldr	d3, [x8, #0x70]
00000000001cfc30	fcmp	d1, d2
00000000001cfc34	fcsel	d1, d1, d2, mi
00000000001cfc38	fcmp	d3, d2
00000000001cfc3c	fcsel	d1, d3, d1, gt
00000000001cfc40	str	d1, [x8, #0x68]
00000000001cfc44	fmov	d1, #0.25000000
00000000001cfc48	fmul	d0, d0, d1
00000000001cfc4c	ldr	d1, [x8, #0x90]
00000000001cfc50	fcmp	d1, d0
00000000001cfc54	b.gt	0x1cfc64
00000000001cfc58	ldr	d1, [x8, #0x98]
00000000001cfc5c	fcmp	d1, d0
00000000001cfc60	fcsel	d1, d1, d0, mi
00000000001cfc64	str	d1, [x8, #0x88]
00000000001cfc68	mov	x0, x19
00000000001cfc6c	ldp	x29, x30, [sp, #0x20]
00000000001cfc70	ldp	x20, x19, [sp, #0x10]
00000000001cfc74	ldp	x22, x21, [sp], #0x30
00000000001cfc78	ret
00000000001cfc7c	b	0x1cfc80
00000000001cfc80	mov	x20, x0
00000000001cfc84	ldr	x0, [x19, #0x210]
00000000001cfc88	cbz	x0, 0x1cfc94
00000000001cfc8c	str	x0, [x19, #0x218]
00000000001cfc90	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001cfc94	add	x21, x19, #0x1e0
00000000001cfc98	ldr	x0, [x19, #0x1f8]
00000000001cfc9c	cbz	x0, 0x1cfca8
00000000001cfca0	str	x0, [x19, #0x200]
00000000001cfca4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001cfca8	ldr	x0, [x21]
00000000001cfcac	cbz	x0, 0x1cfcb8
00000000001cfcb0	str	x0, [x19, #0x1e8]
00000000001cfcb4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001cfcb8	mov	x0, x19
00000000001cfcbc	bl	__ZN14CDBioShapeBaseD2Ev
00000000001cfcc0	mov	x0, x20
00000000001cfcc4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGraphicHelixProtein::DrawShapes(CwPortBase&) const`

- **符号原名**：`__ZNK21CDGraphicHelixProtein10DrawShapesER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：96 行

```asm
00000000001cfde8	sub	sp, sp, #0x60
00000000001cfdec	stp	x26, x25, [sp, #0x10]
00000000001cfdf0	stp	x24, x23, [sp, #0x20]
00000000001cfdf4	stp	x22, x21, [sp, #0x30]
00000000001cfdf8	stp	x20, x19, [sp, #0x40]
00000000001cfdfc	stp	x29, x30, [sp, #0x50]
00000000001cfe00	add	x29, sp, #0x50
00000000001cfe04	mov	x19, x1
00000000001cfe08	mov	x20, x0
00000000001cfe0c	ldr	x8, [x0]
00000000001cfe10	ldr	x8, [x8, #0xb8]
00000000001cfe14	blr	x8
00000000001cfe18	mov	x0, x20
00000000001cfe1c	bl	__ZNK21CDGraphicHelixProtein18CreateStyleSplinesEv
00000000001cfe20	ldp	x24, x8, [x20, #0x170]
00000000001cfe24	cmp	x24, x8
00000000001cfe28	b.eq	0x1cff4c
00000000001cfe2c	add	x21, x20, #0x98
00000000001cfe30	mov	w25, #0x10000
00000000001cfe34	mov	x26, #0x4059000000000000
00000000001cfe38	ldr	x0, [x24]
00000000001cfe3c	str	w25, [x0, #0x2c]
00000000001cfe40	mov	x1, x21
00000000001cfe44	bl	__ZN8CDObject15SetDrawSettingsERKNSt3__13mapI10CDXDatumID9CDVariantNS0_4lessIS2_EENS0_9allocatorINS0_4pairIKS2_S3_EEEEEE
00000000001cfe48	ldr	x23, [x24]
00000000001cfe4c	ldr	w1, [x23, #0x2c]
00000000001cfe50	mov	x0, x20
00000000001cfe54	bl	__ZNK21CDGraphicHelixProtein14GetStyleSplineEi
00000000001cfe58	cbz	x0, 0x1cff0c
00000000001cfe5c	mov	x22, x0
00000000001cfe60	ldr	x8, [x0]
00000000001cfe64	ldr	x9, [x8, #0x308]
00000000001cfe68	mov	x8, sp
00000000001cfe6c	blr	x9
00000000001cfe70	ldr	x8, [x23]
00000000001cfe74	ldr	x8, [x8, #0x318]
00000000001cfe78	mov	x1, sp
00000000001cfe7c	mov	x0, x23
00000000001cfe80	blr	x8
00000000001cfe84	ldr	x0, [x24]
00000000001cfe88	ldrb	w1, [x22, #0x12b]
00000000001cfe8c	bl	__ZN8CDSpline9SetShadedEb
00000000001cfe90	ldrb	w8, [x22, #0x129]
00000000001cfe94	cbz	w8, 0x1cfea8
00000000001cfe98	ldr	d0, [x22, #0x118]
00000000001cfe9c	fcmp	d0, #0.0
00000000001cfea0	cset	w1, eq
00000000001cfea4	b	0x1cfeac
00000000001cfea8	mov	w1, #0x0
00000000001cfeac	ldr	x0, [x24]
00000000001cfeb0	bl	__ZN8CDSpline9SetDashedEb
00000000001cfeb4	ldr	x0, [x24]
00000000001cfeb8	ldrb	w1, [x22, #0x12a]
00000000001cfebc	bl	__ZN8CDSpline9SetFilledEb
00000000001cfec0	ldr	x0, [x24]
00000000001cfec4	ldrb	w1, [x22, #0x128]
00000000001cfec8	bl	__ZN8CDSpline7SetBoldEb
00000000001cfecc	ldr	x0, [x24]
00000000001cfed0	ldr	d0, [x22, #0x198]
00000000001cfed4	fmov	d1, x26
00000000001cfed8	fcmp	d0, d1
00000000001cfedc	cset	w1, ne
00000000001cfee0	bl	__ZN8CDSpline8SetFadedEb
00000000001cfee4	ldr	x0, [x24]
00000000001cfee8	ldr	d0, [x22, #0x198]
00000000001cfeec	fcvtzs	w1, d0
00000000001cfef0	bl	__ZN8CDSpline14SetFadePercentEi
00000000001cfef4	ldr	x0, [x24]
00000000001cfef8	ldr	w8, [x22, #0xf0]
00000000001cfefc	str	w8, [sp]
00000000001cff00	mov	x1, sp
00000000001cff04	bl	__ZN8CDSpline11SetFillTypeERK11CDXFillType
00000000001cff08	ldr	x23, [x24]
00000000001cff0c	ldr	x8, [x20]
00000000001cff10	ldr	x8, [x8, #0x4e8]
00000000001cff14	mov	x0, x20
00000000001cff18	blr	x8
00000000001cff1c	mov	x1, x0
00000000001cff20	mov	x0, x23
00000000001cff24	bl	__ZN8CDSpline9SetClosedEb
00000000001cff28	ldr	x0, [x24], #0x8
00000000001cff2c	ldr	x8, [x0]
00000000001cff30	ldr	x8, [x8, #0x240]
00000000001cff34	mov	x1, x19
00000000001cff38	blr	x8
00000000001cff3c	ldr	x8, [x20, #0x178]
00000000001cff40	add	w25, w25, #0x10, lsl #12
00000000001cff44	cmp	x24, x8
00000000001cff48	b.ne	0x1cfe38
00000000001cff4c	ldp	x29, x30, [sp, #0x50]
00000000001cff50	ldp	x20, x19, [sp, #0x40]
00000000001cff54	ldp	x22, x21, [sp, #0x30]
00000000001cff58	ldp	x24, x23, [sp, #0x20]
00000000001cff5c	ldp	x26, x25, [sp, #0x10]
00000000001cff60	add	sp, sp, #0x60
00000000001cff64	ret
```

### `CDGraphicHelixProtein::SetBold(bool)`

- **符号原名**：`__ZN21CDGraphicHelixProtein7SetBoldEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：88 行

```asm
00000000001d0e8c	stp	x22, x21, [sp, #-0x30]!
00000000001d0e90	stp	x20, x19, [sp, #0x10]
00000000001d0e94	stp	x29, x30, [sp, #0x20]
00000000001d0e98	add	x29, sp, #0x20
00000000001d0e9c	mov	x19, x1
00000000001d0ea0	mov	x20, x0
00000000001d0ea4	ldr	x8, [x0]
00000000001d0ea8	ldr	x8, [x8, #0xd8]
00000000001d0eac	blr	x8
00000000001d0eb0	ldr	x8, [x0, #0x10]
00000000001d0eb4	cbz	x8, 0x1d0ed4
00000000001d0eb8	ldr	x8, [x20]
00000000001d0ebc	ldr	x8, [x8, #0xd8]
00000000001d0ec0	mov	x0, x20
00000000001d0ec4	blr	x8
00000000001d0ec8	ldr	x8, [x0]
00000000001d0ecc	ldrh	w8, [x8, #0x1c]
00000000001d0ed0	cbz	w8, 0x1d0f4c
00000000001d0ed4	ldr	x21, [x20, #0x1e0]
00000000001d0ed8	ldr	x8, [x20, #0x1e8]
00000000001d0edc	cmp	x21, x8
00000000001d0ee0	b.eq	0x1d0ef4
00000000001d0ee4	ldr	x0, [x21], #0x8
00000000001d0ee8	mov	x1, x19
00000000001d0eec	bl	__ZN8CDSpline7SetBoldEb
00000000001d0ef0	b	0x1d0ed8
00000000001d0ef4	ldr	x21, [x20, #0x1f8]
00000000001d0ef8	ldr	x8, [x20, #0x200]
00000000001d0efc	cmp	x21, x8
00000000001d0f00	b.eq	0x1d0f14
00000000001d0f04	ldr	x0, [x21], #0x8
00000000001d0f08	mov	x1, x19
00000000001d0f0c	bl	__ZN8CDSpline7SetBoldEb
00000000001d0f10	b	0x1d0ef8
00000000001d0f14	ldr	x21, [x20, #0x210]
00000000001d0f18	ldr	x8, [x20, #0x218]
00000000001d0f1c	cmp	x21, x8
00000000001d0f20	b.eq	0x1d0f34
00000000001d0f24	ldr	x0, [x21], #0x8
00000000001d0f28	mov	x1, x19
00000000001d0f2c	bl	__ZN8CDSpline7SetBoldEb
00000000001d0f30	b	0x1d0f18
00000000001d0f34	mov	x0, x20
00000000001d0f38	mov	x1, x19
00000000001d0f3c	ldp	x29, x30, [sp, #0x20]
00000000001d0f40	ldp	x20, x19, [sp, #0x10]
00000000001d0f44	ldp	x22, x21, [sp], #0x30
00000000001d0f48	b	__ZN9CDGraphic7SetBoldEb
00000000001d0f4c	ldr	x8, [x20]
00000000001d0f50	ldr	x8, [x8, #0xd8]
00000000001d0f54	mov	x0, x20
00000000001d0f58	blr	x8
00000000001d0f5c	ldr	x21, [x0]
00000000001d0f60	ldr	x8, [x20]
00000000001d0f64	ldr	x8, [x8, #0xd8]
00000000001d0f68	mov	x0, x20
00000000001d0f6c	blr	x8
00000000001d0f70	add	x8, x0, #0x8
00000000001d0f74	cmp	x21, x8
00000000001d0f78	b.eq	0x1d0fdc
00000000001d0f7c	ldr	w1, [x21, #0x1c]
00000000001d0f80	mov	x0, x20
00000000001d0f84	bl	__ZNK21CDGraphicHelixProtein14GetStyleSplineEi
00000000001d0f88	mov	x1, x19
00000000001d0f8c	bl	__ZN8CDSpline7SetBoldEb
00000000001d0f90	ldr	x8, [x21, #0x8]
00000000001d0f94	cbz	x8, 0x1d0fa8
00000000001d0f98	mov	x22, x8
00000000001d0f9c	ldr	x8, [x8]
00000000001d0fa0	cbnz	x8, 0x1d0f98
00000000001d0fa4	b	0x1d0fbc
00000000001d0fa8	ldr	x22, [x21, #0x10]
00000000001d0fac	ldr	x8, [x22]
00000000001d0fb0	cmp	x8, x21
00000000001d0fb4	mov	x21, x22
00000000001d0fb8	b.ne	0x1d0fa8
00000000001d0fbc	ldr	x8, [x20]
00000000001d0fc0	ldr	x8, [x8, #0xd8]
00000000001d0fc4	mov	x0, x20
00000000001d0fc8	blr	x8
00000000001d0fcc	add	x8, x0, #0x8
00000000001d0fd0	mov	x21, x22
00000000001d0fd4	cmp	x22, x8
00000000001d0fd8	b.ne	0x1d0f7c
00000000001d0fdc	ldp	x29, x30, [sp, #0x20]
00000000001d0fe0	ldp	x20, x19, [sp, #0x10]
00000000001d0fe4	ldp	x22, x21, [sp], #0x30
00000000001d0fe8	ret
```

### `CDGraphicHelixProtein::SetDashed(bool)`

- **符号原名**：`__ZN21CDGraphicHelixProtein9SetDashedEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：88 行

```asm
00000000001d11dc	stp	x22, x21, [sp, #-0x30]!
00000000001d11e0	stp	x20, x19, [sp, #0x10]
00000000001d11e4	stp	x29, x30, [sp, #0x20]
00000000001d11e8	add	x29, sp, #0x20
00000000001d11ec	mov	x19, x1
00000000001d11f0	mov	x20, x0
00000000001d11f4	ldr	x8, [x0]
00000000001d11f8	ldr	x8, [x8, #0xd8]
00000000001d11fc	blr	x8
00000000001d1200	ldr	x8, [x0, #0x10]
00000000001d1204	cbz	x8, 0x1d1224
00000000001d1208	ldr	x8, [x20]
00000000001d120c	ldr	x8, [x8, #0xd8]
00000000001d1210	mov	x0, x20
00000000001d1214	blr	x8
00000000001d1218	ldr	x8, [x0]
00000000001d121c	ldrh	w8, [x8, #0x1c]
00000000001d1220	cbz	w8, 0x1d129c
00000000001d1224	ldr	x21, [x20, #0x1e0]
00000000001d1228	ldr	x8, [x20, #0x1e8]
00000000001d122c	cmp	x21, x8
00000000001d1230	b.eq	0x1d1244
00000000001d1234	ldr	x0, [x21], #0x8
00000000001d1238	mov	x1, x19
00000000001d123c	bl	__ZN8CDSpline9SetDashedEb
00000000001d1240	b	0x1d1228
00000000001d1244	ldr	x21, [x20, #0x1f8]
00000000001d1248	ldr	x8, [x20, #0x200]
00000000001d124c	cmp	x21, x8
00000000001d1250	b.eq	0x1d1264
00000000001d1254	ldr	x0, [x21], #0x8
00000000001d1258	mov	x1, x19
00000000001d125c	bl	__ZN8CDSpline9SetDashedEb
00000000001d1260	b	0x1d1248
00000000001d1264	ldr	x21, [x20, #0x210]
00000000001d1268	ldr	x8, [x20, #0x218]
00000000001d126c	cmp	x21, x8
00000000001d1270	b.eq	0x1d1284
00000000001d1274	ldr	x0, [x21], #0x8
00000000001d1278	mov	x1, x19
00000000001d127c	bl	__ZN8CDSpline9SetDashedEb
00000000001d1280	b	0x1d1268
00000000001d1284	mov	x0, x20
00000000001d1288	mov	x1, x19
00000000001d128c	ldp	x29, x30, [sp, #0x20]
00000000001d1290	ldp	x20, x19, [sp, #0x10]
00000000001d1294	ldp	x22, x21, [sp], #0x30
00000000001d1298	b	__ZN9CDGraphic9SetDashedEb
00000000001d129c	ldr	x8, [x20]
00000000001d12a0	ldr	x8, [x8, #0xd8]
00000000001d12a4	mov	x0, x20
00000000001d12a8	blr	x8
00000000001d12ac	ldr	x21, [x0]
00000000001d12b0	ldr	x8, [x20]
00000000001d12b4	ldr	x8, [x8, #0xd8]
00000000001d12b8	mov	x0, x20
00000000001d12bc	blr	x8
00000000001d12c0	add	x8, x0, #0x8
00000000001d12c4	cmp	x21, x8
00000000001d12c8	b.eq	0x1d132c
00000000001d12cc	ldr	w1, [x21, #0x1c]
00000000001d12d0	mov	x0, x20
00000000001d12d4	bl	__ZNK21CDGraphicHelixProtein14GetStyleSplineEi
00000000001d12d8	mov	x1, x19
00000000001d12dc	bl	__ZN8CDSpline9SetDashedEb
00000000001d12e0	ldr	x8, [x21, #0x8]
00000000001d12e4	cbz	x8, 0x1d12f8
00000000001d12e8	mov	x22, x8
00000000001d12ec	ldr	x8, [x8]
00000000001d12f0	cbnz	x8, 0x1d12e8
00000000001d12f4	b	0x1d130c
00000000001d12f8	ldr	x22, [x21, #0x10]
00000000001d12fc	ldr	x8, [x22]
00000000001d1300	cmp	x8, x21
00000000001d1304	mov	x21, x22
00000000001d1308	b.ne	0x1d12f8
00000000001d130c	ldr	x8, [x20]
00000000001d1310	ldr	x8, [x8, #0xd8]
00000000001d1314	mov	x0, x20
00000000001d1318	blr	x8
00000000001d131c	add	x8, x0, #0x8
00000000001d1320	mov	x21, x22
00000000001d1324	cmp	x22, x8
00000000001d1328	b.ne	0x1d12cc
00000000001d132c	ldp	x29, x30, [sp, #0x20]
00000000001d1330	ldp	x20, x19, [sp, #0x10]
00000000001d1334	ldp	x22, x21, [sp], #0x30
00000000001d1338	ret
```

### `CDGraphicHelixProtein::SetFaded(bool)`

- **符号原名**：`__ZN21CDGraphicHelixProtein8SetFadedEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：88 行

```asm
00000000001d133c	stp	x22, x21, [sp, #-0x30]!
00000000001d1340	stp	x20, x19, [sp, #0x10]
00000000001d1344	stp	x29, x30, [sp, #0x20]
00000000001d1348	add	x29, sp, #0x20
00000000001d134c	mov	x19, x1
00000000001d1350	mov	x20, x0
00000000001d1354	ldr	x8, [x0]
00000000001d1358	ldr	x8, [x8, #0xd8]
00000000001d135c	blr	x8
00000000001d1360	ldr	x8, [x0, #0x10]
00000000001d1364	cbz	x8, 0x1d1384
00000000001d1368	ldr	x8, [x20]
00000000001d136c	ldr	x8, [x8, #0xd8]
00000000001d1370	mov	x0, x20
00000000001d1374	blr	x8
00000000001d1378	ldr	x8, [x0]
00000000001d137c	ldrh	w8, [x8, #0x1c]
00000000001d1380	cbz	w8, 0x1d13fc
00000000001d1384	ldr	x21, [x20, #0x1e0]
00000000001d1388	ldr	x8, [x20, #0x1e8]
00000000001d138c	cmp	x21, x8
00000000001d1390	b.eq	0x1d13a4
00000000001d1394	ldr	x0, [x21], #0x8
00000000001d1398	mov	x1, x19
00000000001d139c	bl	__ZN8CDSpline8SetFadedEb
00000000001d13a0	b	0x1d1388
00000000001d13a4	ldr	x21, [x20, #0x1f8]
00000000001d13a8	ldr	x8, [x20, #0x200]
00000000001d13ac	cmp	x21, x8
00000000001d13b0	b.eq	0x1d13c4
00000000001d13b4	ldr	x0, [x21], #0x8
00000000001d13b8	mov	x1, x19
00000000001d13bc	bl	__ZN8CDSpline8SetFadedEb
00000000001d13c0	b	0x1d13a8
00000000001d13c4	ldr	x21, [x20, #0x210]
00000000001d13c8	ldr	x8, [x20, #0x218]
00000000001d13cc	cmp	x21, x8
00000000001d13d0	b.eq	0x1d13e4
00000000001d13d4	ldr	x0, [x21], #0x8
00000000001d13d8	mov	x1, x19
00000000001d13dc	bl	__ZN8CDSpline8SetFadedEb
00000000001d13e0	b	0x1d13c8
00000000001d13e4	mov	x0, x20
00000000001d13e8	mov	x1, x19
00000000001d13ec	ldp	x29, x30, [sp, #0x20]
00000000001d13f0	ldp	x20, x19, [sp, #0x10]
00000000001d13f4	ldp	x22, x21, [sp], #0x30
00000000001d13f8	b	__ZN9CDGraphic8SetFadedEb
00000000001d13fc	ldr	x8, [x20]
00000000001d1400	ldr	x8, [x8, #0xd8]
00000000001d1404	mov	x0, x20
00000000001d1408	blr	x8
00000000001d140c	ldr	x21, [x0]
00000000001d1410	ldr	x8, [x20]
00000000001d1414	ldr	x8, [x8, #0xd8]
00000000001d1418	mov	x0, x20
00000000001d141c	blr	x8
00000000001d1420	add	x8, x0, #0x8
00000000001d1424	cmp	x21, x8
00000000001d1428	b.eq	0x1d148c
00000000001d142c	ldr	w1, [x21, #0x1c]
00000000001d1430	mov	x0, x20
00000000001d1434	bl	__ZNK21CDGraphicHelixProtein14GetStyleSplineEi
00000000001d1438	mov	x1, x19
00000000001d143c	bl	__ZN8CDSpline8SetFadedEb
00000000001d1440	ldr	x8, [x21, #0x8]
00000000001d1444	cbz	x8, 0x1d1458
00000000001d1448	mov	x22, x8
00000000001d144c	ldr	x8, [x8]
00000000001d1450	cbnz	x8, 0x1d1448
00000000001d1454	b	0x1d146c
00000000001d1458	ldr	x22, [x21, #0x10]
00000000001d145c	ldr	x8, [x22]
00000000001d1460	cmp	x8, x21
00000000001d1464	mov	x21, x22
00000000001d1468	b.ne	0x1d1458
00000000001d146c	ldr	x8, [x20]
00000000001d1470	ldr	x8, [x8, #0xd8]
00000000001d1474	mov	x0, x20
00000000001d1478	blr	x8
00000000001d147c	add	x8, x0, #0x8
00000000001d1480	mov	x21, x22
00000000001d1484	cmp	x22, x8
00000000001d1488	b.ne	0x1d142c
00000000001d148c	ldp	x29, x30, [sp, #0x20]
00000000001d1490	ldp	x20, x19, [sp, #0x10]
00000000001d1494	ldp	x22, x21, [sp], #0x30
00000000001d1498	ret
```

### `CDGraphicHelixProtein::SetFilled(bool)`

- **符号原名**：`__ZN21CDGraphicHelixProtein9SetFilledEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：88 行

```asm
00000000001d149c	stp	x22, x21, [sp, #-0x30]!
00000000001d14a0	stp	x20, x19, [sp, #0x10]
00000000001d14a4	stp	x29, x30, [sp, #0x20]
00000000001d14a8	add	x29, sp, #0x20
00000000001d14ac	mov	x19, x1
00000000001d14b0	mov	x20, x0
00000000001d14b4	ldr	x8, [x0]
00000000001d14b8	ldr	x8, [x8, #0xd8]
00000000001d14bc	blr	x8
00000000001d14c0	ldr	x8, [x0, #0x10]
00000000001d14c4	cbz	x8, 0x1d14e4
00000000001d14c8	ldr	x8, [x20]
00000000001d14cc	ldr	x8, [x8, #0xd8]
00000000001d14d0	mov	x0, x20
00000000001d14d4	blr	x8
00000000001d14d8	ldr	x8, [x0]
00000000001d14dc	ldrh	w8, [x8, #0x1c]
00000000001d14e0	cbz	w8, 0x1d155c
00000000001d14e4	ldr	x21, [x20, #0x1e0]
00000000001d14e8	ldr	x8, [x20, #0x1e8]
00000000001d14ec	cmp	x21, x8
00000000001d14f0	b.eq	0x1d1504
00000000001d14f4	ldr	x0, [x21], #0x8
00000000001d14f8	mov	x1, x19
00000000001d14fc	bl	__ZN8CDSpline9SetFilledEb
00000000001d1500	b	0x1d14e8
00000000001d1504	ldr	x21, [x20, #0x1f8]
00000000001d1508	ldr	x8, [x20, #0x200]
00000000001d150c	cmp	x21, x8
00000000001d1510	b.eq	0x1d1524
00000000001d1514	ldr	x0, [x21], #0x8
00000000001d1518	mov	x1, x19
00000000001d151c	bl	__ZN8CDSpline9SetFilledEb
00000000001d1520	b	0x1d1508
00000000001d1524	ldr	x21, [x20, #0x210]
00000000001d1528	ldr	x8, [x20, #0x218]
00000000001d152c	cmp	x21, x8
00000000001d1530	b.eq	0x1d1544
00000000001d1534	ldr	x0, [x21], #0x8
00000000001d1538	mov	x1, x19
00000000001d153c	bl	__ZN8CDSpline9SetFilledEb
00000000001d1540	b	0x1d1528
00000000001d1544	mov	x0, x20
00000000001d1548	mov	x1, x19
00000000001d154c	ldp	x29, x30, [sp, #0x20]
00000000001d1550	ldp	x20, x19, [sp, #0x10]
00000000001d1554	ldp	x22, x21, [sp], #0x30
00000000001d1558	b	__ZN9CDGraphic9SetFilledEb
00000000001d155c	ldr	x8, [x20]
00000000001d1560	ldr	x8, [x8, #0xd8]
00000000001d1564	mov	x0, x20
00000000001d1568	blr	x8
00000000001d156c	ldr	x21, [x0]
00000000001d1570	ldr	x8, [x20]
00000000001d1574	ldr	x8, [x8, #0xd8]
00000000001d1578	mov	x0, x20
00000000001d157c	blr	x8
00000000001d1580	add	x8, x0, #0x8
00000000001d1584	cmp	x21, x8
00000000001d1588	b.eq	0x1d15ec
00000000001d158c	ldr	w1, [x21, #0x1c]
00000000001d1590	mov	x0, x20
00000000001d1594	bl	__ZNK21CDGraphicHelixProtein14GetStyleSplineEi
00000000001d1598	mov	x1, x19
00000000001d159c	bl	__ZN8CDSpline9SetFilledEb
00000000001d15a0	ldr	x8, [x21, #0x8]
00000000001d15a4	cbz	x8, 0x1d15b8
00000000001d15a8	mov	x22, x8
00000000001d15ac	ldr	x8, [x8]
00000000001d15b0	cbnz	x8, 0x1d15a8
00000000001d15b4	b	0x1d15cc
00000000001d15b8	ldr	x22, [x21, #0x10]
00000000001d15bc	ldr	x8, [x22]
00000000001d15c0	cmp	x8, x21
00000000001d15c4	mov	x21, x22
00000000001d15c8	b.ne	0x1d15b8
00000000001d15cc	ldr	x8, [x20]
00000000001d15d0	ldr	x8, [x8, #0xd8]
00000000001d15d4	mov	x0, x20
00000000001d15d8	blr	x8
00000000001d15dc	add	x8, x0, #0x8
00000000001d15e0	mov	x21, x22
00000000001d15e4	cmp	x22, x8
00000000001d15e8	b.ne	0x1d158c
00000000001d15ec	ldp	x29, x30, [sp, #0x20]
00000000001d15f0	ldp	x20, x19, [sp, #0x10]
00000000001d15f4	ldp	x22, x21, [sp], #0x30
00000000001d15f8	ret
```

### `CDGraphicHelixProtein::SetShaded(bool)`

- **符号原名**：`__ZN21CDGraphicHelixProtein9SetShadedEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：88 行

```asm
00000000001d15fc	stp	x22, x21, [sp, #-0x30]!
00000000001d1600	stp	x20, x19, [sp, #0x10]
00000000001d1604	stp	x29, x30, [sp, #0x20]
00000000001d1608	add	x29, sp, #0x20
00000000001d160c	mov	x19, x1
00000000001d1610	mov	x20, x0
00000000001d1614	ldr	x8, [x0]
00000000001d1618	ldr	x8, [x8, #0xd8]
00000000001d161c	blr	x8
00000000001d1620	ldr	x8, [x0, #0x10]
00000000001d1624	cbz	x8, 0x1d1644
00000000001d1628	ldr	x8, [x20]
00000000001d162c	ldr	x8, [x8, #0xd8]
00000000001d1630	mov	x0, x20
00000000001d1634	blr	x8
00000000001d1638	ldr	x8, [x0]
00000000001d163c	ldrh	w8, [x8, #0x1c]
00000000001d1640	cbz	w8, 0x1d16bc
00000000001d1644	ldr	x21, [x20, #0x1e0]
00000000001d1648	ldr	x8, [x20, #0x1e8]
00000000001d164c	cmp	x21, x8
00000000001d1650	b.eq	0x1d1664
00000000001d1654	ldr	x0, [x21], #0x8
00000000001d1658	mov	x1, x19
00000000001d165c	bl	__ZN8CDSpline9SetShadedEb
00000000001d1660	b	0x1d1648
00000000001d1664	ldr	x21, [x20, #0x1f8]
00000000001d1668	ldr	x8, [x20, #0x200]
00000000001d166c	cmp	x21, x8
00000000001d1670	b.eq	0x1d1684
00000000001d1674	ldr	x0, [x21], #0x8
00000000001d1678	mov	x1, x19
00000000001d167c	bl	__ZN8CDSpline9SetShadedEb
00000000001d1680	b	0x1d1668
00000000001d1684	ldr	x21, [x20, #0x210]
00000000001d1688	ldr	x8, [x20, #0x218]
00000000001d168c	cmp	x21, x8
00000000001d1690	b.eq	0x1d16a4
00000000001d1694	ldr	x0, [x21], #0x8
00000000001d1698	mov	x1, x19
00000000001d169c	bl	__ZN8CDSpline9SetShadedEb
00000000001d16a0	b	0x1d1688
00000000001d16a4	mov	x0, x20
00000000001d16a8	mov	x1, x19
00000000001d16ac	ldp	x29, x30, [sp, #0x20]
00000000001d16b0	ldp	x20, x19, [sp, #0x10]
00000000001d16b4	ldp	x22, x21, [sp], #0x30
00000000001d16b8	b	__ZN9CDGraphic9SetShadedEb
00000000001d16bc	ldr	x8, [x20]
00000000001d16c0	ldr	x8, [x8, #0xd8]
00000000001d16c4	mov	x0, x20
00000000001d16c8	blr	x8
00000000001d16cc	ldr	x21, [x0]
00000000001d16d0	ldr	x8, [x20]
00000000001d16d4	ldr	x8, [x8, #0xd8]
00000000001d16d8	mov	x0, x20
00000000001d16dc	blr	x8
00000000001d16e0	add	x8, x0, #0x8
00000000001d16e4	cmp	x21, x8
00000000001d16e8	b.eq	0x1d174c
00000000001d16ec	ldr	w1, [x21, #0x1c]
00000000001d16f0	mov	x0, x20
00000000001d16f4	bl	__ZNK21CDGraphicHelixProtein14GetStyleSplineEi
00000000001d16f8	mov	x1, x19
00000000001d16fc	bl	__ZN8CDSpline9SetShadedEb
00000000001d1700	ldr	x8, [x21, #0x8]
00000000001d1704	cbz	x8, 0x1d1718
00000000001d1708	mov	x22, x8
00000000001d170c	ldr	x8, [x8]
00000000001d1710	cbnz	x8, 0x1d1708
00000000001d1714	b	0x1d172c
00000000001d1718	ldr	x22, [x21, #0x10]
00000000001d171c	ldr	x8, [x22]
00000000001d1720	cmp	x8, x21
00000000001d1724	mov	x21, x22
00000000001d1728	b.ne	0x1d1718
00000000001d172c	ldr	x8, [x20]
00000000001d1730	ldr	x8, [x8, #0xd8]
00000000001d1734	mov	x0, x20
00000000001d1738	blr	x8
00000000001d173c	add	x8, x0, #0x8
00000000001d1740	mov	x21, x22
00000000001d1744	cmp	x22, x8
00000000001d1748	b.ne	0x1d16ec
00000000001d174c	ldp	x29, x30, [sp, #0x20]
00000000001d1750	ldp	x20, x19, [sp, #0x10]
00000000001d1754	ldp	x22, x21, [sp], #0x30
00000000001d1758	ret
```

### `CDGraphicHelixProtein::CreateDefaultStyleSpline() const`

- **符号原名**：`__ZNK21CDGraphicHelixProtein24CreateDefaultStyleSplineEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：83 行

```asm
00000000001d0910	sub	sp, sp, #0x30
00000000001d0914	stp	x20, x19, [sp, #0x10]
00000000001d0918	stp	x29, x30, [sp, #0x20]
00000000001d091c	add	x29, sp, #0x20
00000000001d0920	mov	x20, x0
00000000001d0924	mov	w0, #0x1c0
00000000001d0928	bl	0x5759bc ; symbol stub for: __Znwm
00000000001d092c	mov	x19, x0
00000000001d0930	ldr	x1, [x20, #0x70]
00000000001d0934	bl	__ZN8CDSplineC1EPK4Page
00000000001d0938	add	x1, x20, #0x98
00000000001d093c	mov	x0, x19
00000000001d0940	bl	__ZN8CDObject15SetDrawSettingsERKNSt3__13mapI10CDXDatumID9CDVariantNS0_4lessIS2_EENS0_9allocatorINS0_4pairIKS2_S3_EEEEEE
00000000001d0944	ldr	x8, [x20]
00000000001d0948	ldr	x8, [x8, #0x528]
00000000001d094c	mov	x0, x20
00000000001d0950	blr	x8
00000000001d0954	fcvtzs	w1, d0
00000000001d0958	mov	x0, x19
00000000001d095c	bl	__ZN8CDSpline14SetFadePercentEi
00000000001d0960	ldr	x8, [x20]
00000000001d0964	ldr	x8, [x8, #0x510]
00000000001d0968	mov	x0, x20
00000000001d096c	blr	x8
00000000001d0970	mov	x1, x0
00000000001d0974	mov	x0, x19
00000000001d0978	bl	__ZN8CDSpline9SetShadedEb
00000000001d097c	ldr	x8, [x20]
00000000001d0980	ldr	x8, [x8, #0x500]
00000000001d0984	mov	x0, x20
00000000001d0988	blr	x8
00000000001d098c	mov	x1, x0
00000000001d0990	mov	x0, x19
00000000001d0994	bl	__ZN8CDSpline9SetDashedEb
00000000001d0998	ldr	x8, [x20]
00000000001d099c	ldr	x8, [x8, #0x508]
00000000001d09a0	mov	x0, x20
00000000001d09a4	blr	x8
00000000001d09a8	mov	x1, x0
00000000001d09ac	mov	x0, x19
00000000001d09b0	bl	__ZN8CDSpline9SetFilledEb
00000000001d09b4	ldr	x8, [x20]
00000000001d09b8	ldr	x8, [x8, #0x4f8]
00000000001d09bc	mov	x0, x20
00000000001d09c0	blr	x8
00000000001d09c4	mov	x1, x0
00000000001d09c8	mov	x0, x19
00000000001d09cc	bl	__ZN8CDSpline7SetBoldEb
00000000001d09d0	ldr	x8, [x20]
00000000001d09d4	ldr	x8, [x8, #0x4e8]
00000000001d09d8	mov	x0, x20
00000000001d09dc	blr	x8
00000000001d09e0	mov	x1, x0
00000000001d09e4	mov	x0, x19
00000000001d09e8	bl	__ZN8CDSpline9SetClosedEb
00000000001d09ec	ldr	x8, [x20]
00000000001d09f0	ldr	x8, [x8, #0x518]
00000000001d09f4	mov	x0, x20
00000000001d09f8	blr	x8
00000000001d09fc	mov	x1, x0
00000000001d0a00	mov	x0, x19
00000000001d0a04	bl	__ZN8CDSpline8SetFadedEb
00000000001d0a08	ldr	x8, [x20]
00000000001d0a0c	ldr	x8, [x8, #0x538]
00000000001d0a10	mov	x0, x20
00000000001d0a14	blr	x8
00000000001d0a18	str	w0, [sp, #0xc]
00000000001d0a1c	add	x1, sp, #0xc
00000000001d0a20	mov	x0, x19
00000000001d0a24	bl	__ZN8CDSpline11SetFillTypeERK11CDXFillType
00000000001d0a28	mov	x0, x19
00000000001d0a2c	mov	x1, x20
00000000001d0a30	bl	__ZN8CDObject9SetParentEPS_
00000000001d0a34	mov	x0, x19
00000000001d0a38	ldp	x29, x30, [sp, #0x20]
00000000001d0a3c	ldp	x20, x19, [sp, #0x10]
00000000001d0a40	add	sp, sp, #0x30
00000000001d0a44	ret
00000000001d0a48	mov	x20, x0
00000000001d0a4c	mov	x0, x19
00000000001d0a50	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001d0a54	mov	x0, x20
00000000001d0a58	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGraphicHelixProtein::UpdateCursor(short&, ToolID, short, cs::PointTemplate3D<double> const&, bool, bool) const`

- **符号原名**：`__ZNK21CDGraphicHelixProtein12UpdateCursorERs6ToolIDsRKN2cs15PointTemplate3DIdEEbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：76 行

```asm
00000000001d0a9c	sub	sp, sp, #0x60
00000000001d0aa0	stp	x22, x21, [sp, #0x30]
00000000001d0aa4	stp	x20, x19, [sp, #0x40]
00000000001d0aa8	stp	x29, x30, [sp, #0x50]
00000000001d0aac	add	x29, sp, #0x50
00000000001d0ab0	mov	x19, x1
00000000001d0ab4	mov	x20, x0
00000000001d0ab8	ldr	x8, [x0]
00000000001d0abc	ldr	x8, [x8, #0x2c0]
00000000001d0ac0	mov	x1, x4
00000000001d0ac4	blr	x8
00000000001d0ac8	and	x21, x0, #0xffff
00000000001d0acc	cbz	w21, 0x1d0ba8
00000000001d0ad0	ldr	x8, [x20]
00000000001d0ad4	ldr	x9, [x8, #0x1f8]
00000000001d0ad8	add	x8, sp, #0x18
00000000001d0adc	mov	x0, x20
00000000001d0ae0	blr	x9
00000000001d0ae4	ldr	x8, [x20]
00000000001d0ae8	ldr	x8, [x8, #0x5a8]
00000000001d0aec	mov	x0, x20
00000000001d0af0	blr	x8
00000000001d0af4	ldr	x8, [x20]
00000000001d0af8	cmp	w0, #0x0
00000000001d0afc	mov	w9, #0x460
00000000001d0b00	mov	w10, #0x458
00000000001d0b04	csel	x9, x10, x9, ne
00000000001d0b08	ldr	x9, [x8, x9]
00000000001d0b0c	mov	x8, sp
00000000001d0b10	mov	x0, x20
00000000001d0b14	blr	x9
00000000001d0b18	ldr	x8, [x20, #0x1a8]
00000000001d0b1c	mov	w9, #0x30
00000000001d0b20	smaddl	x8, w21, w9, x8
00000000001d0b24	ldur	w20, [x8, #-0x68]
00000000001d0b28	ldp	d1, d0, [sp]
00000000001d0b2c	ldp	d3, d2, [sp, #0x18]
00000000001d0b30	fsub	d0, d0, d2
00000000001d0b34	fsub	d1, d1, d3
00000000001d0b38	bl	0x575b54 ; symbol stub for: _atan2
00000000001d0b3c	fneg	d1, d0
00000000001d0b40	adrp	x8, 952 ; 0x588000
00000000001d0b44	ldr	d2, [x8, #0x538]
00000000001d0b48	fsub	d3, d2, d0
00000000001d0b4c	fcmp	d0, #0.0
00000000001d0b50	fcsel	d0, d3, d1, gt
00000000001d0b54	adrp	x8, 952 ; 0x588000
00000000001d0b58	ldr	d1, [x8, #0x548]
00000000001d0b5c	fadd	d0, d0, d1
00000000001d0b60	fadd	d1, d0, d2
00000000001d0b64	fcmp	d0, #0.0
00000000001d0b68	fcsel	d0, d1, d0, mi
00000000001d0b6c	adrp	x8, 952 ; 0x588000
00000000001d0b70	ldr	d1, [x8, #0x558]
00000000001d0b74	fdiv	d0, d0, d1
00000000001d0b78	fcvtzs	w8, d0
00000000001d0b7c	add	w8, w20, w8
00000000001d0b80	negs	w9, w8
00000000001d0b84	and	w8, w8, #0x7
00000000001d0b88	and	w9, w9, #0x7
00000000001d0b8c	csneg	w8, w8, w9, mi
00000000001d0b90	cmp	w8, #0x7
00000000001d0b94	b.hi	0x1d0bb0
00000000001d0b98	adrp	x9, 960 ; 0x590000
00000000001d0b9c	add	x9, x9, #0xa0
00000000001d0ba0	ldrh	w8, [x9, w8, sxtw #1]
00000000001d0ba4	b	0x1d0bb4
00000000001d0ba8	mov	w8, #0x2
00000000001d0bac	b	0x1d0bb4
00000000001d0bb0	mov	w8, #0x13d
00000000001d0bb4	strh	w8, [x19]
00000000001d0bb8	ldp	x29, x30, [sp, #0x50]
00000000001d0bbc	ldp	x20, x19, [sp, #0x40]
00000000001d0bc0	ldp	x22, x21, [sp, #0x30]
00000000001d0bc4	add	sp, sp, #0x60
00000000001d0bc8	ret
```

### `CDGraphicHelixProtein::GetSelectedColorSet() const`

- **符号原名**：`__ZNK21CDGraphicHelixProtein19GetSelectedColorSetEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：73 行

```asm
00000000001d0c7c	sub	sp, sp, #0x50
00000000001d0c80	stp	x22, x21, [sp, #0x20]
00000000001d0c84	stp	x20, x19, [sp, #0x30]
00000000001d0c88	stp	x29, x30, [sp, #0x40]
00000000001d0c8c	add	x29, sp, #0x40
00000000001d0c90	mov	x20, x0
00000000001d0c94	mov	x19, x8
00000000001d0c98	str	xzr, [x8, #0x10]
00000000001d0c9c	str	xzr, [x8, #0x8]!
00000000001d0ca0	str	x8, [x19]
00000000001d0ca4	ldp	x21, x8, [x0, #0x170]
00000000001d0ca8	cmp	x21, x8
00000000001d0cac	b.eq	0x1d0d2c
00000000001d0cb0	ldr	x8, [x21]
00000000001d0cb4	ldr	w1, [x8, #0x2c]
00000000001d0cb8	ldr	x8, [x20]
00000000001d0cbc	ldr	x8, [x8, #0x80]
00000000001d0cc0	mov	x0, x20
00000000001d0cc4	blr	x8
00000000001d0cc8	tbnz	w0, #0x0, 0x1d0ce4
00000000001d0ccc	ldr	x8, [x20]
00000000001d0cd0	ldr	x8, [x8, #0xd0]
00000000001d0cd4	mov	x0, x20
00000000001d0cd8	blr	x8
00000000001d0cdc	ldr	x8, [x0, #0x10]
00000000001d0ce0	cbnz	x8, 0x1d0d18
00000000001d0ce4	ldr	x8, [x21]
00000000001d0ce8	ldr	w1, [x8, #0x2c]
00000000001d0cec	mov	x0, x20
00000000001d0cf0	bl	__ZNK21CDGraphicHelixProtein14GetStyleSplineEi
00000000001d0cf4	cbz	x0, 0x1d0d18
00000000001d0cf8	ldr	x8, [x0]
00000000001d0cfc	ldr	x9, [x8, #0x308]
00000000001d0d00	add	x8, sp, #0x8
00000000001d0d04	blr	x9
00000000001d0d08	add	x1, sp, #0x8
00000000001d0d0c	add	x2, sp, #0x8
00000000001d0d10	mov	x0, x19
00000000001d0d14	bl	__ZNSt3__16__treeI7CDColorNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000001d0d18	add	x21, x21, #0x8
00000000001d0d1c	ldr	x8, [x20, #0x178]
00000000001d0d20	cmp	x21, x8
00000000001d0d24	b.ne	0x1d0cb0
00000000001d0d28	b	0x1d0d58
00000000001d0d2c	add	x21, sp, #0x8
00000000001d0d30	add	x8, sp, #0x8
00000000001d0d34	mov	x0, x20
00000000001d0d38	bl	__ZNK8CDObject19GetSelectedColorSetEv
00000000001d0d3c	ldr	x1, [sp, #0x8]
00000000001d0d40	add	x2, x21, #0x8
00000000001d0d44	mov	x0, x19
00000000001d0d48	bl	__ZNSt3__13setI7CDColorNS_4lessIS1_EENS_9allocatorIS1_EEE6insertB8ue170006INS_21__tree_const_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEEEvT_SE_
00000000001d0d4c	ldr	x1, [sp, #0x10]
00000000001d0d50	add	x0, sp, #0x8
00000000001d0d54	bl	__ZNSt3__16__treeI7CDColorNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
00000000001d0d58	ldp	x29, x30, [sp, #0x40]
00000000001d0d5c	ldp	x20, x19, [sp, #0x30]
00000000001d0d60	ldp	x22, x21, [sp, #0x20]
00000000001d0d64	add	sp, sp, #0x50
00000000001d0d68	ret
00000000001d0d6c	mov	x20, x0
00000000001d0d70	ldr	x1, [sp, #0x10]
00000000001d0d74	add	x0, sp, #0x8
00000000001d0d78	bl	__ZNSt3__16__treeI7CDColorNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
00000000001d0d7c	b	0x1d0d8c
00000000001d0d80	b	0x1d0d88
00000000001d0d84	b	0x1d0d88
00000000001d0d88	mov	x20, x0
00000000001d0d8c	ldr	x1, [x19, #0x8]
00000000001d0d90	mov	x0, x19
00000000001d0d94	bl	__ZNSt3__16__treeI7CDColorNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
00000000001d0d98	mov	x0, x20
00000000001d0d9c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGraphicHelixProtein::~CDGraphicHelixProtein()`

- **符号原名**：`__ZN21CDGraphicHelixProteinD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：65 行

```asm
00000000001cfccc	stp	x20, x19, [sp, #-0x20]!
00000000001cfcd0	stp	x29, x30, [sp, #0x10]
00000000001cfcd4	add	x29, sp, #0x10
00000000001cfcd8	mov	x19, x0
00000000001cfcdc	adrp	x8, 1214 ; 0x68d000
00000000001cfce0	add	x8, x8, #0x500
00000000001cfce4	str	x8, [x0]
00000000001cfce8	ldp	x20, x8, [x0, #0x1e0]
00000000001cfcec	cmp	x20, x8
00000000001cfcf0	b.eq	0x1cfd1c
00000000001cfcf4	ldr	x0, [x20]
00000000001cfcf8	cbz	x0, 0x1cfd0c
00000000001cfcfc	ldr	x8, [x0]
00000000001cfd00	ldr	x8, [x8, #0x8]
00000000001cfd04	blr	x8
00000000001cfd08	ldr	x8, [x19, #0x1e8]
00000000001cfd0c	add	x20, x20, #0x8
00000000001cfd10	cmp	x20, x8
00000000001cfd14	b.ne	0x1cfcf4
00000000001cfd18	ldr	x20, [x19, #0x1e0]
00000000001cfd1c	str	x20, [x19, #0x1e8]
00000000001cfd20	ldp	x20, x8, [x19, #0x1f8]
00000000001cfd24	cmp	x20, x8
00000000001cfd28	b.eq	0x1cfd54
00000000001cfd2c	ldr	x0, [x20]
00000000001cfd30	cbz	x0, 0x1cfd44
00000000001cfd34	ldr	x8, [x0]
00000000001cfd38	ldr	x8, [x8, #0x8]
00000000001cfd3c	blr	x8
00000000001cfd40	ldr	x8, [x19, #0x200]
00000000001cfd44	add	x20, x20, #0x8
00000000001cfd48	cmp	x20, x8
00000000001cfd4c	b.ne	0x1cfd2c
00000000001cfd50	ldr	x20, [x19, #0x1f8]
00000000001cfd54	str	x20, [x19, #0x200]
00000000001cfd58	ldr	x20, [x19, #0x210]
00000000001cfd5c	ldr	x8, [x19, #0x218]
00000000001cfd60	cmp	x20, x8
00000000001cfd64	b.eq	0x1cfd90
00000000001cfd68	ldr	x0, [x20]
00000000001cfd6c	cbz	x0, 0x1cfd80
00000000001cfd70	ldr	x8, [x0]
00000000001cfd74	ldr	x8, [x8, #0x8]
00000000001cfd78	blr	x8
00000000001cfd7c	ldr	x8, [x19, #0x218]
00000000001cfd80	add	x20, x20, #0x8
00000000001cfd84	cmp	x20, x8
00000000001cfd88	b.ne	0x1cfd68
00000000001cfd8c	ldr	x20, [x19, #0x210]
00000000001cfd90	str	x20, [x19, #0x218]
00000000001cfd94	cbz	x20, 0x1cfda0
00000000001cfd98	mov	x0, x20
00000000001cfd9c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001cfda0	ldr	x0, [x19, #0x1f8]
00000000001cfda4	cbz	x0, 0x1cfdb0
00000000001cfda8	str	x0, [x19, #0x200]
00000000001cfdac	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001cfdb0	ldr	x0, [x19, #0x1e0]
00000000001cfdb4	cbz	x0, 0x1cfdc0
00000000001cfdb8	str	x0, [x19, #0x1e8]
00000000001cfdbc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001cfdc0	mov	x0, x19
00000000001cfdc4	ldp	x29, x30, [sp, #0x10]
00000000001cfdc8	ldp	x20, x19, [sp], #0x20
00000000001cfdcc	b	__ZN14CDBioShapeBaseD2Ev
```

### `CDGraphicHelixProtein::GetSelectionLogicalBounds() const`

- **符号原名**：`__ZNK21CDGraphicHelixProtein25GetSelectionLogicalBoundsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：64 行

```asm
00000000001d0754	sub	sp, sp, #0x80
00000000001d0758	stp	x24, x23, [sp, #0x40]
00000000001d075c	stp	x22, x21, [sp, #0x50]
00000000001d0760	stp	x20, x19, [sp, #0x60]
00000000001d0764	stp	x29, x30, [sp, #0x70]
00000000001d0768	add	x29, sp, #0x70
00000000001d076c	mov	x19, x0
00000000001d0770	mov	x20, x8
00000000001d0774	ldr	x8, [x0]
00000000001d0778	ldr	x9, [x8, #0x1d0]
00000000001d077c	mov	x8, x20
00000000001d0780	blr	x9
00000000001d0784	ldr	x22, [x19, #0x8]
00000000001d0788	add	x21, x19, #0x10
00000000001d078c	cmp	x22, x21
00000000001d0790	b.eq	0x1d083c
00000000001d0794	mov	w23, #0x0
00000000001d0798	ldr	x8, [x19, #0x178]
00000000001d079c	ldr	x24, [x19, #0x170]
00000000001d07a0	cmp	x24, x8
00000000001d07a4	b.eq	0x1d0804
00000000001d07a8	ldr	x0, [x24]
00000000001d07ac	ldr	w9, [x0, #0x2c]
00000000001d07b0	ldr	w10, [x22, #0x1c]
00000000001d07b4	cmp	w9, w10
00000000001d07b8	b.ne	0x1d07fc
00000000001d07bc	ldr	x8, [x0]
00000000001d07c0	ldr	x9, [x8, #0x1d0]
00000000001d07c4	add	x8, sp, #0x20
00000000001d07c8	blr	x9
00000000001d07cc	tbz	w23, #0x0, 0x1d07e4
00000000001d07d0	mov	x8, sp
00000000001d07d4	add	x1, sp, #0x20
00000000001d07d8	mov	x0, x20
00000000001d07dc	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
00000000001d07e0	b	0x1d07ec
00000000001d07e4	ldp	q0, q1, [sp, #0x20]
00000000001d07e8	stp	q0, q1, [sp]
00000000001d07ec	ldp	q0, q1, [sp]
00000000001d07f0	stp	q0, q1, [x20]
00000000001d07f4	ldr	x8, [x19, #0x178]
00000000001d07f8	mov	w23, #0x1
00000000001d07fc	add	x24, x24, #0x8
00000000001d0800	b	0x1d07a0
00000000001d0804	ldr	x10, [x22, #0x8]
00000000001d0808	cbz	x10, 0x1d081c
00000000001d080c	mov	x9, x10
00000000001d0810	ldr	x10, [x10]
00000000001d0814	cbnz	x10, 0x1d080c
00000000001d0818	b	0x1d0830
00000000001d081c	ldr	x9, [x22, #0x10]
00000000001d0820	ldr	x10, [x9]
00000000001d0824	cmp	x10, x22
00000000001d0828	mov	x22, x9
00000000001d082c	b.ne	0x1d081c
00000000001d0830	mov	x22, x9
00000000001d0834	cmp	x9, x21
00000000001d0838	b.ne	0x1d079c
00000000001d083c	ldp	x29, x30, [sp, #0x70]
00000000001d0840	ldp	x20, x19, [sp, #0x60]
00000000001d0844	ldp	x22, x21, [sp, #0x50]
00000000001d0848	ldp	x24, x23, [sp, #0x40]
00000000001d084c	add	sp, sp, #0x80
00000000001d0850	ret
```

### `CDGraphicHelixProtein::AddCylinderStyle(CDSpline*)`

- **符号原名**：`__ZN21CDGraphicHelixProtein16AddCylinderStyleEP8CDSpline`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：58 行

```asm
0000000000409868	stp	x22, x21, [sp, #-0x30]!
000000000040986c	stp	x20, x19, [sp, #0x10]
0000000000409870	stp	x29, x30, [sp, #0x20]
0000000000409874	add	x29, sp, #0x20
0000000000409878	mov	x21, x1
000000000040987c	mov	x19, x0
0000000000409880	ldr	x8, [x0, #0x218]
0000000000409884	ldr	x9, [x0, #0x220]
0000000000409888	cmp	x8, x9
000000000040988c	b.eq	0x4098a8
0000000000409890	str	x21, [x8], #0x8
0000000000409894	str	x8, [x19, #0x218]
0000000000409898	ldp	x29, x30, [sp, #0x20]
000000000040989c	ldp	x20, x19, [sp, #0x10]
00000000004098a0	ldp	x22, x21, [sp], #0x30
00000000004098a4	ret
00000000004098a8	add	x20, x19, #0x210
00000000004098ac	ldr	x9, [x20]
00000000004098b0	sub	x8, x8, x9
00000000004098b4	asr	x22, x8, #3
00000000004098b8	add	x9, x22, #0x1
00000000004098bc	lsr	x10, x9, #61
00000000004098c0	cbnz	x10, 0x409948
00000000004098c4	asr	x10, x8, #2
00000000004098c8	cmp	x10, x9
00000000004098cc	csel	x9, x10, x9, hi
00000000004098d0	mov	x10, #0x7ffffffffffffff8
00000000004098d4	mov	x11, #0x1fffffffffffffff
00000000004098d8	cmp	x8, x10
00000000004098dc	csel	x1, x9, x11, lo
00000000004098e0	cbz	x1, 0x4098f0
00000000004098e4	add	x0, x19, #0x220
00000000004098e8	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP8CDSplineEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000004098ec	b	0x4098f4
00000000004098f0	mov	x0, #0x0
00000000004098f4	add	x9, x0, x22, lsl #3
00000000004098f8	add	x8, x0, x1, lsl #3
00000000004098fc	mov	x10, x9
0000000000409900	str	x21, [x10], #0x8
0000000000409904	ldr	x0, [x19, #0x218]
0000000000409908	ldr	x11, [x19, #0x210]
000000000040990c	cmp	x0, x11
0000000000409910	b.eq	0x409928
0000000000409914	ldr	x12, [x0, #-0x8]!
0000000000409918	str	x12, [x9, #-0x8]!
000000000040991c	cmp	x0, x11
0000000000409920	b.ne	0x409914
0000000000409924	ldr	x0, [x20]
0000000000409928	str	x9, [x19, #0x210]
000000000040992c	str	x10, [x19, #0x218]
0000000000409930	str	x8, [x19, #0x220]
0000000000409934	cbz	x0, 0x409898
0000000000409938	ldp	x29, x30, [sp, #0x20]
000000000040993c	ldp	x20, x19, [sp, #0x10]
0000000000409940	ldp	x22, x21, [sp], #0x30
0000000000409944	b	0x5759a4 ; symbol stub for: __ZdlPv
0000000000409948	mov	x0, x20
000000000040994c	bl	__ZNKSt3__16vectorIP8CDSplineNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
```

### `CDGraphicHelixProtein::GetSubObjectsInPolygon(CwPoly const&) const`

- **符号原名**：`__ZNK21CDGraphicHelixProtein22GetSubObjectsInPolygonERK6CwPoly`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：57 行

```asm
00000000001d0670	sub	sp, sp, #0x50
00000000001d0674	stp	x22, x21, [sp, #0x20]
00000000001d0678	stp	x20, x19, [sp, #0x30]
00000000001d067c	stp	x29, x30, [sp, #0x40]
00000000001d0680	add	x29, sp, #0x40
00000000001d0684	mov	x21, x1
00000000001d0688	mov	x20, x0
00000000001d068c	ldr	x8, [x0]
00000000001d0690	ldr	x8, [x8, #0xd0]
00000000001d0694	blr	x8
00000000001d0698	mov	x19, x0
00000000001d069c	mov	x22, x0
00000000001d06a0	ldr	x1, [x22, #0x8]!
00000000001d06a4	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000001d06a8	str	x22, [x19]
00000000001d06ac	str	xzr, [x19, #0x10]
00000000001d06b0	str	xzr, [x22]
00000000001d06b4	strb	wzr, [x19, #0x18]
00000000001d06b8	ldr	x8, [x20]
00000000001d06bc	ldr	x9, [x8, #0x1d0]
00000000001d06c0	mov	x8, sp
00000000001d06c4	mov	x0, x20
00000000001d06c8	blr	x9
00000000001d06cc	mov	x2, sp
00000000001d06d0	mov	x0, x20
00000000001d06d4	mov	x1, x21
00000000001d06d8	bl	__ZNK8CDObject11IsInPolygonERK6CwPolyRKN2cs12RectTemplateIdEE
00000000001d06dc	cbz	w0, 0x1d0704
00000000001d06e0	ldr	w1, [x20, #0x2c]
00000000001d06e4	mov	x0, x19
00000000001d06e8	bl	__ZN8SubIndex6InsertEi
00000000001d06ec	mov	x0, x19
00000000001d06f0	ldp	x29, x30, [sp, #0x40]
00000000001d06f4	ldp	x20, x19, [sp, #0x30]
00000000001d06f8	ldp	x22, x21, [sp, #0x20]
00000000001d06fc	add	sp, sp, #0x50
00000000001d0700	ret
00000000001d0704	ldr	x22, [x20, #0x170]
00000000001d0708	ldr	x8, [x20, #0x178]
00000000001d070c	cmp	x22, x8
00000000001d0710	b.eq	0x1d06ec
00000000001d0714	ldr	x0, [x22]
00000000001d0718	ldr	x8, [x0]
00000000001d071c	ldr	x9, [x8, #0x1d0]
00000000001d0720	mov	x8, sp
00000000001d0724	blr	x9
00000000001d0728	mov	x2, sp
00000000001d072c	mov	x0, x20
00000000001d0730	mov	x1, x21
00000000001d0734	bl	__ZNK8CDObject11IsInPolygonERK6CwPolyRKN2cs12RectTemplateIdEE
00000000001d0738	cbz	w0, 0x1d074c
00000000001d073c	ldr	x8, [x22]
00000000001d0740	ldr	w1, [x8, #0x2c]
00000000001d0744	mov	x0, x19
00000000001d0748	bl	__ZN8SubIndex6InsertEi
00000000001d074c	add	x22, x22, #0x8
00000000001d0750	b	0x1d0708
```

### `CDGraphicHelixProtein::GetStyleSpline(int) const`

- **符号原名**：`__ZNK21CDGraphicHelixProtein14GetStyleSplineEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：56 行

```asm
00000000001d02bc	ldp	x9, x8, [x0, #0x170]
00000000001d02c0	sub	x8, x8, x9
00000000001d02c4	asr	x8, x8, #3
00000000001d02c8	mov	x9, #-0x5555555555555556
00000000001d02cc	movk	x9, #0xaaab
00000000001d02d0	umulh	x9, x8, x9
00000000001d02d4	and	w10, w9, #0xfffffffe
00000000001d02d8	sub	w8, w8, w10
00000000001d02dc	cmp	w8, #0x0
00000000001d02e0	cinc	w11, w8, lt
00000000001d02e4	asr	w13, w11, #1
00000000001d02e8	add	w9, w13, #0x1
00000000001d02ec	asr	w8, w1, #16
00000000001d02f0	add	w12, w10, w11, asr #1
00000000001d02f4	cmp	w8, w11, asr #1
00000000001d02f8	ccmp	w8, w12, #0x0, gt
00000000001d02fc	b.le	0x1d0320
00000000001d0300	cmp	w1, #0x10, lsl #12
00000000001d0304	b.lt	0x1d0370
00000000001d0308	cmp	w8, w13
00000000001d030c	b.gt	0x1d0370
00000000001d0310	sub	w8, w8, #0x1
00000000001d0314	ldr	x9, [x0, #0x1f8]
00000000001d0318	add	x8, x9, w8, uxtw #3
00000000001d031c	b	0x1d0394
00000000001d0320	ldr	x11, [x0, #0x218]
00000000001d0324	ldr	x10, [x0, #0x210]
00000000001d0328	subs	x12, x11, x10
00000000001d032c	b.eq	0x1d037c
00000000001d0330	mov	x11, #0x0
00000000001d0334	asr	x12, x12, #3
00000000001d0338	cmp	x12, #0x1
00000000001d033c	csinc	x12, x12, xzr, hi
00000000001d0340	mvn	w13, w13
00000000001d0344	add	w13, w13, w8
00000000001d0348	cbz	w13, 0x1d0384
00000000001d034c	add	w14, w9, #0x1
00000000001d0350	cmp	w8, w14
00000000001d0354	b.eq	0x1d0384
00000000001d0358	add	w9, w9, #0x2
00000000001d035c	add	x11, x11, #0x1
00000000001d0360	sub	w13, w13, #0x2
00000000001d0364	cmp	x12, x11
00000000001d0368	b.ne	0x1d0348
00000000001d036c	b	0x1d037c
00000000001d0370	add	w9, w9, w10
00000000001d0374	subs	w8, w8, w9
00000000001d0378	b.ge	0x1d038c
00000000001d037c	mov	x0, #0x0
00000000001d0380	ret
00000000001d0384	add	x8, x10, w11, uxtw #3
00000000001d0388	b	0x1d0394
00000000001d038c	ldr	x9, [x0, #0x1e0]
00000000001d0390	add	x8, x9, w8, sxtw #3
00000000001d0394	ldr	x0, [x8]
00000000001d0398	ret
```

### `CDGraphicHelixProtein::Transform(cs::MatrixTemplate2D<double> const&)`

- **符号原名**：`__ZN21CDGraphicHelixProtein9TransformERKN2cs16MatrixTemplate2DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：56 行

```asm
00000000001d0dac	stp	x22, x21, [sp, #-0x30]!
00000000001d0db0	stp	x20, x19, [sp, #0x10]
00000000001d0db4	stp	x29, x30, [sp, #0x20]
00000000001d0db8	add	x29, sp, #0x20
00000000001d0dbc	mov	x20, x1
00000000001d0dc0	mov	x19, x0
00000000001d0dc4	bl	__ZN14CDPlanarObject9TransformERKN2cs16MatrixTemplate2DIdEE
00000000001d0dc8	mov	w0, #0x38
00000000001d0dcc	bl	0x5759bc ; symbol stub for: __Znwm
00000000001d0dd0	mov	x21, x0
00000000001d0dd4	mov	x1, x19
00000000001d0dd8	bl	__ZN20UndoMoveBioShapeBaseC2EP14CDBioShapeBase
00000000001d0ddc	ldr	x8, [x19]
00000000001d0de0	ldr	x8, [x8, #0x1c8]
00000000001d0de4	mov	x0, x19
00000000001d0de8	mov	x1, x21
00000000001d0dec	mov	w2, #0x1
00000000001d0df0	blr	x8
00000000001d0df4	ldp	x8, x9, [x19, #0x1c0]
00000000001d0df8	cmp	x8, x9
00000000001d0dfc	b.eq	0x1d0e5c
00000000001d0e00	ldp	d1, d0, [x20, #0x10]
00000000001d0e04	fmul	d0, d0, d0
00000000001d0e08	ldp	d3, d2, [x20]
00000000001d0e0c	fmadd	d0, d2, d2, d0
00000000001d0e10	fsqrt	d0, d0
00000000001d0e14	fmul	d1, d1, d1
00000000001d0e18	fmadd	d1, d3, d3, d1
00000000001d0e1c	fsqrt	d1, d1
00000000001d0e20	mov	w10, #0x1
00000000001d0e24	cmp	w10, #0x0
00000000001d0e28	fcsel	d3, d0, d1, eq
00000000001d0e2c	ldp	d4, d2, [x8, #0x8]
00000000001d0e30	fmul	d3, d3, d4
00000000001d0e34	fcmp	d2, d3
00000000001d0e38	b.gt	0x1d0e48
00000000001d0e3c	ldr	d2, [x8, #0x18]
00000000001d0e40	fcmp	d2, d3
00000000001d0e44	fcsel	d2, d2, d3, mi
00000000001d0e48	str	d2, [x8, #0x8]
00000000001d0e4c	add	x8, x8, #0x20
00000000001d0e50	sub	w10, w10, #0x1
00000000001d0e54	cmp	x8, x9
00000000001d0e58	b.ne	0x1d0e24
00000000001d0e5c	ldr	x8, [x19]
00000000001d0e60	ldr	x1, [x8, #0xb0]
00000000001d0e64	mov	x0, x19
00000000001d0e68	ldp	x29, x30, [sp, #0x20]
00000000001d0e6c	ldp	x20, x19, [sp, #0x10]
00000000001d0e70	ldp	x22, x21, [sp], #0x30
00000000001d0e74	br	x1
00000000001d0e78	mov	x19, x0
00000000001d0e7c	mov	x0, x21
00000000001d0e80	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001d0e84	mov	x0, x19
00000000001d0e88	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGraphicHelixProtein::AddBelowTubeStyle(CDSpline*)`

- **符号原名**：`__ZN21CDGraphicHelixProtein17AddBelowTubeStyleEP8CDSpline`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：56 行

```asm
00000000004096ac	stp	x22, x21, [sp, #-0x30]!
00000000004096b0	stp	x20, x19, [sp, #0x10]
00000000004096b4	stp	x29, x30, [sp, #0x20]
00000000004096b8	add	x29, sp, #0x20
00000000004096bc	mov	x21, x1
00000000004096c0	mov	x19, x0
00000000004096c4	ldr	x8, [x0, #0x200]
00000000004096c8	ldr	x9, [x0, #0x208]
00000000004096cc	cmp	x8, x9
00000000004096d0	b.eq	0x4096ec
00000000004096d4	str	x21, [x8], #0x8
00000000004096d8	str	x8, [x19, #0x200]
00000000004096dc	ldp	x29, x30, [sp, #0x20]
00000000004096e0	ldp	x20, x19, [sp, #0x10]
00000000004096e4	ldp	x22, x21, [sp], #0x30
00000000004096e8	ret
00000000004096ec	add	x20, x19, #0x1f8
00000000004096f0	ldr	x9, [x20]
00000000004096f4	sub	x8, x8, x9
00000000004096f8	asr	x22, x8, #3
00000000004096fc	add	x9, x22, #0x1
0000000000409700	lsr	x10, x9, #61
0000000000409704	cbnz	x10, 0x409784
0000000000409708	asr	x10, x8, #2
000000000040970c	cmp	x10, x9
0000000000409710	csel	x9, x10, x9, hi
0000000000409714	mov	x10, #0x7ffffffffffffff8
0000000000409718	mov	x11, #0x1fffffffffffffff
000000000040971c	cmp	x8, x10
0000000000409720	csel	x1, x9, x11, lo
0000000000409724	cbz	x1, 0x409734
0000000000409728	add	x0, x19, #0x208
000000000040972c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP8CDSplineEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000409730	b	0x409738
0000000000409734	mov	x0, #0x0
0000000000409738	add	x9, x0, x22, lsl #3
000000000040973c	add	x8, x0, x1, lsl #3
0000000000409740	mov	x10, x9
0000000000409744	str	x21, [x10], #0x8
0000000000409748	ldp	x11, x0, [x19, #0x1f8]
000000000040974c	cmp	x0, x11
0000000000409750	b.eq	0x409768
0000000000409754	ldr	x12, [x0, #-0x8]!
0000000000409758	str	x12, [x9, #-0x8]!
000000000040975c	cmp	x0, x11
0000000000409760	b.ne	0x409754
0000000000409764	ldr	x0, [x20]
0000000000409768	stp	x9, x10, [x19, #0x1f8]
000000000040976c	str	x8, [x19, #0x208]
0000000000409770	cbz	x0, 0x4096dc
0000000000409774	ldp	x29, x30, [sp, #0x20]
0000000000409778	ldp	x20, x19, [sp, #0x10]
000000000040977c	ldp	x22, x21, [sp], #0x30
0000000000409780	b	0x5759a4 ; symbol stub for: __ZdlPv
0000000000409784	mov	x0, x20
0000000000409788	bl	__ZNKSt3__16vectorIP8CDSplineNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
```

### `CDGraphicHelixProtein::AddAboveTubeStyle(CDSpline*)`

- **符号原名**：`__ZN21CDGraphicHelixProtein17AddAboveTubeStyleEP8CDSpline`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：55 行

```asm
000000000040978c	stp	x22, x21, [sp, #-0x30]!
0000000000409790	stp	x20, x19, [sp, #0x10]
0000000000409794	stp	x29, x30, [sp, #0x20]
0000000000409798	add	x29, sp, #0x20
000000000040979c	mov	x21, x1
00000000004097a0	mov	x19, x0
00000000004097a4	ldp	x8, x9, [x0, #0x1e8]
00000000004097a8	cmp	x8, x9
00000000004097ac	b.eq	0x4097c8
00000000004097b0	str	x21, [x8], #0x8
00000000004097b4	str	x8, [x19, #0x1e8]
00000000004097b8	ldp	x29, x30, [sp, #0x20]
00000000004097bc	ldp	x20, x19, [sp, #0x10]
00000000004097c0	ldp	x22, x21, [sp], #0x30
00000000004097c4	ret
00000000004097c8	add	x20, x19, #0x1e0
00000000004097cc	ldr	x9, [x20]
00000000004097d0	sub	x8, x8, x9
00000000004097d4	asr	x22, x8, #3
00000000004097d8	add	x9, x22, #0x1
00000000004097dc	lsr	x10, x9, #61
00000000004097e0	cbnz	x10, 0x409860
00000000004097e4	asr	x10, x8, #2
00000000004097e8	cmp	x10, x9
00000000004097ec	csel	x9, x10, x9, hi
00000000004097f0	mov	x10, #0x7ffffffffffffff8
00000000004097f4	mov	x11, #0x1fffffffffffffff
00000000004097f8	cmp	x8, x10
00000000004097fc	csel	x1, x9, x11, lo
0000000000409800	cbz	x1, 0x409810
0000000000409804	add	x0, x19, #0x1f0
0000000000409808	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP8CDSplineEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000040980c	b	0x409814
0000000000409810	mov	x0, #0x0
0000000000409814	add	x9, x0, x22, lsl #3
0000000000409818	add	x8, x0, x1, lsl #3
000000000040981c	mov	x10, x9
0000000000409820	str	x21, [x10], #0x8
0000000000409824	ldp	x11, x0, [x19, #0x1e0]
0000000000409828	cmp	x0, x11
000000000040982c	b.eq	0x409844
0000000000409830	ldr	x12, [x0, #-0x8]!
0000000000409834	str	x12, [x9, #-0x8]!
0000000000409838	cmp	x0, x11
000000000040983c	b.ne	0x409830
0000000000409840	ldr	x0, [x20]
0000000000409844	stp	x9, x10, [x19, #0x1e0]
0000000000409848	str	x8, [x19, #0x1f0]
000000000040984c	cbz	x0, 0x4097b8
0000000000409850	ldp	x29, x30, [sp, #0x20]
0000000000409854	ldp	x20, x19, [sp, #0x10]
0000000000409858	ldp	x22, x21, [sp], #0x30
000000000040985c	b	0x5759a4 ; symbol stub for: __ZdlPv
0000000000409860	mov	x0, x20
0000000000409864	bl	__ZNKSt3__16vectorIP8CDSplineNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
```

### `CDGraphicHelixProtein::WillTrack(cs::PointTemplate3D<double> const&, unsigned int, bool, bool, bool, bool) const`

- **符号原名**：`__ZNK21CDGraphicHelixProtein9WillTrackERKN2cs15PointTemplate3DIdEEjbbbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：44 行

```asm
00000000001d0bcc	stp	x24, x23, [sp, #-0x40]!
00000000001d0bd0	stp	x22, x21, [sp, #0x10]
00000000001d0bd4	stp	x20, x19, [sp, #0x20]
00000000001d0bd8	stp	x29, x30, [sp, #0x30]
00000000001d0bdc	add	x29, sp, #0x30
00000000001d0be0	mov	x21, x4
00000000001d0be4	mov	x22, x3
00000000001d0be8	mov	x19, x1
00000000001d0bec	mov	x20, x0
00000000001d0bf0	bl	__Z14GetCurrentToolv
00000000001d0bf4	mov	x23, x0
00000000001d0bf8	bl	__Z21GetCurrentToolSubTypev
00000000001d0bfc	mov	x2, x0
00000000001d0c00	ldr	x8, [x20]
00000000001d0c04	ldr	x8, [x8, #0x2b8]
00000000001d0c08	mov	x0, x20
00000000001d0c0c	mov	x1, x23
00000000001d0c10	mov	x3, x19
00000000001d0c14	mov	x4, x22
00000000001d0c18	mov	x5, x21
00000000001d0c1c	blr	x8
00000000001d0c20	cbz	w0, 0x1d0c68
00000000001d0c24	bl	__Z14GetCurrentToolv
00000000001d0c28	cmp	w0, #0x5
00000000001d0c2c	b.eq	0x1d0c5c
00000000001d0c30	bl	__Z14GetCurrentToolv
00000000001d0c34	cmp	w0, #0x6
00000000001d0c38	b.ne	0x1d0c64
00000000001d0c3c	ldr	x8, [x20]
00000000001d0c40	ldr	x8, [x8, #0x2c0]
00000000001d0c44	mov	x0, x20
00000000001d0c48	mov	x1, x19
00000000001d0c4c	blr	x8
00000000001d0c50	and	w8, w0, #0xffff
00000000001d0c54	cmp	w8, #0x3
00000000001d0c58	b.hs	0x1d0c64
00000000001d0c5c	mov	w0, #0x0
00000000001d0c60	b	0x1d0c68
00000000001d0c64	mov	w0, #0x1
00000000001d0c68	ldp	x29, x30, [sp, #0x30]
00000000001d0c6c	ldp	x20, x19, [sp, #0x20]
00000000001d0c70	ldp	x22, x21, [sp, #0x10]
00000000001d0c74	ldp	x24, x23, [sp], #0x40
00000000001d0c78	ret
```

### `CDGraphicHelixProtein::IsSubObjectInPolygon(CwPoly const&) const`

- **符号原名**：`__ZNK21CDGraphicHelixProtein20IsSubObjectInPolygonERK6CwPoly`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：43 行

```asm
00000000001d03ac	sub	sp, sp, #0x50
00000000001d03b0	stp	x22, x21, [sp, #0x20]
00000000001d03b4	stp	x20, x19, [sp, #0x30]
00000000001d03b8	stp	x29, x30, [sp, #0x40]
00000000001d03bc	add	x29, sp, #0x40
00000000001d03c0	mov	x19, x1
00000000001d03c4	mov	x20, x0
00000000001d03c8	ldr	x8, [x0]
00000000001d03cc	ldr	x9, [x8, #0x1d0]
00000000001d03d0	mov	x8, sp
00000000001d03d4	blr	x9
00000000001d03d8	mov	x2, sp
00000000001d03dc	mov	x0, x20
00000000001d03e0	mov	x1, x19
00000000001d03e4	bl	__ZNK8CDObject11IsInPolygonERK6CwPolyRKN2cs12RectTemplateIdEE
00000000001d03e8	tbz	w0, #0x0, 0x1d03f4
00000000001d03ec	mov	w22, #0x1
00000000001d03f0	b	0x1d0440
00000000001d03f4	ldp	x21, x8, [x20, #0x170]
00000000001d03f8	cmp	x21, x8
00000000001d03fc	b.eq	0x1d043c
00000000001d0400	mov	w22, #0x0
00000000001d0404	ldr	x0, [x21], #0x8
00000000001d0408	ldr	x8, [x0]
00000000001d040c	ldr	x9, [x8, #0x1d0]
00000000001d0410	mov	x8, sp
00000000001d0414	blr	x9
00000000001d0418	mov	x2, sp
00000000001d041c	mov	x0, x20
00000000001d0420	mov	x1, x19
00000000001d0424	bl	__ZNK8CDObject11IsInPolygonERK6CwPolyRKN2cs12RectTemplateIdEE
00000000001d0428	orr	w22, w0, w22
00000000001d042c	ldr	x8, [x20, #0x178]
00000000001d0430	cmp	x21, x8
00000000001d0434	b.ne	0x1d0404
00000000001d0438	b	0x1d0440
00000000001d043c	mov	w22, #0x0
00000000001d0440	and	w0, w22, #0x1
00000000001d0444	ldp	x29, x30, [sp, #0x40]
00000000001d0448	ldp	x20, x19, [sp, #0x30]
00000000001d044c	ldp	x22, x21, [sp, #0x20]
00000000001d0450	add	sp, sp, #0x50
00000000001d0454	ret
```

### `CDGraphicHelixProtein::DrawLassoOverlay(CwPortBase&) const`

- **符号原名**：`__ZNK21CDGraphicHelixProtein16DrawLassoOverlayER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：42 行

```asm
00000000001d0860	sub	sp, sp, #0xa0
00000000001d0864	stp	x20, x19, [sp, #0x80]
00000000001d0868	stp	x29, x30, [sp, #0x90]
00000000001d086c	add	x29, sp, #0x90
00000000001d0870	mov	x19, x1
00000000001d0874	mov	x20, x0
00000000001d0878	ldr	x8, [x0]
00000000001d087c	ldr	x8, [x8, #0xd0]
00000000001d0880	blr	x8
00000000001d0884	ldr	x8, [x0, #0x10]
00000000001d0888	cbz	x8, 0x1d08dc
00000000001d088c	ldr	x8, [x20, #0x18]
00000000001d0890	cbz	x8, 0x1d08cc
00000000001d0894	ldr	x8, [x20]
00000000001d0898	ldr	x9, [x8, #0x1f0]
00000000001d089c	sub	x8, x29, #0x30
00000000001d08a0	mov	x0, x20
00000000001d08a4	blr	x9
00000000001d08a8	ldr	x1, [x20, #0x70]
00000000001d08ac	mov	x0, sp
00000000001d08b0	mov	x2, x19
00000000001d08b4	bl	__ZN16LassoHighlighterC1EP4PageP10CwPortBase
00000000001d08b8	mov	x0, sp
00000000001d08bc	sub	x1, x29, #0x30
00000000001d08c0	bl	__ZNK17HitBoxHighlighter5FrameERKN2cs12RectTemplateIdEE
00000000001d08c4	mov	x0, sp
00000000001d08c8	bl	__ZN16LassoHighlighterD1Ev
00000000001d08cc	ldp	x29, x30, [sp, #0x90]
00000000001d08d0	ldp	x20, x19, [sp, #0x80]
00000000001d08d4	add	sp, sp, #0xa0
00000000001d08d8	ret
00000000001d08dc	mov	x0, x20
00000000001d08e0	mov	x1, x19
00000000001d08e4	ldp	x29, x30, [sp, #0x90]
00000000001d08e8	ldp	x20, x19, [sp, #0x80]
00000000001d08ec	add	sp, sp, #0xa0
00000000001d08f0	b	__ZNK8CDObject16DrawLassoOverlayER10CwPortBase
00000000001d08f4	mov	x19, x0
00000000001d08f8	mov	x0, sp
00000000001d08fc	bl	__ZN16LassoHighlighterD1Ev
00000000001d0900	mov	x0, x19
00000000001d0904	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGraphicHelixProtein::Near(cs::PointTemplate3D<double> const&) const`

- **符号原名**：`__ZNK21CDGraphicHelixProtein4NearERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
00000000001d05f0	stp	x22, x21, [sp, #-0x30]!
00000000001d05f4	stp	x20, x19, [sp, #0x10]
00000000001d05f8	stp	x29, x30, [sp, #0x20]
00000000001d05fc	add	x29, sp, #0x20
00000000001d0600	mov	x19, x1
00000000001d0604	mov	x20, x0
00000000001d0608	ldr	x8, [x0]
00000000001d060c	ldr	x8, [x8, #0x2c0]
00000000001d0610	blr	x8
00000000001d0614	tst	w0, #0xffff
00000000001d0618	b.eq	0x1d0630
00000000001d061c	mov	w0, #0x1
00000000001d0620	ldp	x29, x30, [sp, #0x20]
00000000001d0624	ldp	x20, x19, [sp, #0x10]
00000000001d0628	ldp	x22, x21, [sp], #0x30
00000000001d062c	ret
00000000001d0630	ldp	x21, x8, [x20, #0x170]
00000000001d0634	cmp	x21, x8
00000000001d0638	b.eq	0x1d0668
00000000001d063c	ldr	x0, [x21]
00000000001d0640	ldr	x8, [x0]
00000000001d0644	ldr	x8, [x8, #0x280]
00000000001d0648	mov	x1, x19
00000000001d064c	blr	x8
00000000001d0650	cbnz	w0, 0x1d0620
00000000001d0654	add	x21, x21, #0x8
00000000001d0658	ldr	x8, [x20, #0x178]
00000000001d065c	cmp	x21, x8
00000000001d0660	b.ne	0x1d063c
00000000001d0664	b	0x1d0620
00000000001d0668	mov	w0, #0x0
00000000001d066c	b	0x1d0620
```

### `CDGraphicHelixProtein::CtrlPtSelectsWholeObject() const`

- **符号原名**：`__ZNK21CDGraphicHelixProtein24CtrlPtSelectsWholeObjectEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
00000000001d5be8	stp	x20, x19, [sp, #-0x20]!
00000000001d5bec	stp	x29, x30, [sp, #0x10]
00000000001d5bf0	add	x29, sp, #0x10
00000000001d5bf4	mov	x19, x0
00000000001d5bf8	ldr	x8, [x0]
00000000001d5bfc	ldr	x8, [x8, #0xd0]
00000000001d5c00	blr	x8
00000000001d5c04	ldr	x8, [x0, #0x10]
00000000001d5c08	cbz	x8, 0x1d5c30
00000000001d5c0c	ldr	x8, [x19]
00000000001d5c10	ldr	x8, [x8, #0xd0]
00000000001d5c14	mov	x0, x19
00000000001d5c18	blr	x8
00000000001d5c1c	ldr	x8, [x0]
00000000001d5c20	ldrh	w8, [x8, #0x1c]
00000000001d5c24	cmp	w8, #0x0
00000000001d5c28	cset	w0, ne
00000000001d5c2c	b	0x1d5c34
00000000001d5c30	mov	w0, #0x0
00000000001d5c34	ldp	x29, x30, [sp, #0x10]
00000000001d5c38	ldp	x20, x19, [sp], #0x20
00000000001d5c3c	ret
```

### `CDGraphicHelixProtein::ControlPointChanged(int, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN21CDGraphicHelixProtein19ControlPointChangedEiRKN2cs15PointTemplate3DIdEES4_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
00000000001d5018	stp	x20, x19, [sp, #-0x20]!
00000000001d501c	stp	x29, x30, [sp, #0x10]
00000000001d5020	add	x29, sp, #0x10
00000000001d5024	mov	x19, x0
00000000001d5028	and	w20, w1, #0xffff
00000000001d502c	mov	x1, x20
00000000001d5030	bl	__ZN14CDBioShapeBase19ControlPointChangedEiRKN2cs15PointTemplate3DIdEES4_
00000000001d5034	subs	w8, w20, #0x3
00000000001d5038	b.lo	0x1d5060
00000000001d503c	ldr	x9, [x19, #0x1a8]
00000000001d5040	mov	w10, #0x30
00000000001d5044	umaddl	x8, w8, w10, x9
00000000001d5048	ldr	w8, [x8, #0x8]
00000000001d504c	cmp	w8, #0x1
00000000001d5050	b.ne	0x1d5060
00000000001d5054	ldr	x8, [x19, #0x1c0]
00000000001d5058	ldr	d0, [x8, #0x8]
00000000001d505c	str	d0, [x8, #0x78]
00000000001d5060	ldp	x29, x30, [sp, #0x10]
00000000001d5064	ldp	x20, x19, [sp], #0x20
00000000001d5068	ret
```

### `CDGraphicHelixProtein::IsCylinder(int) const`

- **符号原名**：`__ZNK21CDGraphicHelixProtein10IsCylinderEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000001d0a5c	ldp	x9, x8, [x0, #0x170]
00000000001d0a60	sub	x8, x8, x9
00000000001d0a64	asr	x8, x8, #3
00000000001d0a68	mov	x9, #-0x5555555555555556
00000000001d0a6c	movk	x9, #0xaaab
00000000001d0a70	umulh	x9, x8, x9
00000000001d0a74	and	w9, w9, #0xfffffffe
00000000001d0a78	sub	w8, w8, w9
00000000001d0a7c	cmp	w8, #0x0
00000000001d0a80	cinc	w8, w8, lt
00000000001d0a84	asr	w10, w1, #16
00000000001d0a88	cmp	w10, w8, asr #1
00000000001d0a8c	add	w8, w9, w8, asr #1
00000000001d0a90	ccmp	w10, w8, #0x0, gt
00000000001d0a94	cset	w0, le
00000000001d0a98	ret
```

### `CDGraphicHelixProtein::~CDGraphicHelixProtein()`

- **符号原名**：`__ZN21CDGraphicHelixProteinD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000001cfdd4	stp	x29, x30, [sp, #-0x10]!
00000000001cfdd8	mov	x29, sp
00000000001cfddc	bl	__ZN21CDGraphicHelixProteinD2Ev
00000000001cfde0	ldp	x29, x30, [sp], #0x10
00000000001cfde4	b	0x5759a4 ; symbol stub for: __ZdlPv
```


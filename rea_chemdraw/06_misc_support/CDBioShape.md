# 类反汇编规范：`CDBioShape`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：9

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDBioShape::CDBioShape(Page const*, CDXBioShapeType)` | 104 | Complex |
| `CDBioShape::CDBioShape(Page const*, CDXBioShapeType)` | 1 | Trivial/Inline |
| `CDBioShape::CalcSplines() const` | 642 | Complex |
| `CDBioShape::DrawShapes(CwPortBase&) const` | 97 | Complex |
| `CDBioShape::GetPaletteTool() const` | 2 | Trivial/Inline |
| `CDBioShape::~CDBioShape()` | 1 | Trivial/Inline |
| `CDBioShape::~CDBioShape()` | 5 | Medium |
| `CDBioShape::CanDistort() const` | 2 | Trivial/Inline |
| `CDBioShape::SwapCoordinatesWhenCreated() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDBioShape::CalcSplines() const`

- **符号原名**：`__ZNK10CDBioShape11CalcSplinesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：642 行

```asm
00000000001ce754	sub	sp, sp, #0x80
00000000001ce758	stp	x24, x23, [sp, #0x40]
00000000001ce75c	stp	x22, x21, [sp, #0x50]
00000000001ce760	stp	x20, x19, [sp, #0x60]
00000000001ce764	stp	x29, x30, [sp, #0x70]
00000000001ce768	add	x29, sp, #0x70
00000000001ce76c	mov	x19, x0
00000000001ce770	stp	xzr, xzr, [sp, #0x20]
00000000001ce774	str	xzr, [sp, #0x30]
00000000001ce778	ldr	w8, [x0, #0x1a4]
00000000001ce77c	adrp	x1, 1107 ; 0x621000
00000000001ce780	add	x1, x1, #0x2b6 ; literal pool for: "X Y 0 0 moveto X Y lineto "
00000000001ce784	sub	w9, w8, #0x1
00000000001ce788	cmp	w9, #0x14
00000000001ce78c	b.hi	0x1cf060
00000000001ce790	adrp	x8, 1106 ; 0x620000
00000000001ce794	add	x8, x8, #0xecf ; literal pool for: "0.0 219 0.92 171 2.42 123 54.92 95.25 100.67 93.75 147.15 92.23 169.67 108.75 169.67 108.75 169.67 108.75 162.17 15.75 254.42 14.25 342.16 12.82 339.92 81 347.42 81 347.42 81 353.42 51.78 409.67 53.25 495.92 55.5 468.92 147.75 468.92 147.75 468.92 147.75 528.17 180.75 528.17 234 528.17 287.25 466.72 329.74 425.42 330.75 363.92 332.25 321.92 294 321.92 294 321.92 294 305.42 338.25 270.92 338.25 236.42 338.25 217.67 300 217.67 300 217.67 300 196.69 328.5 140.42 328.5 64.67 328.5 68.42 249.75 68.42 249.75 68.42 249.75 "
00000000001ce798	adrp	x10, 962 ; 0x590000
00000000001ce79c	add	x10, x10, #0xb8
00000000001ce7a0	adr	x11, #16
00000000001ce7a4	ldrh	w12, [x10, x9, lsl #1]
00000000001ce7a8	add	x11, x11, x12, lsl #2
00000000001ce7ac	br	x11
00000000001ce7b0	adrp	x1, 1103 ; 0x61d000
00000000001ce7b4	add	x1, x1, #0xe2a ; literal pool for: "500 a 1000 b "
00000000001ce7b8	add	x0, sp, #0x20
00000000001ce7bc	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001ce7c0	adrp	x1, 1103 ; 0x61d000
00000000001ce7c4	add	x1, x1, #0xe38 ; literal pool for: "1 b a sub 0 4 control "
00000000001ce7c8	add	x0, sp, #0x20
00000000001ce7cc	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001ce7d0	adrp	x1, 1103 ; 0x61d000
00000000001ce7d4	add	x1, x1, #0xe4f ; literal pool for: "a b add neg 0 moveto "
00000000001ce7d8	add	x0, sp, #0x20
00000000001ce7dc	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001ce7e0	adrp	x1, 1103 ; 0x61d000
00000000001ce7e4	add	x1, x1, #0xe65 ; literal pool for: "a b add neg a b neg b 0 b curveto "
00000000001ce7e8	add	x0, sp, #0x20
00000000001ce7ec	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001ce7f0	adrp	x1, 1103 ; 0x61d000
00000000001ce7f4	add	x1, x1, #0xe88 ; literal pool for: "b b  b a 2 div add a  b a curveto "
00000000001ce7f8	add	x0, sp, #0x20
00000000001ce7fc	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001ce800	adrp	x1, 1103 ; 0x61d000
00000000001ce804	add	x1, x1, #0xeab ; literal pool for: "b a 2 div sub a  b a sub a 2 div b a sub 0 curveto "
00000000001ce808	add	x0, sp, #0x20
00000000001ce80c	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001ce810	adrp	x1, 1103 ; 0x61d000
00000000001ce814	add	x1, x1, #0xedf ; literal pool for: "finishy "
00000000001ce818	b	0x1cf060
00000000001ce81c	adrp	x1, 1103 ; 0x61d000
00000000001ce820	add	x1, x1, #0xee8 ; literal pool for: "1000 w 400 h "
00000000001ce824	add	x0, sp, #0x20
00000000001ce828	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001ce82c	adrp	x1, 1103 ; 0x61d000
00000000001ce830	add	x1, x1, #0xef6 ; literal pool for: "w 0 moveto "
00000000001ce834	add	x0, sp, #0x20
00000000001ce838	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001ce83c	adrp	x1, 1103 ; 0x61d000
00000000001ce840	add	x1, x1, #0xf02 ; literal pool for: "w h add h neg gycurveto "
00000000001ce844	add	x0, sp, #0x20
00000000001ce848	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001ce84c	adrp	x1, 1103 ; 0x61d000
00000000001ce850	add	x1, x1, #0xf1b ; literal pool for: "h neg h 3 mul neg gycurveto "
00000000001ce854	add	x0, sp, #0x20
00000000001ce858	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001ce85c	adrp	x1, 1103 ; 0x61d000
00000000001ce860	add	x1, x1, #0xf38 ; literal pool for: "w 2 mul neg 0 gxcurveto "
00000000001ce864	add	x0, sp, #0x20
00000000001ce868	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001ce86c	adrp	x1, 1103 ; 0x61d000
00000000001ce870	add	x1, x1, #0xf51 ; literal pool for: "w 3 mul 2 div neg h 1.2 mul gycurveto "
00000000001ce874	add	x0, sp, #0x20
00000000001ce878	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001ce87c	adrp	x1, 1103 ; 0x61d000
00000000001ce880	add	x1, x1, #0xf78 ; literal pool for: "w neg h 1.2 mul lineto "
00000000001ce884	add	x0, sp, #0x20
00000000001ce888	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001ce88c	adrp	x1, 1103 ; 0x61d000
00000000001ce890	add	x1, x1, #0xf90 ; literal pool for: "w neg h 2.2 mul lineto "
00000000001ce894	add	x0, sp, #0x20
00000000001ce898	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001ce89c	adrp	x1, 1103 ; 0x61d000
00000000001ce8a0	add	x1, x1, #0xfa8 ; literal pool for: "w h 2 div add neg h 2.2 mul lineto "
00000000001ce8a4	add	x0, sp, #0x20
00000000001ce8a8	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001ce8ac	adrp	x1, 1103 ; 0x61d000
00000000001ce8b0	add	x1, x1, #0xfcc ; literal pool for: "w h 3 mul gycurveto "
00000000001ce8b4	add	x0, sp, #0x20
00000000001ce8b8	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001ce8bc	adrp	x1, 1103 ; 0x61d000
00000000001ce8c0	add	x1, x1, #0xfe1 ; literal pool for: "w h 3 mul add h 2 mul gxcurveto "
00000000001ce8c4	add	x0, sp, #0x20
00000000001ce8c8	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001ce8cc	adrp	x1, 1104 ; 0x61e000
00000000001ce8d0	add	x1, x1, #0x2 ; literal pool for: "w h 2 mul add h gycurveto "
00000000001ce8d4	add	x0, sp, #0x20
00000000001ce8d8	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001ce8dc	adrp	x1, 1104 ; 0x61e000
00000000001ce8e0	add	x1, x1, #0x1d ; literal pool for: "w h add h lineto "
00000000001ce8e4	add	x0, sp, #0x20
00000000001ce8e8	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001ce8ec	adrp	x1, 1104 ; 0x61e000
00000000001ce8f0	add	x1, x1, #0x2f ; literal pool for: "w 0 gxcurveto "
00000000001ce8f4	b	0x1cf060
00000000001ce8f8	adrp	x1, 1104 ; 0x61e000
00000000001ce8fc	add	x1, x1, #0x3e ; literal pool for: "2000 R 500 r 1000 h1 1000 h2 1000 h3 1000 h4 "
00000000001ce900	add	x0, sp, #0x20
00000000001ce904	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001ce908	adrp	x1, 1104 ; 0x61e000
00000000001ce90c	add	x1, x1, #0x6c ; literal pool for: "2 r h1 0 control "
00000000001ce910	add	x0, sp, #0x20
00000000001ce914	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001ce918	adrp	x1, 1104 ; 0x61e000
00000000001ce91c	add	x1, x1, #0x7e ; literal pool for: "0 0 moveto "
00000000001ce920	add	x0, sp, #0x20
00000000001ce924	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001ce928	adrp	x1, 1104 ; 0x61e000
00000000001ce92c	add	x1, x1, #0x8a ; literal pool for: "R 2 mul 0 R h1 r h1 curve "
00000000001ce930	add	x0, sp, #0x20
00000000001ce934	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001ce938	adrp	x1, 1104 ; 0x61e000
00000000001ce93c	add	x1, x1, #0xa5 ; literal pool for: "0 h2 line "
00000000001ce940	add	x0, sp, #0x20
00000000001ce944	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001ce948	adrp	x1, 1104 ; 0x61e000
00000000001ce94c	add	x1, x1, #0xb0 ; literal pool for: "R 3 mul 0 R 1.5 mul h3 h4 add R 1.5 mul h3 h4 add curve "
00000000001ce950	add	x0, sp, #0x20
00000000001ce954	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001ce958	adrp	x1, 1104 ; 0x61e000
00000000001ce95c	add	x1, x1, #0xe9 ; literal pool for: "0 h4 neg 0 h4 neg R 1.5 mul r add neg h4 neg curve "
00000000001ce960	b	0x1cea44
00000000001ce964	adrp	x1, 1104 ; 0x61e000
00000000001ce968	add	x1, x1, #0x623 ; literal pool for: "2000 H 1000 W "
00000000001ce96c	add	x0, sp, #0x20
00000000001ce970	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001ce974	adrp	x1, 1104 ; 0x61e000
00000000001ce978	add	x1, x1, #0x7e ; literal pool for: "0 0 moveto "
00000000001ce97c	add	x0, sp, #0x20
00000000001ce980	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001ce984	adrp	x1, 1104 ; 0x61e000
00000000001ce988	add	x1, x1, #0x632 ; literal pool for: "0 H lineto "
00000000001ce98c	add	x0, sp, #0x20
00000000001ce990	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001ce994	adrp	x1, 1104 ; 0x61e000
00000000001ce998	add	x1, x1, #0x63e ; literal pool for: "W 2 div H W H 2 div W 0 curveto "
00000000001ce99c	add	x0, sp, #0x20
00000000001ce9a0	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001ce9a4	adrp	x1, 1104 ; 0x61e000
00000000001ce9a8	add	x1, x1, #0x65f ; literal pool for: "W H 2 div neg W 2 div 0 0 0 curveto "
00000000001ce9ac	b	0x1cf060
00000000001ce9b0	adrp	x1, 1104 ; 0x61e000
00000000001ce9b4	add	x1, x1, #0x623 ; literal pool for: "2000 H 1000 W "
00000000001ce9b8	add	x0, sp, #0x20
00000000001ce9bc	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001ce9c0	adrp	x1, 1104 ; 0x61e000
00000000001ce9c4	add	x1, x1, #0x7e ; literal pool for: "0 0 moveto "
00000000001ce9c8	add	x0, sp, #0x20
00000000001ce9cc	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001ce9d0	adrp	x1, 1104 ; 0x61e000
00000000001ce9d4	add	x1, x1, #0x632 ; literal pool for: "0 H lineto "
00000000001ce9d8	add	x0, sp, #0x20
00000000001ce9dc	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001ce9e0	adrp	x1, 1104 ; 0x61e000
00000000001ce9e4	add	x1, x1, #0x684 ; literal pool for: "W neg 2 div H W neg H 2 div W neg 0 curveto "
00000000001ce9e8	add	x0, sp, #0x20
00000000001ce9ec	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001ce9f0	adrp	x1, 1104 ; 0x61e000
00000000001ce9f4	add	x1, x1, #0x6b1 ; literal pool for: "W neg H 2 div neg W neg 2 div 0 0 0 curveto "
00000000001ce9f8	b	0x1cf060
00000000001ce9fc	adrp	x1, 1104 ; 0x61e000
00000000001cea00	add	x1, x1, #0x6de ; literal pool for: "500 H1 1000 H2 1000 W "
00000000001cea04	add	x0, sp, #0x20
00000000001cea08	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cea0c	adrp	x1, 1104 ; 0x61e000
00000000001cea10	add	x1, x1, #0x6f5 ; literal pool for: "1 0 H1 2 control "
00000000001cea14	add	x0, sp, #0x20
00000000001cea18	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cea1c	adrp	x1, 1104 ; 0x61e000
00000000001cea20	add	x1, x1, #0x707 ; literal pool for: "0 H1 moveto "
00000000001cea24	add	x0, sp, #0x20
00000000001cea28	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cea2c	adrp	x1, 1104 ; 0x61e000
00000000001cea30	add	x1, x1, #0x714 ; literal pool for: "W 2 div H1 W 2 div H1 W 0 curveto "
00000000001cea34	add	x0, sp, #0x20
00000000001cea38	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cea3c	adrp	x1, 1104 ; 0x61e000
00000000001cea40	add	x1, x1, #0x737 ; literal pool for: "W 2 div H2 neg W 2 div H2 neg 0 H2 neg curveto "
00000000001cea44	add	x0, sp, #0x20
00000000001cea48	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cea4c	adrp	x1, 1104 ; 0x61e000
00000000001cea50	add	x1, x1, #0x11d ; literal pool for: "finishx "
00000000001cea54	b	0x1cf060
00000000001cea58	adrp	x1, 1104 ; 0x61e000
00000000001cea5c	add	x1, x1, #0x1dd ; literal pool for: "193.99 235.92 193.99 248.68 193.99 261.45 193.99 334.32 193.99 334.32 193.99 334.32 193.77 353.9 204.75 361.41 215.72 368.92 248.19 389.73 255.84 394.41 266.25 400.79 272.63 392.53 261.75 385.97 254.07 381.33 222.4 360.55 214.5 353.53 206.88 346.77 206.25 335.19 206.25 319.41 206.25 303.64 207.38 248.68 207.38 234.41 207.38 220.14 194.82 219.64 193.88 233.91 192.93 248.18 "
00000000001cea60	add	x0, sp, #0x20
00000000001cea64	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cea68	adrp	x1, 1104 ; 0x61e000
00000000001cea6c	add	x1, x1, #0x355 ; literal pool for: "curvepoints "
00000000001cea70	add	x0, sp, #0x20
00000000001cea74	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cea78	adrp	x1, 1104 ; 0x61e000
00000000001cea7c	add	x1, x1, #0x362 ; literal pool for: "175.23 235.92 175.23 248.68 175.23 261.45 175.23 334.32 175.23 334.32 175.23 334.32 175.45 353.9 164.47 361.41 153.5 368.92 121.03 389.73 113.38 394.41 102.97 400.79 96.59 392.53 107.47 385.97 115.15 381.33 146.82 360.55 154.72 353.53 162.34 346.77 162.97 335.19 162.97 319.41 162.97 303.64 161.84 248.68 161.84 234.41 161.84 220.14 174.4 219.64 175.34 233.91 176.29 248.18 "
00000000001cea80	add	x0, sp, #0x20
00000000001cea84	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cea88	adrp	x1, 1104 ; 0x61e000
00000000001cea8c	add	x1, x1, #0x355 ; literal pool for: "curvepoints "
00000000001cea90	add	x0, sp, #0x20
00000000001cea94	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cea98	adrp	x1, 1104 ; 0x61e000
00000000001cea9c	add	x1, x1, #0x4d9 ; literal pool for: "217.53 341.81 227.22 349.32 236.91 356.83 257.75 371.1 267.94 377.11 281.13 384.91 285.56 377.71 273.56 369.09 264.88 362.85 241.79 346.79 233.06 340.78 224.34 334.77 "
00000000001ceaa0	add	x0, sp, #0x20
00000000001ceaa4	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001ceaa8	adrp	x1, 1104 ; 0x61e000
00000000001ceaac	add	x1, x1, #0x355 ; literal pool for: "curvepoints "
00000000001ceab0	add	x0, sp, #0x20
00000000001ceab4	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001ceab8	adrp	x8, 1104 ; 0x61e000
00000000001ceabc	add	x8, x8, #0x581 ; literal pool for: "151.69 341.81 142 349.32 132.31 356.83 111.47 371.1 101.28 377.11 88.09 384.91 83.66 377.71 95.66 369.09 104.34 362.85 127.43 346.79 136.16 340.78 144.88 334.77 "
00000000001ceac0	b	0x1cf04c
00000000001ceac4	adrp	x1, 1104 ; 0x61e000
00000000001ceac8	add	x1, x1, #0x126 ; literal pool for: "500 w 1000 h "
00000000001ceacc	add	x0, sp, #0x20
00000000001cead0	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cead4	adrp	x1, 1104 ; 0x61e000
00000000001cead8	add	x1, x1, #0x134 ; literal pool for: "1.5 w mul h 2 mul moveto "
00000000001ceadc	add	x0, sp, #0x20
00000000001ceae0	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001ceae4	adrp	x1, 1104 ; 0x61e000
00000000001ceae8	add	x1, x1, #0x14e ; literal pool for: "1.5 w mul h 2 mul w h w 0 curveto "
00000000001ceaec	add	x0, sp, #0x20
00000000001ceaf0	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001ceaf4	adrp	x1, 1104 ; 0x61e000
00000000001ceaf8	add	x1, x1, #0x171 ; literal pool for: "w 3 mul h 2 mul neg gycurveto "
00000000001ceafc	add	x0, sp, #0x20
00000000001ceb00	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001ceb04	adrp	x1, 1104 ; 0x61e000
00000000001ceb08	add	x1, x1, #0x190 ; literal pool for: "w 4 mul 0 gxcurveto "
00000000001ceb0c	add	x0, sp, #0x20
00000000001ceb10	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001ceb14	adrp	x1, 1104 ; 0x61e000
00000000001ceb18	add	x1, x1, #0x1a5 ; literal pool for: "w 2 mul h gycurveto "
00000000001ceb1c	add	x0, sp, #0x20
00000000001ceb20	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001ceb24	adrp	x1, 1104 ; 0x61e000
00000000001ceb28	add	x1, x1, #0x1ba ; literal pool for: "1.5 w mul h 2 mul gycurveto "
00000000001ceb2c	add	x0, sp, #0x20
00000000001ceb30	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001ceb34	adrp	x1, 1104 ; 0x61e000
00000000001ceb38	add	x1, x1, #0x1d7 ; literal pool for: "flipx"
; ... (truncated 392 instructions)
```

### `CDBioShape::CDBioShape(Page const*, CDXBioShapeType)`

- **符号原名**：`__ZN10CDBioShapeC2EPK4Page15CDXBioShapeType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：104 行

```asm
00000000001ce5ac	stp	x20, x19, [sp, #-0x20]!
00000000001ce5b0	stp	x29, x30, [sp, #0x10]
00000000001ce5b4	add	x29, sp, #0x10
00000000001ce5b8	mov	x19, x0
00000000001ce5bc	bl	__ZN14CDBioShapeBaseC2EPK4Page15CDXBioShapeType
00000000001ce5c0	adrp	x8, 1214 ; 0x68c000
00000000001ce5c4	add	x8, x8, #0x970
00000000001ce5c8	str	x8, [x0]
00000000001ce5cc	ldr	w8, [x0, #0x1a4]
00000000001ce5d0	cmp	w8, #0x6
00000000001ce5d4	b.eq	0x1ce650
00000000001ce5d8	cmp	w8, #0x3
00000000001ce5dc	b.eq	0x1ce6a8
00000000001ce5e0	cmp	w8, #0x1
00000000001ce5e4	b.ne	0x1ce728
00000000001ce5e8	add	x20, x19, #0x1c0
00000000001ce5ec	mov	x0, x20
00000000001ce5f0	mov	w1, #0x2
00000000001ce5f4	bl	__ZNSt3__16vectorI8CDPParamNS_9allocatorIS1_EEE6resizeEm
00000000001ce5f8	ldr	x8, [x20]
00000000001ce5fc	adrp	x9, 962 ; 0x590000
00000000001ce600	ldr	q0, [x9, #0x50]
00000000001ce604	stur	q0, [x8, #0x8]
00000000001ce608	mov	x9, #0xc37d
00000000001ce60c	movk	x9, #0x2594, lsl #16
00000000001ce610	movk	x9, #0x49ad, lsl #32
00000000001ce614	movk	x9, #0x54b2, lsl #48
00000000001ce618	str	x9, [x8, #0x18]
00000000001ce61c	ldr	x8, [x20]
00000000001ce620	adrp	x10, 962 ; 0x590000
00000000001ce624	ldr	q0, [x10, #0x60]
00000000001ce628	stur	q0, [x8, #0x28]
00000000001ce62c	str	x9, [x8, #0x38]
00000000001ce630	mov	w0, #0x8
00000000001ce634	bl	0x5759bc ; symbol stub for: __Znwm
00000000001ce638	adrp	x8, 1216 ; 0x68e000
00000000001ce63c	add	x8, x8, #0x768
00000000001ce640	add	x8, x8, #0x10
00000000001ce644	str	x8, [x0]
00000000001ce648	str	x0, [x19, #0x1d8]
00000000001ce64c	b	0x1ce728
00000000001ce650	add	x20, x19, #0x1c0
00000000001ce654	mov	x0, x20
00000000001ce658	mov	w1, #0x3
00000000001ce65c	bl	__ZNSt3__16vectorI8CDPParamNS_9allocatorIS1_EEE6resizeEm
00000000001ce660	ldr	x8, [x20]
00000000001ce664	adrp	x9, 962 ; 0x590000
00000000001ce668	ldr	q0, [x9, #0x50]
00000000001ce66c	stur	q0, [x8, #0x8]
00000000001ce670	mov	x9, #0xc37d
00000000001ce674	movk	x9, #0x2594, lsl #16
00000000001ce678	movk	x9, #0x49ad, lsl #32
00000000001ce67c	movk	x9, #0x54b2, lsl #48
00000000001ce680	str	x9, [x8, #0x18]
00000000001ce684	ldr	x8, [x20]
00000000001ce688	adrp	x10, 962 ; 0x590000
00000000001ce68c	ldr	q0, [x10, #0x60]
00000000001ce690	stur	q0, [x8, #0x28]
00000000001ce694	str	x9, [x8, #0x38]
00000000001ce698	ldr	x8, [x20]
00000000001ce69c	stur	q0, [x8, #0x48]
00000000001ce6a0	str	x9, [x8, #0x58]
00000000001ce6a4	b	0x1ce728
00000000001ce6a8	add	x20, x19, #0x1c0
00000000001ce6ac	mov	x0, x20
00000000001ce6b0	mov	w1, #0x6
00000000001ce6b4	bl	__ZNSt3__16vectorI8CDPParamNS_9allocatorIS1_EEE6resizeEm
00000000001ce6b8	ldr	x8, [x20]
00000000001ce6bc	adrp	x9, 962 ; 0x590000
00000000001ce6c0	ldr	q0, [x9, #0x70]
00000000001ce6c4	stur	q0, [x8, #0x8]
00000000001ce6c8	mov	x9, #0xc37d
00000000001ce6cc	movk	x9, #0x2594, lsl #16
00000000001ce6d0	movk	x9, #0x49ad, lsl #32
00000000001ce6d4	movk	x9, #0x54b2, lsl #48
00000000001ce6d8	str	x9, [x8, #0x18]
00000000001ce6dc	ldr	x8, [x20]
00000000001ce6e0	adrp	x10, 962 ; 0x590000
00000000001ce6e4	ldr	q0, [x10, #0x50]
00000000001ce6e8	stur	q0, [x8, #0x28]
00000000001ce6ec	str	x9, [x8, #0x38]
00000000001ce6f0	ldr	x8, [x20]
00000000001ce6f4	adrp	x10, 962 ; 0x590000
00000000001ce6f8	ldr	q0, [x10, #0x60]
00000000001ce6fc	stur	q0, [x8, #0x48]
00000000001ce700	str	x9, [x8, #0x58]
00000000001ce704	ldr	x8, [x20]
00000000001ce708	stur	q0, [x8, #0x68]
00000000001ce70c	str	x9, [x8, #0x78]
00000000001ce710	ldr	x8, [x20]
00000000001ce714	stur	q0, [x8, #0x88]
00000000001ce718	str	x9, [x8, #0x98]
00000000001ce71c	ldr	x8, [x20]
00000000001ce720	stur	q0, [x8, #0xa8]
00000000001ce724	str	x9, [x8, #0xb8]
00000000001ce728	mov	x0, x19
00000000001ce72c	ldp	x29, x30, [sp, #0x10]
00000000001ce730	ldp	x20, x19, [sp], #0x20
00000000001ce734	ret
00000000001ce738	mov	x20, x0
00000000001ce73c	mov	x0, x19
00000000001ce740	bl	__ZN14CDBioShapeBaseD2Ev
00000000001ce744	mov	x0, x20
00000000001ce748	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDBioShape::DrawShapes(CwPortBase&) const`

- **符号原名**：`__ZNK10CDBioShape10DrawShapesER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：97 行

```asm
00000000001cf15c	sub	sp, sp, #0x50
00000000001cf160	stp	x24, x23, [sp, #0x10]
00000000001cf164	stp	x22, x21, [sp, #0x20]
00000000001cf168	stp	x20, x19, [sp, #0x30]
00000000001cf16c	stp	x29, x30, [sp, #0x40]
00000000001cf170	add	x29, sp, #0x40
00000000001cf174	mov	x19, x1
00000000001cf178	mov	x20, x0
00000000001cf17c	ldr	x8, [x0]
00000000001cf180	ldr	x8, [x8, #0xb8]
00000000001cf184	blr	x8
00000000001cf188	ldp	x23, x8, [x20, #0x170]
00000000001cf18c	cmp	x23, x8
00000000001cf190	b.eq	0x1cf2c8
00000000001cf194	add	x21, x20, #0x98
00000000001cf198	ldr	x0, [x23]
00000000001cf19c	mov	x1, x21
00000000001cf1a0	bl	__ZN8CDObject15SetDrawSettingsERKNSt3__13mapI10CDXDatumID9CDVariantNS0_4lessIS2_EENS0_9allocatorINS0_4pairIKS2_S3_EEEEEE
00000000001cf1a4	ldr	x22, [x23]
00000000001cf1a8	ldr	x8, [x20]
00000000001cf1ac	ldr	x8, [x8, #0x528]
00000000001cf1b0	mov	x0, x20
00000000001cf1b4	blr	x8
00000000001cf1b8	fcvtzs	w1, d0
00000000001cf1bc	mov	x0, x22
00000000001cf1c0	bl	__ZN8CDSpline14SetFadePercentEi
00000000001cf1c4	ldr	x22, [x23]
00000000001cf1c8	ldr	x8, [x20]
00000000001cf1cc	ldr	x8, [x8, #0x510]
00000000001cf1d0	mov	x0, x20
00000000001cf1d4	blr	x8
00000000001cf1d8	mov	x1, x0
00000000001cf1dc	mov	x0, x22
00000000001cf1e0	bl	__ZN8CDSpline9SetShadedEb
00000000001cf1e4	ldr	x22, [x23]
00000000001cf1e8	ldr	x8, [x20]
00000000001cf1ec	ldr	x8, [x8, #0x500]
00000000001cf1f0	mov	x0, x20
00000000001cf1f4	blr	x8
00000000001cf1f8	mov	x1, x0
00000000001cf1fc	mov	x0, x22
00000000001cf200	bl	__ZN8CDSpline9SetDashedEb
00000000001cf204	ldr	x22, [x23]
00000000001cf208	ldr	x8, [x20]
00000000001cf20c	ldr	x8, [x8, #0x508]
00000000001cf210	mov	x0, x20
00000000001cf214	blr	x8
00000000001cf218	mov	x1, x0
00000000001cf21c	mov	x0, x22
00000000001cf220	bl	__ZN8CDSpline9SetFilledEb
00000000001cf224	ldr	x22, [x23]
00000000001cf228	ldr	x8, [x20]
00000000001cf22c	ldr	x8, [x8, #0x4f8]
00000000001cf230	mov	x0, x20
00000000001cf234	blr	x8
00000000001cf238	mov	x1, x0
00000000001cf23c	mov	x0, x22
00000000001cf240	bl	__ZN8CDSpline7SetBoldEb
00000000001cf244	ldr	x22, [x23]
00000000001cf248	ldr	x8, [x20]
00000000001cf24c	ldr	x8, [x8, #0x4e8]
00000000001cf250	mov	x0, x20
00000000001cf254	blr	x8
00000000001cf258	mov	x1, x0
00000000001cf25c	mov	x0, x22
00000000001cf260	bl	__ZN8CDSpline9SetClosedEb
00000000001cf264	ldr	x22, [x23]
00000000001cf268	ldr	x8, [x20]
00000000001cf26c	ldr	x8, [x8, #0x518]
00000000001cf270	mov	x0, x20
00000000001cf274	blr	x8
00000000001cf278	mov	x1, x0
00000000001cf27c	mov	x0, x22
00000000001cf280	bl	__ZN8CDSpline8SetFadedEb
00000000001cf284	ldr	x22, [x23]
00000000001cf288	ldr	x8, [x20]
00000000001cf28c	ldr	x8, [x8, #0x538]
00000000001cf290	mov	x0, x20
00000000001cf294	blr	x8
00000000001cf298	str	w0, [sp, #0xc]
00000000001cf29c	add	x1, sp, #0xc
00000000001cf2a0	mov	x0, x22
00000000001cf2a4	bl	__ZN8CDSpline11SetFillTypeERK11CDXFillType
00000000001cf2a8	ldr	x0, [x23], #0x8
00000000001cf2ac	ldr	x8, [x0]
00000000001cf2b0	ldr	x8, [x8, #0x240]
00000000001cf2b4	mov	x1, x19
00000000001cf2b8	blr	x8
00000000001cf2bc	ldr	x8, [x20, #0x178]
00000000001cf2c0	cmp	x23, x8
00000000001cf2c4	b.ne	0x1cf198
00000000001cf2c8	ldp	x29, x30, [sp, #0x40]
00000000001cf2cc	ldp	x20, x19, [sp, #0x30]
00000000001cf2d0	ldp	x22, x21, [sp, #0x20]
00000000001cf2d4	ldp	x24, x23, [sp, #0x10]
00000000001cf2d8	add	sp, sp, #0x50
00000000001cf2dc	ret
```

### `CDBioShape::~CDBioShape()`

- **符号原名**：`__ZN10CDBioShapeD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000001d5838	stp	x29, x30, [sp, #-0x10]!
00000000001d583c	mov	x29, sp
00000000001d5840	bl	__ZN14CDBioShapeBaseD2Ev
00000000001d5844	ldp	x29, x30, [sp], #0x10
00000000001d5848	b	0x5759a4 ; symbol stub for: __ZdlPv
```


# 类反汇编规范：`CDGraphictRNA`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDGraphictRNA::CDGraphictRNA(Page const*, CDXBioShapeType)` | 34 | Complex |
| `CDGraphictRNA::CDGraphictRNA(Page const*, CDXBioShapeType)` | 1 | Trivial/Inline |
| `CDGraphictRNA::CalcSplines() const` | 301 | Complex |
| `CDGraphictRNA::DrawShapes(CwPortBase&) const` | 200 | Complex |
| `CDGraphictRNA::~CDGraphictRNA()` | 1 | Trivial/Inline |
| `CDGraphictRNA::~CDGraphictRNA()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDGraphictRNA::CalcSplines() const`

- **符号原名**：`__ZNK13CDGraphictRNA11CalcSplinesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：301 行

```asm
00000000001cf374	sub	sp, sp, #0x90
00000000001cf378	stp	x24, x23, [sp, #0x50]
00000000001cf37c	stp	x22, x21, [sp, #0x60]
00000000001cf380	stp	x20, x19, [sp, #0x70]
00000000001cf384	stp	x29, x30, [sp, #0x80]
00000000001cf388	add	x29, sp, #0x80
00000000001cf38c	mov	x19, x0
00000000001cf390	ldr	x8, [x0]
00000000001cf394	ldr	x8, [x8, #0x518]
00000000001cf398	blr	x8
00000000001cf39c	mov	x20, x0
00000000001cf3a0	stp	xzr, xzr, [sp, #0x38]
00000000001cf3a4	str	xzr, [sp, #0x48]
00000000001cf3a8	adrp	x1, 1106 ; 0x621000
00000000001cf3ac	add	x1, x1, #0x2d1 ; literal pool for: "206.63 280.09 206.63 280.09 206.63 280.09 206.88 217.34 206.88 217.34 206.88 217.34 206.75 192.22 185.75 192.22 185.75 192.22 133.13 192.22 133.13 192.22 133.13 192.22 125.45 210.7 102.25 204.72 82.38 199.59 81.88 168.22 101.13 160.09 119.58 152.31 130.5 167.72 130.5 167.72 130.5 167.72 189.63 167.97 189.63 167.97 189.63 167.97 206.75 168.22 206.5 152.97 206.5 152.97 206.88 62.09 206.88 62.09 206.88 62.09 187.88 51.72 196.75 29.97 203.65 13.06 231 11.84 239.38 28.59 249.88 49.59 231.25 61.59 231.25 61.59 231.25 61.59 231.25 152.34 231.25 152.34 231.25 159.11 251.32 149.12 258.13 157.34 266.5 167.47 244.75 185.47 254.88 185.47 254.88 185.47 310.25 185.72 310.25 185.72 310.25 185.72 321.9 165.18 343.75 176.59 357.63 183.84 361.13 206.97 346.13 216.97 324.81 231.18 311.13 210.09 311.13 210.09 311.13 210.09 243.88 210.22 243.88 210.22 243.88 210.22 231 209.72 231 217.97 231 217.97 231.13 320.22 231.13 320.22 231.13 320.22 "
00000000001cf3b0	add	x0, sp, #0x38
00000000001cf3b4	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cf3b8	adrp	x1, 1103 ; 0x61e000
00000000001cf3bc	add	x1, x1, #0x355 ; literal pool for: "curvepoints "
00000000001cf3c0	add	x0, sp, #0x38
00000000001cf3c4	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cf3c8	adrp	x1, 1106 ; 0x621000
00000000001cf3cc	add	x1, x1, #0x676 ; literal pool for: "228.38 278.22 moveto "
00000000001cf3d0	add	x0, sp, #0x38
00000000001cf3d4	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cf3d8	adrp	x1, 1106 ; 0x621000
00000000001cf3dc	add	x1, x1, #0x68c ; literal pool for: "209.13 278.22 lineto "
00000000001cf3e0	add	x0, sp, #0x38
00000000001cf3e4	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cf3e8	adrp	x1, 1106 ; 0x621000
00000000001cf3ec	add	x1, x1, #0x6a2 ; literal pool for: "228.38 267.3 moveto "
00000000001cf3f0	add	x0, sp, #0x38
00000000001cf3f4	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cf3f8	adrp	x1, 1106 ; 0x621000
00000000001cf3fc	add	x1, x1, #0x6b7 ; literal pool for: "209.13 267.3 lineto "
00000000001cf400	add	x0, sp, #0x38
00000000001cf404	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cf408	adrp	x1, 1106 ; 0x621000
00000000001cf40c	add	x1, x1, #0x6cc ; literal pool for: "228.38 256.37 moveto "
00000000001cf410	add	x0, sp, #0x38
00000000001cf414	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cf418	adrp	x1, 1106 ; 0x621000
00000000001cf41c	add	x1, x1, #0x6e2 ; literal pool for: "209.13 256.37 lineto "
00000000001cf420	add	x0, sp, #0x38
00000000001cf424	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cf428	adrp	x1, 1106 ; 0x621000
00000000001cf42c	add	x1, x1, #0x6f8 ; literal pool for: "228.38 245.45 moveto "
00000000001cf430	add	x0, sp, #0x38
00000000001cf434	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cf438	adrp	x1, 1106 ; 0x621000
00000000001cf43c	add	x1, x1, #0x70e ; literal pool for: "209.13 245.45 lineto "
00000000001cf440	add	x0, sp, #0x38
00000000001cf444	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cf448	adrp	x1, 1106 ; 0x621000
00000000001cf44c	add	x1, x1, #0x724 ; literal pool for: "228.38 234.52 moveto "
00000000001cf450	add	x0, sp, #0x38
00000000001cf454	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cf458	adrp	x1, 1106 ; 0x621000
00000000001cf45c	add	x1, x1, #0x73a ; literal pool for: "209.13 234.52 lineto "
00000000001cf460	add	x0, sp, #0x38
00000000001cf464	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cf468	adrp	x1, 1106 ; 0x621000
00000000001cf46c	add	x1, x1, #0x750 ; literal pool for: "228.38 223.59 moveto "
00000000001cf470	add	x0, sp, #0x38
00000000001cf474	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cf478	adrp	x1, 1106 ; 0x621000
00000000001cf47c	add	x1, x1, #0x766 ; literal pool for: "209.13 223.59 lineto "
00000000001cf480	add	x0, sp, #0x38
00000000001cf484	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cf488	adrp	x1, 1106 ; 0x621000
00000000001cf48c	add	x1, x1, #0x77c ; literal pool for: "228.38 131.8 moveto "
00000000001cf490	add	x0, sp, #0x38
00000000001cf494	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cf498	adrp	x1, 1106 ; 0x621000
00000000001cf49c	add	x1, x1, #0x791 ; literal pool for: "209.13 131.8 lineto "
00000000001cf4a0	add	x0, sp, #0x38
00000000001cf4a4	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cf4a8	adrp	x1, 1106 ; 0x621000
00000000001cf4ac	add	x1, x1, #0x7a6 ; literal pool for: "228.38 120.87 moveto "
00000000001cf4b0	add	x0, sp, #0x38
00000000001cf4b4	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cf4b8	adrp	x1, 1106 ; 0x621000
00000000001cf4bc	add	x1, x1, #0x7bc ; literal pool for: "209.13 120.87 lineto "
00000000001cf4c0	add	x0, sp, #0x38
00000000001cf4c4	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cf4c8	adrp	x1, 1106 ; 0x621000
00000000001cf4cc	add	x1, x1, #0x7d2 ; literal pool for: "228.38 109.95 moveto "
00000000001cf4d0	add	x0, sp, #0x38
00000000001cf4d4	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cf4d8	adrp	x1, 1106 ; 0x621000
00000000001cf4dc	add	x1, x1, #0x7e8 ; literal pool for: "209.13 109.95 lineto "
00000000001cf4e0	add	x0, sp, #0x38
00000000001cf4e4	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cf4e8	adrp	x1, 1106 ; 0x621000
00000000001cf4ec	add	x1, x1, #0x7fe ; literal pool for: "228.38 99.02 moveto "
00000000001cf4f0	add	x0, sp, #0x38
00000000001cf4f4	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cf4f8	adrp	x1, 1106 ; 0x621000
00000000001cf4fc	add	x1, x1, #0x813 ; literal pool for: "209.13 99.02 lineto "
00000000001cf500	add	x0, sp, #0x38
00000000001cf504	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cf508	adrp	x1, 1106 ; 0x621000
00000000001cf50c	add	x1, x1, #0x828 ; literal pool for: "228.38 88.1 moveto "
00000000001cf510	add	x0, sp, #0x38
00000000001cf514	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cf518	adrp	x1, 1106 ; 0x621000
00000000001cf51c	add	x1, x1, #0x83c ; literal pool for: "209.13 88.1 lineto "
00000000001cf520	add	x0, sp, #0x38
00000000001cf524	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cf528	adrp	x1, 1106 ; 0x621000
00000000001cf52c	add	x1, x1, #0x850 ; literal pool for: "298.35 188.09 moveto "
00000000001cf530	add	x0, sp, #0x38
00000000001cf534	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cf538	adrp	x1, 1106 ; 0x621000
00000000001cf53c	add	x1, x1, #0x866 ; literal pool for: "298.35 207.34 lineto "
00000000001cf540	add	x0, sp, #0x38
00000000001cf544	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cf548	adrp	x1, 1106 ; 0x621000
00000000001cf54c	add	x1, x1, #0x87c ; literal pool for: "287.42 188.09 moveto "
00000000001cf550	add	x0, sp, #0x38
00000000001cf554	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cf558	adrp	x1, 1106 ; 0x621000
00000000001cf55c	add	x1, x1, #0x892 ; literal pool for: "287.42 207.34 lineto "
00000000001cf560	add	x0, sp, #0x38
00000000001cf564	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cf568	adrp	x1, 1106 ; 0x621000
00000000001cf56c	add	x1, x1, #0x8a8 ; literal pool for: "276.5 188.09 moveto "
00000000001cf570	add	x0, sp, #0x38
00000000001cf574	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cf578	adrp	x1, 1106 ; 0x621000
00000000001cf57c	add	x1, x1, #0x8bd ; literal pool for: "276.5 207.34 lineto "
00000000001cf580	add	x0, sp, #0x38
00000000001cf584	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cf588	adrp	x1, 1106 ; 0x621000
00000000001cf58c	add	x1, x1, #0x8d2 ; literal pool for: "265.57 188.09 moveto "
00000000001cf590	add	x0, sp, #0x38
00000000001cf594	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cf598	adrp	x1, 1106 ; 0x621000
00000000001cf59c	add	x1, x1, #0x8e8 ; literal pool for: "265.57 207.34 lineto "
00000000001cf5a0	add	x0, sp, #0x38
00000000001cf5a4	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cf5a8	adrp	x1, 1106 ; 0x621000
00000000001cf5ac	add	x1, x1, #0x8fe ; literal pool for: "254.65 188.09 moveto "
00000000001cf5b0	add	x0, sp, #0x38
00000000001cf5b4	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cf5b8	adrp	x1, 1106 ; 0x621000
00000000001cf5bc	add	x1, x1, #0x914 ; literal pool for: "254.65 207.34 lineto "
00000000001cf5c0	add	x0, sp, #0x38
00000000001cf5c4	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cf5c8	adrp	x1, 1106 ; 0x621000
00000000001cf5cc	add	x1, x1, #0x92a ; literal pool for: "174.55 170.59 moveto "
00000000001cf5d0	add	x0, sp, #0x38
00000000001cf5d4	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cf5d8	adrp	x1, 1106 ; 0x621000
00000000001cf5dc	add	x1, x1, #0x940 ; literal pool for: "174.55 189.85 lineto "
00000000001cf5e0	add	x0, sp, #0x38
00000000001cf5e4	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cf5e8	adrp	x1, 1106 ; 0x621000
00000000001cf5ec	add	x1, x1, #0x956 ; literal pool for: "163.62 170.59 moveto "
00000000001cf5f0	add	x0, sp, #0x38
00000000001cf5f4	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cf5f8	adrp	x1, 1106 ; 0x621000
00000000001cf5fc	add	x1, x1, #0x96c ; literal pool for: "163.62 189.85 lineto "
00000000001cf600	add	x0, sp, #0x38
00000000001cf604	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cf608	adrp	x1, 1106 ; 0x621000
00000000001cf60c	add	x1, x1, #0x982 ; literal pool for: "152.7 170.6 moveto "
00000000001cf610	add	x0, sp, #0x38
00000000001cf614	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cf618	adrp	x1, 1106 ; 0x621000
00000000001cf61c	add	x1, x1, #0x996 ; literal pool for: "152.7 189.85 lineto "
00000000001cf620	add	x0, sp, #0x38
00000000001cf624	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cf628	adrp	x1, 1106 ; 0x621000
00000000001cf62c	add	x1, x1, #0x9ab ; literal pool for: "141.77 170.59 moveto "
00000000001cf630	add	x0, sp, #0x38
00000000001cf634	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cf638	adrp	x1, 1106 ; 0x621000
00000000001cf63c	add	x1, x1, #0x9c1 ; literal pool for: "141.77 189.84 lineto "
00000000001cf640	add	x0, sp, #0x38
00000000001cf644	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cf648	adrp	x1, 1106 ; 0x621000
00000000001cf64c	add	x1, x1, #0x9d7 ; literal pool for: "206.63 281.09 206.63 281.09 206.63 281.09 206.88 217.34 206.88 217.34 206.88 217.34 206.75 192.22 185.75 192.22 185.75 192.22 133.13 192.22 133.13 192.22 133.13 192.22 125.45 210.7 102.25 204.72 82.38 199.59 81.88 168.22 101.13 160.09 119.58 152.31 130.5 167.72 130.5 167.72 130.5 167.72 189.63 167.97 189.63 167.97 189.63 167.97 206.75 168.22 206.5 152.97 206.5 152.97 206.88 62.09 206.88 62.09 206.88 62.09 187.88 51.72 196.75 29.97 203.65 13.06 231 11.84 239.38 28.59 249.88 49.59 231.25 61.59 231.25 61.59 231.25 61.59 231.25 152.34 231.25 152.34 231.25 159.11 251.32 149.12 258.13 157.34 266.5 167.47 244.75 185.47 254.88 185.47 254.88 185.47 310.25 185.72 310.25 185.72 310.25 185.72 321.9 165.18 343.75 176.59 357.63 183.84 361.13 206.97 346.13 216.97 324.81 231.18 311.13 210.09 311.13 210.09 311.13 210.09 243.88 210.22 243.88 210.22 243.88 210.22 231 209.72 231 217.97 231 217.97 231.13 321.22 231.13 321.22 231.13 321.22 "
00000000001cf650	add	x0, sp, #0x38
00000000001cf654	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cf658	adrp	x1, 1103 ; 0x61e000
00000000001cf65c	add	x1, x1, #0x355 ; literal pool for: "curvepoints "
00000000001cf660	add	x0, sp, #0x38
00000000001cf664	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001cf668	stp	xzr, xzr, [sp, #0x20]
00000000001cf66c	str	xzr, [sp, #0x30]
00000000001cf670	add	x21, x19, #0x1a8
00000000001cf674	ldp	x23, x8, [x19, #0x1a8]
00000000001cf678	cmp	x8, x23
00000000001cf67c	b.eq	0x1cf6a4
00000000001cf680	sub	x22, x8, #0x30
00000000001cf684	mov	x24, x22
00000000001cf688	ldr	x8, [x24], #-0x30
00000000001cf68c	ldr	x8, [x8]
00000000001cf690	mov	x0, x22
00000000001cf694	blr	x8
00000000001cf698	cmp	x22, x23
00000000001cf69c	mov	x22, x24
00000000001cf6a0	b.ne	0x1cf688
00000000001cf6a4	str	x23, [x19, #0x1b0]
00000000001cf6a8	ldrsb	w8, [sp, #0x4f]
00000000001cf6ac	ldr	x9, [sp, #0x38]
00000000001cf6b0	cmp	w8, #0x0
00000000001cf6b4	add	x8, sp, #0x38
00000000001cf6b8	csel	x0, x9, x8, lt
00000000001cf6bc	add	x1, x19, #0x1c0
00000000001cf6c0	ldr	x4, [x19, #0x1d8]
00000000001cf6c4	add	x2, sp, #0x20
00000000001cf6c8	mov	x3, x21
00000000001cf6cc	bl	__ZL16ProcessAlgorithmPKcRKNSt3__16vectorI8CDPParamNS1_9allocatorIS3_EEEERNS2_I10ShapeDescrNS4_IS9_EEEERNS2_I10CDPControlNS4_ISD_EEEEP13ParamProvider
00000000001cf6d0	add	x1, sp, #0x20
00000000001cf6d4	mov	x0, x19
00000000001cf6d8	mov	x2, x20
00000000001cf6dc	bl	__ZNK14CDBioShapeBase24TransformShapesToSplinesERKNSt3__16vectorI10ShapeDescrNS0_9allocatorIS2_EEEEb
00000000001cf6e0	ldr	x8, [x19, #0x170]
00000000001cf6e4	ldr	x8, [x8]
00000000001cf6e8	stp	xzr, xzr, [sp, #0x10]
00000000001cf6ec	str	xzr, [sp, #0x8]
00000000001cf6f0	ldp	x1, x2, [x8, #0x148]
00000000001cf6f4	sub	x8, x2, x1
00000000001cf6f8	asr	x8, x8, #3
00000000001cf6fc	mov	x9, #-0x5555555555555556
00000000001cf700	movk	x9, #0xaaab
00000000001cf704	mul	x3, x8, x9
00000000001cf708	add	x0, sp, #0x8
00000000001cf70c	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE16__init_with_sizeB8ue170006IPS3_S8_EEvT_T0_m
00000000001cf710	ldr	x2, [sp, #0x10]
00000000001cf714	sub	x1, x2, #0x48
00000000001cf718	add	x0, sp, #0x8
00000000001cf71c	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE5eraseENS_11__wrap_iterIPKS3_EESA_
00000000001cf720	ldr	x8, [x19, #0x170]
00000000001cf724	ldr	x0, [x8]
00000000001cf728	add	x20, sp, #0x8
00000000001cf72c	add	x1, sp, #0x8
00000000001cf730	bl	__ZN8CDSpline9SetPointsERKNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEE
00000000001cf734	ldr	x8, [x19, #0x178]
00000000001cf738	ldur	x8, [x8, #-0x8]
00000000001cf73c	add	x9, x8, #0x148
00000000001cf740	cmp	x20, x9
00000000001cf744	b.eq	0x1cf768
00000000001cf748	ldp	x1, x2, [x8, #0x148]
00000000001cf74c	sub	x8, x2, x1
00000000001cf750	asr	x8, x8, #3
00000000001cf754	mov	x9, #-0x5555555555555556
00000000001cf758	movk	x9, #0xaaab
; ... (truncated 51 instructions)
```

### `CDGraphictRNA::DrawShapes(CwPortBase&) const`

- **符号原名**：`__ZNK13CDGraphictRNA10DrawShapesER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：200 行

```asm
00000000001cf828	sub	sp, sp, #0xd0
00000000001cf82c	stp	d9, d8, [sp, #0x70]
00000000001cf830	stp	x26, x25, [sp, #0x80]
00000000001cf834	stp	x24, x23, [sp, #0x90]
00000000001cf838	stp	x22, x21, [sp, #0xa0]
00000000001cf83c	stp	x20, x19, [sp, #0xb0]
00000000001cf840	stp	x29, x30, [sp, #0xc0]
00000000001cf844	add	x29, sp, #0xc0
00000000001cf848	mov	x19, x1
00000000001cf84c	mov	x20, x0
00000000001cf850	ldr	x8, [x0]
00000000001cf854	ldr	x8, [x8, #0xb8]
00000000001cf858	blr	x8
00000000001cf85c	mov	x0, x20
00000000001cf860	bl	__ZNK8CDObject14GetPropBoldWidEv
00000000001cf864	ldp	x24, x8, [x20, #0x170]
00000000001cf868	cmp	x24, x8
00000000001cf86c	b.eq	0x1cfb08
00000000001cf870	fmov	d8, d0
00000000001cf874	add	x21, x20, #0x98
00000000001cf878	add	x22, x20, #0x150
00000000001cf87c	mov	w25, #0x1
00000000001cf880	fmov	d9, #2.00000000
00000000001cf884	ldr	x0, [x24]
00000000001cf888	mov	x1, x21
00000000001cf88c	bl	__ZN8CDObject15SetDrawSettingsERKNSt3__13mapI10CDXDatumID9CDVariantNS0_4lessIS2_EENS0_9allocatorINS0_4pairIKS2_S3_EEEEEE
00000000001cf890	ldr	x0, [x24]
00000000001cf894	str	w25, [sp, #0x28]
00000000001cf898	add	x1, sp, #0x28
00000000001cf89c	bl	__ZN8CDSpline11SetFillTypeERK11CDXFillType
00000000001cf8a0	ldr	x0, [x24]
00000000001cf8a4	mov	w1, #0x0
00000000001cf8a8	bl	__ZN8CDSpline9SetClosedEb
00000000001cf8ac	ldr	x23, [x24]
00000000001cf8b0	ldr	x8, [x20]
00000000001cf8b4	ldr	x8, [x8, #0x4f8]
00000000001cf8b8	mov	x0, x20
00000000001cf8bc	blr	x8
00000000001cf8c0	mov	x1, x0
00000000001cf8c4	mov	x0, x23
00000000001cf8c8	bl	__ZN8CDSpline7SetBoldEb
00000000001cf8cc	ldr	x23, [x24]
00000000001cf8d0	ldr	x8, [x20, #0x178]
00000000001cf8d4	ldur	x8, [x8, #-0x8]
00000000001cf8d8	cmp	x23, x8
00000000001cf8dc	b.eq	0x1cf99c
00000000001cf8e0	ldr	x8, [x20]
00000000001cf8e4	ldr	x8, [x8, #0x508]
00000000001cf8e8	mov	x0, x20
00000000001cf8ec	blr	x8
00000000001cf8f0	mov	x1, x0
00000000001cf8f4	mov	x0, x23
00000000001cf8f8	bl	__ZN8CDSpline9SetFilledEb
00000000001cf8fc	ldr	x23, [x24]
00000000001cf900	ldr	x8, [x20]
00000000001cf904	ldr	x8, [x8, #0x518]
00000000001cf908	mov	x0, x20
00000000001cf90c	blr	x8
00000000001cf910	mov	x1, x0
00000000001cf914	mov	x0, x23
00000000001cf918	bl	__ZN8CDSpline8SetFadedEb
00000000001cf91c	ldr	x23, [x24]
00000000001cf920	ldr	x8, [x20]
00000000001cf924	ldr	x8, [x8, #0x510]
00000000001cf928	mov	x0, x20
00000000001cf92c	blr	x8
00000000001cf930	mov	x1, x0
00000000001cf934	mov	x0, x23
00000000001cf938	bl	__ZN8CDSpline9SetShadedEb
00000000001cf93c	ldr	x23, [x24]
00000000001cf940	ldr	x8, [x20]
00000000001cf944	ldr	x9, [x8, #0x308]
00000000001cf948	add	x8, sp, #0x28
00000000001cf94c	mov	x0, x20
00000000001cf950	blr	x9
00000000001cf954	ldr	x8, [x23]
00000000001cf958	ldr	x8, [x8, #0x318]
00000000001cf95c	add	x1, sp, #0x28
00000000001cf960	mov	x0, x23
00000000001cf964	blr	x8
00000000001cf968	ldr	x23, [x24]
00000000001cf96c	ldr	x8, [x20, #0x170]
00000000001cf970	ldr	x8, [x8]
00000000001cf974	cmp	x23, x8
00000000001cf978	b.eq	0x1cfa4c
00000000001cf97c	ldr	x8, [x20]
00000000001cf980	ldr	x8, [x8, #0x500]
00000000001cf984	mov	x0, x20
00000000001cf988	blr	x8
00000000001cf98c	mov	x1, x0
00000000001cf990	mov	x0, x23
00000000001cf994	bl	__ZN8CDSpline9SetDashedEb
00000000001cf998	b	0x1cfab8
00000000001cf99c	mov	x0, x23
00000000001cf9a0	mov	w1, #0x0
00000000001cf9a4	bl	__ZN8CDSpline9SetFilledEb
00000000001cf9a8	ldr	x0, [x24]
00000000001cf9ac	mov	w1, #0x0
00000000001cf9b0	bl	__ZN8CDSpline8SetFadedEb
00000000001cf9b4	ldr	x0, [x24]
00000000001cf9b8	mov	w1, #0x0
00000000001cf9bc	bl	__ZN8CDSpline9SetShadedEb
00000000001cf9c0	ldr	x0, [x24]
00000000001cf9c4	mov	w1, #0x0
00000000001cf9c8	bl	__ZN8CDSpline9SetDashedEb
00000000001cf9cc	ldr	x23, [x24]
00000000001cf9d0	add	x0, sp, #0x28
00000000001cf9d4	mov	w1, #0x2
00000000001cf9d8	bl	__ZN7CDColorC1E11ColorMethod
00000000001cf9dc	ldr	x8, [x23]
00000000001cf9e0	ldr	x8, [x8, #0x318]
00000000001cf9e4	add	x1, sp, #0x28
00000000001cf9e8	mov	x0, x23
00000000001cf9ec	blr	x8
00000000001cf9f0	ldr	x23, [x24]
00000000001cf9f4	add	x0, sp, #0x28
00000000001cf9f8	fmov	d0, d8
00000000001cf9fc	bl	__ZN9CDVariantC1Ed
00000000001cfa00	ldr	x8, [x23]
00000000001cfa04	ldr	x8, [x8, #0x58]
00000000001cfa08	add	x2, sp, #0x28
00000000001cfa0c	mov	x0, x23
00000000001cfa10	mov	w1, #0x807
00000000001cfa14	blr	x8
00000000001cfa18	add	x0, sp, #0x28
00000000001cfa1c	bl	__ZN9CDVariantD1Ev
00000000001cfa20	ldr	x23, [x24]
00000000001cfa24	add	x0, sp, #0x28
00000000001cfa28	fmov	d0, d8
00000000001cfa2c	bl	__ZN9CDVariantC1Ed
00000000001cfa30	ldr	x8, [x23]
00000000001cfa34	ldr	x8, [x8, #0x58]
00000000001cfa38	add	x2, sp, #0x28
00000000001cfa3c	mov	x0, x23
00000000001cfa40	mov	w1, #0x806
00000000001cfa44	blr	x8
00000000001cfa48	b	0x1cfab0
00000000001cfa4c	mov	x0, x20
00000000001cfa50	bl	__ZNK8CDObject14GetPropLineWidEv
00000000001cfa54	fmadd	d0, d0, d9, d8
00000000001cfa58	add	x0, sp, #0x28
00000000001cfa5c	bl	__ZN9CDVariantC1Ed
00000000001cfa60	ldr	x8, [x23]
00000000001cfa64	ldr	x8, [x8, #0x58]
00000000001cfa68	add	x2, sp, #0x28
00000000001cfa6c	mov	x0, x23
00000000001cfa70	mov	w1, #0x807
00000000001cfa74	blr	x8
00000000001cfa78	add	x0, sp, #0x28
00000000001cfa7c	bl	__ZN9CDVariantD1Ev
00000000001cfa80	ldr	x23, [x24]
00000000001cfa84	mov	x0, x20
00000000001cfa88	bl	__ZNK8CDObject14GetPropBoldWidEv
00000000001cfa8c	fmadd	d0, d0, d9, d8
00000000001cfa90	add	x0, sp, #0x28
00000000001cfa94	bl	__ZN9CDVariantC1Ed
00000000001cfa98	ldr	x8, [x23]
00000000001cfa9c	ldr	x8, [x8, #0x58]
00000000001cfaa0	add	x2, sp, #0x28
00000000001cfaa4	mov	x0, x23
00000000001cfaa8	mov	w1, #0x806
00000000001cfaac	blr	x8
00000000001cfab0	add	x0, sp, #0x28
00000000001cfab4	bl	__ZN9CDVariantD1Ev
00000000001cfab8	ldr	x0, [x24]
00000000001cfabc	ldr	x8, [x0]
00000000001cfac0	ldr	x8, [x8, #0x240]
00000000001cfac4	mov	x1, x19
00000000001cfac8	blr	x8
00000000001cfacc	ldr	x0, [x24], #0x8
00000000001cfad0	ldr	x8, [x0]
00000000001cfad4	ldr	x9, [x8, #0x1d0]
00000000001cfad8	add	x8, sp, #0x8
00000000001cfadc	blr	x9
00000000001cfae0	add	x8, sp, #0x28
00000000001cfae4	add	x1, sp, #0x8
00000000001cfae8	mov	x0, x22
00000000001cfaec	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
00000000001cfaf0	ldur	q0, [sp, #0x28]
00000000001cfaf4	ldur	q1, [sp, #0x38]
00000000001cfaf8	stp	q0, q1, [x22]
00000000001cfafc	ldr	x8, [x20, #0x178]
00000000001cfb00	cmp	x24, x8
00000000001cfb04	b.ne	0x1cf884
00000000001cfb08	ldp	x29, x30, [sp, #0xc0]
00000000001cfb0c	ldp	x20, x19, [sp, #0xb0]
00000000001cfb10	ldp	x22, x21, [sp, #0xa0]
00000000001cfb14	ldp	x24, x23, [sp, #0x90]
00000000001cfb18	ldp	x26, x25, [sp, #0x80]
00000000001cfb1c	ldp	d9, d8, [sp, #0x70]
00000000001cfb20	add	sp, sp, #0xd0
00000000001cfb24	ret
00000000001cfb28	b	0x1cfb34
00000000001cfb2c	b	0x1cfb34
00000000001cfb30	b	0x1cfb34
00000000001cfb34	mov	x19, x0
00000000001cfb38	add	x0, sp, #0x28
00000000001cfb3c	bl	__ZN9CDVariantD1Ev
00000000001cfb40	mov	x0, x19
00000000001cfb44	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGraphictRNA::CDGraphictRNA(Page const*, CDXBioShapeType)`

- **符号原名**：`__ZN13CDGraphictRNAC2EPK4Page15CDXBioShapeType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：34 行

```asm
00000000001cf2e8	stp	x20, x19, [sp, #-0x20]!
00000000001cf2ec	stp	x29, x30, [sp, #0x10]
00000000001cf2f0	add	x29, sp, #0x10
00000000001cf2f4	mov	x19, x0
00000000001cf2f8	bl	__ZN10CDBioShapeC2EPK4Page15CDXBioShapeType
00000000001cf2fc	adrp	x8, 1213 ; 0x68c000
00000000001cf300	add	x8, x8, #0xf38
00000000001cf304	str	x8, [x0]
00000000001cf308	mov	w1, #0x0
00000000001cf30c	bl	__ZN9CDGraphic8SetFadedEb
00000000001cf310	ldr	x8, [x19]
00000000001cf314	ldr	x8, [x8, #0x560]
00000000001cf318	mov	x0, x19
00000000001cf31c	mov	w1, #0x0
00000000001cf320	blr	x8
00000000001cf324	ldr	x8, [x19]
00000000001cf328	ldr	x8, [x8, #0x558]
00000000001cf32c	mov	x0, x19
00000000001cf330	mov	w1, #0x0
00000000001cf334	blr	x8
00000000001cf338	ldr	x8, [x19]
00000000001cf33c	ldr	x8, [x8, #0x580]
00000000001cf340	mov	x0, x19
00000000001cf344	mov	w1, #0x0
00000000001cf348	blr	x8
00000000001cf34c	mov	x0, x19
00000000001cf350	ldp	x29, x30, [sp, #0x10]
00000000001cf354	ldp	x20, x19, [sp], #0x20
00000000001cf358	ret
00000000001cf35c	mov	x20, x0
00000000001cf360	mov	x0, x19
00000000001cf364	bl	__ZN14CDBioShapeBaseD2Ev
00000000001cf368	mov	x0, x20
00000000001cf36c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDGraphictRNA::~CDGraphictRNA()`

- **符号原名**：`__ZN13CDGraphictRNAD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000001d5b30	stp	x29, x30, [sp, #-0x10]!
00000000001d5b34	mov	x29, sp
00000000001d5b38	bl	__ZN14CDBioShapeBaseD2Ev
00000000001d5b3c	ldp	x29, x30, [sp], #0x10
00000000001d5b40	b	0x5759a4 ; symbol stub for: __ZdlPv
```


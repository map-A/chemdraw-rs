# 类反汇编规范：`UndoSplineType`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoSplineType::UndoSplineType(CDSpline*)` | 42 | Complex |
| `UndoSplineType::UndoSplineType(CDSpline*)` | 1 | Trivial/Inline |
| `UndoSplineType::Perform()` | 95 | Complex |
| `UndoSplineType::~UndoSplineType()` | 1 | Trivial/Inline |
| `UndoSplineType::~UndoSplineType()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoSplineType::Perform()`

- **符号原名**：`__ZN14UndoSplineType7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：95 行

```asm
000000000009a7a0	stp	x20, x19, [sp, #-0x20]!
000000000009a7a4	stp	x29, x30, [sp, #0x10]
000000000009a7a8	add	x29, sp, #0x10
000000000009a7ac	mov	x19, x0
000000000009a7b0	ldr	x0, [x0, #0x18]
000000000009a7b4	cbz	x0, 0x9a910
000000000009a7b8	ldrb	w8, [x0, #0x38]
000000000009a7bc	cbnz	w8, 0x9a910
000000000009a7c0	ldrb	w1, [x19, #0x58]
000000000009a7c4	bl	__ZN8CDSpline7SetBoldEb
000000000009a7c8	ldr	x0, [x19, #0x18]
000000000009a7cc	ldrb	w1, [x19, #0x59]
000000000009a7d0	bl	__ZN8CDSpline9SetDashedEb
000000000009a7d4	ldr	x0, [x19, #0x18]
000000000009a7d8	ldrb	w1, [x19, #0x5a]
000000000009a7dc	bl	__ZN8CDSpline9SetFilledEb
000000000009a7e0	ldr	x0, [x19, #0x18]
000000000009a7e4	ldrb	w1, [x19, #0x64]
000000000009a7e8	bl	__ZN8CDSpline11SetShadowedEb
000000000009a7ec	ldr	x0, [x19, #0x18]
000000000009a7f0	ldrb	w1, [x19, #0x5b]
000000000009a7f4	bl	__ZN8CDSpline9SetShadedEb
000000000009a7f8	ldr	x0, [x19, #0x18]
000000000009a7fc	ldrb	w1, [x19, #0x5c]
000000000009a800	bl	__ZN8CDSpline9SetClosedEb
000000000009a804	ldr	x0, [x19, #0x18]
000000000009a808	ldr	d0, [x19, #0x48]
000000000009a80c	bl	__ZN8CDSpline10SetSpacingEd
000000000009a810	ldr	x0, [x19, #0x18]
000000000009a814	ldr	d0, [x19, #0x50]
000000000009a818	fcvtzs	w1, d0
000000000009a81c	bl	__ZN8CDSpline14SetFadePercentEi
000000000009a820	ldr	x0, [x19, #0x18]
000000000009a824	add	x1, x19, #0x60
000000000009a828	bl	__ZN8CDSpline11SetFillTypeERK11CDXFillType
000000000009a82c	ldr	x0, [x19, #0x18]
000000000009a830	ldr	w1, [x19, #0x20]
000000000009a834	bl	__ZN8CDSpline22SetHeadPositionAtStartE20CDXArrowHeadPosition
000000000009a838	ldr	x0, [x19, #0x18]
000000000009a83c	ldr	w1, [x19, #0x24]
000000000009a840	bl	__ZN8CDSpline20SetHeadPositionAtEndE20CDXArrowHeadPosition
000000000009a844	ldr	x0, [x19, #0x18]
000000000009a848	bl	__ZNK8CDSpline20IsPagesCurrentSplineEv
000000000009a84c	cbz	w0, 0x9a910
000000000009a850	ldrb	w8, [x19, #0x58]
000000000009a854	adrp	x9, 1589 ; 0x6cf000
000000000009a858	strb	w8, [x9, #0xdd8]
000000000009a85c	ldrb	w8, [x19, #0x59]
000000000009a860	adrp	x9, 1589 ; 0x6cf000
000000000009a864	strb	w8, [x9, #0xdd9]
000000000009a868	ldrb	w9, [x19, #0x5a]
000000000009a86c	adrp	x8, 1589 ; 0x6cf000
000000000009a870	strb	w9, [x8, #0xde0]
000000000009a874	ldrb	w10, [x19, #0x5b]
000000000009a878	adrp	x9, 1589 ; 0x6cf000
000000000009a87c	strb	w10, [x9, #0xde1]
000000000009a880	cbz	w10, 0x9a888
000000000009a884	strb	wzr, [x8, #0xde0]
000000000009a888	ldrb	w10, [x19, #0x5c]
000000000009a88c	adrp	x11, 1589 ; 0x6cf000
000000000009a890	strb	w10, [x11, #0xdda]
000000000009a894	ldrb	w10, [x19, #0x64]
000000000009a898	adrp	x11, 1589 ; 0x6cf000
000000000009a89c	strb	w10, [x11, #0xdde]
000000000009a8a0	ldp	d0, d1, [x19, #0x48]
000000000009a8a4	fcmp	d0, #0.0
000000000009a8a8	cset	w10, ne
000000000009a8ac	adrp	x11, 1589 ; 0x6cf000
000000000009a8b0	strb	w10, [x11, #0xddb]
000000000009a8b4	mov	x10, #0x4059000000000000
000000000009a8b8	fmov	d0, x10
000000000009a8bc	fcmp	d1, d0
000000000009a8c0	cset	w10, ne
000000000009a8c4	adrp	x11, 1589 ; 0x6cf000
000000000009a8c8	strb	w10, [x11, #0xddf]
000000000009a8cc	b.eq	0x9a8d8
000000000009a8d0	strb	wzr, [x8, #0xde0]
000000000009a8d4	strb	wzr, [x9, #0xde1]
000000000009a8d8	ldp	w8, w9, [x19, #0x20]
000000000009a8dc	adrp	x10, 1584 ; 0x6ca000
000000000009a8e0	str	w8, [x10, #0xf58]
000000000009a8e4	adrp	x8, 1584 ; 0x6ca000
000000000009a8e8	str	w9, [x8, #0xf5c]
000000000009a8ec	ldr	w8, [x19, #0x60]
000000000009a8f0	cmp	w8, #0x8
000000000009a8f4	cset	w9, eq
000000000009a8f8	adrp	x10, 1589 ; 0x6cf000
000000000009a8fc	strb	w9, [x10, #0xddc]
000000000009a900	cmp	w8, #0x10
000000000009a904	cset	w8, eq
000000000009a908	adrp	x9, 1589 ; 0x6cf000
000000000009a90c	strb	w8, [x9, #0xddd]
000000000009a910	ldp	x29, x30, [sp, #0x10]
000000000009a914	ldp	x20, x19, [sp], #0x20
000000000009a918	ret
```

### `UndoSplineType::UndoSplineType(CDSpline*)`

- **符号原名**：`__ZN14UndoSplineTypeC2EP8CDSpline`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：42 行

```asm
000000000009a6f4	stp	x20, x19, [sp, #-0x20]!
000000000009a6f8	stp	x29, x30, [sp, #0x10]
000000000009a6fc	add	x29, sp, #0x10
000000000009a700	mov	x19, x1
000000000009a704	ldr	x8, [x1, #0x70]
000000000009a708	ldr	x1, [x8, #0x8]
000000000009a70c	mov	w2, #0xd9
000000000009a710	bl	__ZN11UndoCommandC2EP11DocumentMaci
000000000009a714	adrp	x8, 1510 ; 0x680000
000000000009a718	add	x8, x8, #0x308
000000000009a71c	str	x8, [x0]
000000000009a720	str	x19, [x0, #0x18]
000000000009a724	ldur	d0, [x19, #0xf4]
000000000009a728	str	d0, [x0, #0x20]
000000000009a72c	ldr	w8, [x19, #0xfc]
000000000009a730	str	w8, [x0, #0x28]
000000000009a734	ldr	q0, [x19, #0x100]
000000000009a738	str	q0, [x0, #0x30]
000000000009a73c	ldp	d0, d1, [x19, #0x110]
000000000009a740	stp	d0, d1, [x0, #0x40]
000000000009a744	ldr	d0, [x19, #0x198]
000000000009a748	str	d0, [x0, #0x50]
000000000009a74c	ldrb	w8, [x19, #0x128]
000000000009a750	strb	w8, [x0, #0x58]
000000000009a754	ldrb	w8, [x19, #0x129]
000000000009a758	fcmp	d1, #0.0
000000000009a75c	ccmp	w8, #0x0, #0x4, eq
000000000009a760	cset	w8, ne
000000000009a764	strb	w8, [x0, #0x59]
000000000009a768	ldrb	w8, [x19, #0x12a]
000000000009a76c	strb	w8, [x0, #0x5a]
000000000009a770	ldrb	w8, [x19, #0x12b]
000000000009a774	strb	w8, [x0, #0x5b]
000000000009a778	ldrb	w8, [x19, #0x12c]
000000000009a77c	strb	w8, [x0, #0x5c]
000000000009a780	ldr	w8, [x19, #0xf0]
000000000009a784	str	w8, [x0, #0x60]
000000000009a788	ldrb	w8, [x19, #0x12d]
000000000009a78c	strb	w8, [x0, #0x64]
000000000009a790	ldp	x29, x30, [sp, #0x10]
000000000009a794	ldp	x20, x19, [sp], #0x20
000000000009a798	ret
```

### `UndoSplineType::~UndoSplineType()`

- **符号原名**：`__ZN14UndoSplineTypeD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000009b120	stp	x29, x30, [sp, #-0x10]!
000000000009b124	mov	x29, sp
000000000009b128	bl	__ZN11UndoCommandD2Ev
000000000009b12c	ldp	x29, x30, [sp], #0x10
000000000009b130	b	0x5759a4 ; symbol stub for: __ZdlPv
```


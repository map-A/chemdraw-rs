# 类反汇编规范：`HitBoxHighlighter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `HitBoxHighlighter::Fill(cs::RectTemplate<double> const&) const` | 54 | Complex |
| `HitBoxHighlighter::Frame(cs::RectTemplate<double> const&) const` | 58 | Complex |
| `HitBoxHighlighter::Fill(std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&) const` | 27 | Medium |
| `HitBoxHighlighter::Frame(CwPoly const&) const` | 46 | Complex |
| `HitBoxHighlighter::~HitBoxHighlighter()` | 1 | Trivial/Inline |
| `HitBoxHighlighter::~HitBoxHighlighter()` | 5 | Medium |
| `HitBoxHighlighter::GetFrameOutset() const` | 3 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `HitBoxHighlighter::Frame(cs::RectTemplate<double> const&) const`

- **符号原名**：`__ZNK17HitBoxHighlighter5FrameERKN2cs12RectTemplateIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：58 行

```asm
000000000048a7f4	sub	sp, sp, #0x140
000000000048a7f8	stp	x28, x27, [sp, #0x110]
000000000048a7fc	stp	x20, x19, [sp, #0x120]
000000000048a800	stp	x29, x30, [sp, #0x130]
000000000048a804	add	x29, sp, #0x130
000000000048a808	mov	x19, x0
000000000048a80c	sub	x20, x29, #0x40
000000000048a810	ldp	q0, q1, [x1]
000000000048a814	stp	q0, q1, [x20]
000000000048a818	ldr	x8, [x0]
000000000048a81c	ldr	x8, [x8, #0x18]
000000000048a820	blr	x8
000000000048a824	mov	x1, x0
000000000048a828	sub	x0, x29, #0x40
000000000048a82c	bl	__Z23EnforceMinimumLassoSizeRN2cs12RectTemplateIdEEPK8DocScale
000000000048a830	ldr	x8, [x19]
000000000048a834	ldr	x8, [x8, #0xb8]
000000000048a838	mov	x0, x19
000000000048a83c	blr	x8
000000000048a840	scvtf	d0, w0
000000000048a844	dup.2d	v0, v0[0]
000000000048a848	ldp	q1, q2, [x20]
000000000048a84c	fsub.2d	v1, v1, v0
000000000048a850	fadd.2d	v0, v2, v0
000000000048a854	stp	q1, q0, [x20]
000000000048a858	ldr	x8, [x19]
000000000048a85c	ldr	x8, [x8, #0x18]
000000000048a860	mov	x0, x19
000000000048a864	blr	x8
000000000048a868	cbz	x0, 0x48a8b4
000000000048a86c	ldr	x8, [x19]
000000000048a870	ldr	x8, [x8, #0x40]
000000000048a874	mov	x0, x19
000000000048a878	blr	x8
000000000048a87c	mov	x3, x0
000000000048a880	add	x0, sp, #0x8
000000000048a884	sub	x1, x29, #0x40
000000000048a888	movi	d0, #0000000000000000
000000000048a88c	mov	w2, #0x0
000000000048a890	mov	w4, #0x0
000000000048a894	bl	__ZN16GraphicPrimitiveC1ERKN2cs12RectTemplateIdEENS_18PrimitiveOperationEiNS_13PrimitiveTypeEd
000000000048a898	ldr	x8, [x19]
000000000048a89c	ldr	x8, [x8, #0x98]
000000000048a8a0	add	x1, sp, #0x8
000000000048a8a4	mov	x0, x19
000000000048a8a8	blr	x8
000000000048a8ac	add	x0, sp, #0x8
000000000048a8b0	bl	__ZN16GraphicPrimitiveD2Ev
000000000048a8b4	ldp	x29, x30, [sp, #0x130]
000000000048a8b8	ldp	x20, x19, [sp, #0x120]
000000000048a8bc	ldp	x28, x27, [sp, #0x110]
000000000048a8c0	add	sp, sp, #0x140
000000000048a8c4	ret
000000000048a8c8	mov	x19, x0
000000000048a8cc	add	x0, sp, #0x8
000000000048a8d0	bl	__ZN16GraphicPrimitiveD2Ev
000000000048a8d4	mov	x0, x19
000000000048a8d8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HitBoxHighlighter::Fill(cs::RectTemplate<double> const&) const`

- **符号原名**：`__ZNK17HitBoxHighlighter4FillERKN2cs12RectTemplateIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：54 行

```asm
000000000048a71c	sub	sp, sp, #0x140
000000000048a720	stp	x28, x27, [sp, #0x110]
000000000048a724	stp	x20, x19, [sp, #0x120]
000000000048a728	stp	x29, x30, [sp, #0x130]
000000000048a72c	add	x29, sp, #0x130
000000000048a730	mov	x19, x0
000000000048a734	sub	x20, x29, #0x40
000000000048a738	ldp	q0, q1, [x1]
000000000048a73c	stp	q0, q1, [x20]
000000000048a740	ldr	x8, [x0]
000000000048a744	ldr	x8, [x8, #0x18]
000000000048a748	blr	x8
000000000048a74c	mov	x1, x0
000000000048a750	sub	x0, x29, #0x40
000000000048a754	bl	__Z23EnforceMinimumLassoSizeRN2cs12RectTemplateIdEEPK8DocScale
000000000048a758	ldr	x8, [x19]
000000000048a75c	ldr	x8, [x8, #0xb8]
000000000048a760	mov	x0, x19
000000000048a764	blr	x8
000000000048a768	scvtf	d0, w0
000000000048a76c	dup.2d	v0, v0[0]
000000000048a770	ldp	q1, q2, [x20]
000000000048a774	fsub.2d	v1, v1, v0
000000000048a778	fadd.2d	v0, v2, v0
000000000048a77c	stp	q1, q0, [x20]
000000000048a780	ldr	x8, [x19]
000000000048a784	ldr	x8, [x8, #0x18]
000000000048a788	mov	x0, x19
000000000048a78c	blr	x8
000000000048a790	cbz	x0, 0x48a7cc
000000000048a794	add	x0, sp, #0x8
000000000048a798	sub	x1, x29, #0x40
000000000048a79c	movi	d0, #0000000000000000
000000000048a7a0	mov	w2, #0x1
000000000048a7a4	mov	w3, #0x1
000000000048a7a8	mov	w4, #0x0
000000000048a7ac	bl	__ZN16GraphicPrimitiveC1ERKN2cs12RectTemplateIdEENS_18PrimitiveOperationEiNS_13PrimitiveTypeEd
000000000048a7b0	ldr	x8, [x19]
000000000048a7b4	ldr	x8, [x8, #0x98]
000000000048a7b8	add	x1, sp, #0x8
000000000048a7bc	mov	x0, x19
000000000048a7c0	blr	x8
000000000048a7c4	add	x0, sp, #0x8
000000000048a7c8	bl	__ZN16GraphicPrimitiveD2Ev
000000000048a7cc	ldp	x29, x30, [sp, #0x130]
000000000048a7d0	ldp	x20, x19, [sp, #0x120]
000000000048a7d4	ldp	x28, x27, [sp, #0x110]
000000000048a7d8	add	sp, sp, #0x140
000000000048a7dc	ret
000000000048a7e0	mov	x19, x0
000000000048a7e4	add	x0, sp, #0x8
000000000048a7e8	bl	__ZN16GraphicPrimitiveD2Ev
000000000048a7ec	mov	x0, x19
000000000048a7f0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HitBoxHighlighter::Frame(CwPoly const&) const`

- **符号原名**：`__ZNK17HitBoxHighlighter5FrameERK6CwPoly`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：46 行

```asm
000000000048a948	sub	sp, sp, #0x40
000000000048a94c	stp	x20, x19, [sp, #0x20]
000000000048a950	stp	x29, x30, [sp, #0x30]
000000000048a954	add	x29, sp, #0x30
000000000048a958	mov	x20, x1
000000000048a95c	mov	x19, x0
000000000048a960	stp	xzr, xzr, [sp]
000000000048a964	str	xzr, [sp, #0x10]
000000000048a968	ldr	x1, [x1]
000000000048a96c	ldr	x2, [x20, #0x8]
000000000048a970	sub	x8, x2, x1
000000000048a974	asr	x8, x8, #3
000000000048a978	mov	x9, #-0x5555555555555556
000000000048a97c	movk	x9, #0xaaab
000000000048a980	mul	x3, x8, x9
000000000048a984	mov	x0, sp
000000000048a988	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE16__init_with_sizeB8ue170006IPS3_S8_EEvT_T0_m
000000000048a98c	ldr	x8, [x20, #0x18]
000000000048a990	str	x8, [sp, #0x18]
000000000048a994	ldr	x8, [x19]
000000000048a998	ldr	x8, [x8, #0x40]
000000000048a99c	mov	x0, x19
000000000048a9a0	blr	x8
000000000048a9a4	mov	x1, x0
000000000048a9a8	mov	x0, sp
000000000048a9ac	mov	x2, x1
000000000048a9b0	bl	__ZN6CwPoly7InflateEii
000000000048a9b4	mov	x1, sp
000000000048a9b8	mov	x0, x19
000000000048a9bc	bl	__ZNK17ObjectHighlighter5FrameERKNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEE
000000000048a9c0	ldr	x0, [sp]
000000000048a9c4	cbz	x0, 0x48a9d0
000000000048a9c8	str	x0, [sp, #0x8]
000000000048a9cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000048a9d0	ldp	x29, x30, [sp, #0x30]
000000000048a9d4	ldp	x20, x19, [sp, #0x20]
000000000048a9d8	add	sp, sp, #0x40
000000000048a9dc	ret
000000000048a9e0	b	0x48a9e4
000000000048a9e4	mov	x19, x0
000000000048a9e8	ldr	x0, [sp]
000000000048a9ec	cbz	x0, 0x48a9f8
000000000048a9f0	str	x0, [sp, #0x8]
000000000048a9f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000048a9f8	mov	x0, x19
000000000048a9fc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HitBoxHighlighter::Fill(std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&) const`

- **符号原名**：`__ZNK17HitBoxHighlighter4FillERKNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
000000000048a8dc	sub	sp, sp, #0x110
000000000048a8e0	stp	x20, x19, [sp, #0xf0]
000000000048a8e4	stp	x29, x30, [sp, #0x100]
000000000048a8e8	add	x29, sp, #0x100
000000000048a8ec	mov	x19, x0
000000000048a8f0	add	x0, sp, #0x8
000000000048a8f4	mov	w2, #0x1
000000000048a8f8	mov	w3, #0x1
000000000048a8fc	mov	w4, #0x3
000000000048a900	mov	w5, #0x1
000000000048a904	bl	__ZN16GraphicPrimitiveC1ERKNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEENS_18PrimitiveOperationEiNS_13PrimitiveTypeEb
000000000048a908	ldr	x8, [x19]
000000000048a90c	ldr	x8, [x8, #0x98]
000000000048a910	add	x1, sp, #0x8
000000000048a914	mov	x0, x19
000000000048a918	blr	x8
000000000048a91c	add	x0, sp, #0x8
000000000048a920	bl	__ZN16GraphicPrimitiveD2Ev
000000000048a924	ldp	x29, x30, [sp, #0x100]
000000000048a928	ldp	x20, x19, [sp, #0xf0]
000000000048a92c	add	sp, sp, #0x110
000000000048a930	ret
000000000048a934	mov	x19, x0
000000000048a938	add	x0, sp, #0x8
000000000048a93c	bl	__ZN16GraphicPrimitiveD2Ev
000000000048a940	mov	x0, x19
000000000048a944	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HitBoxHighlighter::~HitBoxHighlighter()`

- **符号原名**：`__ZN17HitBoxHighlighterD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000048b040	stp	x29, x30, [sp, #-0x10]!
000000000048b044	mov	x29, sp
000000000048b048	bl	__ZN17ObjectHighlighterD2Ev
000000000048b04c	ldp	x29, x30, [sp], #0x10
000000000048b050	b	0x5759a4 ; symbol stub for: __ZdlPv
```


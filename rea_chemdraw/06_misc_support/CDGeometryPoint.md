# 类反汇编规范：`CDGeometryPoint`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDGeometryPoint::GetOwnBounds() const` | 35 | Complex |
| `CDGeometryPoint::Near(cs::PointTemplate3D<double> const&) const` | 25 | Medium |
| `CDGeometryPoint::HighlightObject(ObjectHighlighterBase const&) const` | 14 | Medium |
| `CDGeometryPoint::DrawGraphic(CwPortBase&) const` | 79 | Complex |
| `CDGeometryPoint::GetPos() const` | 6 | Medium |
| `CDGeometryPoint::MinBasisObjects() const` | 2 | Trivial/Inline |
| `CDGeometryPoint::~CDGeometryPoint()` | 1 | Trivial/Inline |
| `CDGeometryPoint::~CDGeometryPoint()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDGeometryPoint::DrawGraphic(CwPortBase&) const`

- **符号原名**：`__ZNK15CDGeometryPoint11DrawGraphicER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：79 行

```asm
00000000001da2fc	sub	sp, sp, #0x50
00000000001da300	stp	d11, d10, [sp, #0x10]
00000000001da304	stp	d9, d8, [sp, #0x20]
00000000001da308	stp	x20, x19, [sp, #0x30]
00000000001da30c	stp	x29, x30, [sp, #0x40]
00000000001da310	add	x29, sp, #0x40
00000000001da314	mov	x19, x1
00000000001da318	mov	x20, x0
00000000001da31c	ldr	x8, [x0]
00000000001da320	ldr	x8, [x8, #0xb8]
00000000001da324	blr	x8
00000000001da328	mov	x0, x20
00000000001da32c	bl	__ZNK8CDObject14GetPropLineWidEv
00000000001da330	fmov	d8, d0
00000000001da334	ldr	x8, [x20]
00000000001da338	ldr	x9, [x8, #0x308]
00000000001da33c	mov	x8, sp
00000000001da340	mov	x0, x20
00000000001da344	blr	x9
00000000001da348	ldrb	w2, [x20, #0x3b]
00000000001da34c	mov	x1, sp
00000000001da350	mov	x0, x19
00000000001da354	bl	__ZN10CwPortBase14ChoosePenColorERK7CDColorb
00000000001da358	movi	d1, #0000000000000000
00000000001da35c	fmov	d2, #1.00000000
00000000001da360	mov	x0, x19
00000000001da364	fmov	d0, d8
00000000001da368	bl	__Z9MyPenSizeR10CwPortBaseddd
00000000001da36c	fmov	d9, #-5.00000000
00000000001da370	ldp	d0, d1, [x20, #0x118]
00000000001da374	fmadd	d0, d8, d9, d0
00000000001da378	ldr	x8, [x19]
00000000001da37c	ldr	x8, [x8, #0x258]
00000000001da380	mov	x0, x19
00000000001da384	blr	x8
00000000001da388	fmov	d10, #5.00000000
00000000001da38c	ldp	d0, d1, [x20, #0x118]
00000000001da390	fmadd	d0, d8, d10, d0
00000000001da394	ldr	x8, [x19]
00000000001da398	ldr	x8, [x8, #0x268]
00000000001da39c	mov	x0, x19
00000000001da3a0	blr	x8
00000000001da3a4	ldp	d0, d1, [x20, #0x118]
00000000001da3a8	fmadd	d1, d8, d9, d1
00000000001da3ac	ldr	x8, [x19]
00000000001da3b0	ldr	x8, [x8, #0x258]
00000000001da3b4	mov	x0, x19
00000000001da3b8	blr	x8
00000000001da3bc	ldp	d0, d1, [x20, #0x118]
00000000001da3c0	fmadd	d1, d8, d10, d1
00000000001da3c4	ldr	x8, [x19]
00000000001da3c8	ldr	x8, [x8, #0x268]
00000000001da3cc	mov	x0, x19
00000000001da3d0	blr	x8
00000000001da3d4	fmul	d8, d8, d10
00000000001da3d8	adrp	x8, 950 ; 0x590000
00000000001da3dc	ldr	d9, [x8, #0x290]
00000000001da3e0	ldp	d0, d1, [x20, #0x118]
00000000001da3e4	fmadd	d0, d8, d9, d0
00000000001da3e8	mov	x8, #0x3fdfffffffffffff
00000000001da3ec	fmov	d10, x8
00000000001da3f0	fmsub	d1, d8, d10, d1
00000000001da3f4	ldr	x8, [x19]
00000000001da3f8	ldr	x8, [x8, #0x258]
00000000001da3fc	mov	x0, x19
00000000001da400	blr	x8
00000000001da404	ldp	d0, d1, [x20, #0x118]
00000000001da408	fmsub	d0, d8, d9, d0
00000000001da40c	fmadd	d1, d8, d10, d1
00000000001da410	ldr	x8, [x19]
00000000001da414	ldr	x8, [x8, #0x268]
00000000001da418	mov	x0, x19
00000000001da41c	blr	x8
00000000001da420	ldp	x29, x30, [sp, #0x40]
00000000001da424	ldp	x20, x19, [sp, #0x30]
00000000001da428	ldp	d9, d8, [sp, #0x20]
00000000001da42c	ldp	d11, d10, [sp, #0x10]
00000000001da430	add	sp, sp, #0x50
00000000001da434	ret
```

### `CDGeometryPoint::GetOwnBounds() const`

- **符号原名**：`__ZNK15CDGeometryPoint12GetOwnBoundsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：35 行

```asm
00000000001da1d4	stp	d9, d8, [sp, #-0x40]!
00000000001da1d8	stp	x22, x21, [sp, #0x10]
00000000001da1dc	stp	x20, x19, [sp, #0x20]
00000000001da1e0	stp	x29, x30, [sp, #0x30]
00000000001da1e4	add	x29, sp, #0x30
00000000001da1e8	mov	x20, x0
00000000001da1ec	mov	x19, x8
00000000001da1f0	ldp	x9, x8, [x0, #0x100]
00000000001da1f4	sub	x21, x8, x9
00000000001da1f8	ldr	x8, [x0]
00000000001da1fc	ldr	x8, [x8, #0x458]
00000000001da200	blr	x8
00000000001da204	sxtw	x8, w0
00000000001da208	cmp	x8, x21, asr #3
00000000001da20c	b.hi	0x1da220
00000000001da210	ldr	x8, [x20]
00000000001da214	ldr	x8, [x8, #0xb8]
00000000001da218	mov	x0, x20
00000000001da21c	blr	x8
00000000001da220	ldp	d8, d9, [x20, #0x118]
00000000001da224	mov	x0, x20
00000000001da228	bl	__ZNK8CDObject14GetPropLineWidEv
00000000001da22c	fmov	d1, #5.00000000
00000000001da230	fmul	d0, d0, d1
00000000001da234	fsub	d1, d8, d0
00000000001da238	fsub	d2, d9, d0
00000000001da23c	fadd	d3, d8, d0
00000000001da240	stp	d2, d1, [x19]
00000000001da244	fadd	d0, d9, d0
00000000001da248	stp	d0, d3, [x19, #0x10]
00000000001da24c	ldp	x29, x30, [sp, #0x30]
00000000001da250	ldp	x20, x19, [sp, #0x20]
00000000001da254	ldp	x22, x21, [sp, #0x10]
00000000001da258	ldp	d9, d8, [sp], #0x40
00000000001da25c	ret
```

### `CDGeometryPoint::Near(cs::PointTemplate3D<double> const&) const`

- **符号原名**：`__ZNK15CDGeometryPoint4NearERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
00000000001da260	stp	d9, d8, [sp, #-0x30]!
00000000001da264	stp	x20, x19, [sp, #0x10]
00000000001da268	stp	x29, x30, [sp, #0x20]
00000000001da26c	add	x29, sp, #0x20
00000000001da270	mov	x20, x1
00000000001da274	mov	x19, x0
00000000001da278	ldr	d0, [x0, #0x118]
00000000001da27c	ldr	d1, [x1]
00000000001da280	fabd	d8, d0, d1
00000000001da284	bl	__ZNK8CDObject18GetInternToleranceEv
00000000001da288	fcmp	d8, d0
00000000001da28c	b.ls	0x1da298
00000000001da290	mov	w0, #0x0
00000000001da294	b	0x1da2b4
00000000001da298	ldr	d0, [x19, #0x120]
00000000001da29c	ldr	d1, [x20, #0x8]
00000000001da2a0	fabd	d8, d0, d1
00000000001da2a4	mov	x0, x19
00000000001da2a8	bl	__ZNK8CDObject18GetInternToleranceEv
00000000001da2ac	fcmp	d8, d0
00000000001da2b0	cset	w0, ls
00000000001da2b4	ldp	x29, x30, [sp, #0x20]
00000000001da2b8	ldp	x20, x19, [sp, #0x10]
00000000001da2bc	ldp	d9, d8, [sp], #0x30
00000000001da2c0	ret
```

### `CDGeometryPoint::HighlightObject(ObjectHighlighterBase const&) const`

- **符号原名**：`__ZNK15CDGeometryPoint15HighlightObjectERK21ObjectHighlighterBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
00000000001da2c4	sub	sp, sp, #0x30
00000000001da2c8	stp	x29, x30, [sp, #0x20]
00000000001da2cc	add	x29, sp, #0x20
00000000001da2d0	mov	x9, x1
00000000001da2d4	add	x1, x0, #0x118
00000000001da2d8	ldr	x8, [x9]
00000000001da2dc	ldr	x10, [x8, #0x28]
00000000001da2e0	mov	x8, sp
00000000001da2e4	movi	d0, #0000000000000000
00000000001da2e8	mov	x0, x9
00000000001da2ec	blr	x10
00000000001da2f0	ldp	x29, x30, [sp, #0x20]
00000000001da2f4	add	sp, sp, #0x30
00000000001da2f8	ret
```

### `CDGeometryPoint::GetPos() const`

- **符号原名**：`__ZNK15CDGeometryPoint6GetPosEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
00000000001dc118	add	x9, x0, #0x118
00000000001dc11c	ldr	q0, [x9]
00000000001dc120	str	q0, [x8]
00000000001dc124	ldr	d0, [x0, #0x128]
00000000001dc128	str	d0, [x8, #0x10]
00000000001dc12c	ret
```


# 类反汇编规范：`CwViewPort`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：12

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CwViewPort::CwViewPort(NSView*)` | 27 | Medium |
| `CwViewPort::CwViewPort(NSView*)` | 1 | Trivial/Inline |
| `CwViewPort::InvalAll()` | 17 | Medium |
| `CwViewPort::InvalRect(cs::RectTemplate<int> const&)` | 25 | Medium |
| `CwViewPort::ValidateRect(cs::RectTemplate<int> const&)` | 1 | Trivial/Inline |
| `CwViewPort::InvalidateHighlightLayer()` | 3 | Trivial/Inline |
| `CwViewPort::ClipAndHighlightPrimitives(std::__1::vector<GraphicPrimitive, std::__1::allocator<GraphicPrimitive>> const&, cs::RectTemplate<int>&, bool)` | 67 | Complex |
| `CwViewPort::GetRect() const` | 34 | Complex |
| `CwViewPort::GetMousePos() const` | 51 | Complex |
| `CwViewPort::~CwViewPort()` | 10 | Medium |
| `CwViewPort::~CwViewPort()` | 11 | Medium |
| `CwViewPort::GetWindow() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CwViewPort::ClipAndHighlightPrimitives(std::__1::vector<GraphicPrimitive, std::__1::allocator<GraphicPrimitive>> const&, cs::RectTemplate<int>&, bool)`

- **符号原名**：`__ZN10CwViewPort26ClipAndHighlightPrimitivesERKNSt3__16vectorI16GraphicPrimitiveNS0_9allocatorIS2_EEEERN2cs12RectTemplateIiEEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：67 行

```asm
0000000000194e18	sub	sp, sp, #0x60
0000000000194e1c	stp	x22, x21, [sp, #0x30]
0000000000194e20	stp	x20, x19, [sp, #0x40]
0000000000194e24	stp	x29, x30, [sp, #0x50]
0000000000194e28	add	x29, sp, #0x50
0000000000194e2c	mov	x20, x1
0000000000194e30	mov	x19, x0
0000000000194e34	bl	__ZN10CwPortBase26ClipAndHighlightPrimitivesERKNSt3__16vectorI16GraphicPrimitiveNS0_9allocatorIS2_EEEERN2cs12RectTemplateIiEEb
0000000000194e38	adrp	x8, 1332 ; 0x6c8000
0000000000194e3c	ldr	x0, [x8, #0xa20] ; Objc class ref: bad class ref
0000000000194e40	bl	_objc_msgSend$focusView
0000000000194e44	mov	x29, x29
0000000000194e48	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000194e4c	mov	x21, x0
0000000000194e50	add	x0, x19, #0xe8
0000000000194e54	bl	0x575f8c ; symbol stub for: _objc_loadWeakRetained
0000000000194e58	mov	x22, x0
0000000000194e5c	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000194e60	mov	x0, x21
0000000000194e64	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000194e68	cmp	x21, x22
0000000000194e6c	b.eq	0x194f10
0000000000194e70	stp	xzr, xzr, [sp, #0x20]
0000000000194e74	mov	x0, x19
0000000000194e78	bl	__ZNK10CwPortBase8GetScaleEv
0000000000194e7c	cbz	x0, 0x194ef4
0000000000194e80	mov	x0, x19
0000000000194e84	bl	__ZNK10CwPortBase8GetScaleEv
0000000000194e88	mov	x21, x0
0000000000194e8c	mov	x8, sp
0000000000194e90	mov	x0, x20
0000000000194e94	bl	__Z33CalculateBoundingRectangleForListRKNSt3__16vectorI16GraphicPrimitiveNS_9allocatorIS1_EEEE
0000000000194e98	add	x8, sp, #0x20
0000000000194e9c	mov	x1, sp
0000000000194ea0	mov	x0, x21
0000000000194ea4	bl	__ZNK8DocScale15InternToCurRectERKN2cs12RectTemplateIdEE
0000000000194ea8	ldr	w8, [sp, #0x2c]
0000000000194eac	ldr	w10, [sp, #0x24]
0000000000194eb0	cmp	w8, w10
0000000000194eb4	b.eq	0x194ef4
0000000000194eb8	ldr	w9, [sp, #0x28]
0000000000194ebc	ldr	w11, [sp, #0x20]
0000000000194ec0	cmp	w9, w11
0000000000194ec4	b.eq	0x194ef4
0000000000194ec8	sub	w10, w10, #0x2
0000000000194ecc	sub	w11, w11, #0x2
0000000000194ed0	stp	w11, w10, [sp, #0x20]
0000000000194ed4	add	w8, w8, #0x2
0000000000194ed8	add	w9, w9, #0x2
0000000000194edc	stp	w9, w8, [sp, #0x28]
0000000000194ee0	ldr	x8, [x19]
0000000000194ee4	ldr	x8, [x8, #0xb0]
0000000000194ee8	add	x1, sp, #0x20
0000000000194eec	mov	x0, x19
0000000000194ef0	blr	x8
0000000000194ef4	add	x1, x19, #0xf0
0000000000194ef8	ldr	x8, [x19]
0000000000194efc	ldr	x8, [x8, #0xb0]
0000000000194f00	mov	x0, x19
0000000000194f04	blr	x8
0000000000194f08	ldr	q0, [sp, #0x20]
0000000000194f0c	str	q0, [x19, #0xf0]
0000000000194f10	ldp	x29, x30, [sp, #0x50]
0000000000194f14	ldp	x20, x19, [sp, #0x40]
0000000000194f18	ldp	x22, x21, [sp, #0x30]
0000000000194f1c	add	sp, sp, #0x60
0000000000194f20	ret
```

### `CwViewPort::GetMousePos() const`

- **符号原名**：`__ZNK10CwViewPort11GetMousePosEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：51 行

```asm
0000000000194fac	stp	d9, d8, [sp, #-0x40]!
0000000000194fb0	stp	x22, x21, [sp, #0x10]
0000000000194fb4	stp	x20, x19, [sp, #0x20]
0000000000194fb8	stp	x29, x30, [sp, #0x30]
0000000000194fbc	add	x29, sp, #0x30
0000000000194fc0	mov	x20, x8
0000000000194fc4	add	x21, x0, #0xe8
0000000000194fc8	mov	x0, x21
0000000000194fcc	bl	0x575f8c ; symbol stub for: _objc_loadWeakRetained
0000000000194fd0	mov	x19, x0
0000000000194fd4	bl	_objc_msgSend$window
0000000000194fd8	mov	x29, x29
0000000000194fdc	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000194fe0	mov	x22, x0
0000000000194fe4	bl	_objc_msgSend$mouseLocationOutsideOfEventStream
0000000000194fe8	fmov	d8, d0
0000000000194fec	fmov	d9, d1
0000000000194ff0	mov	x0, x22
0000000000194ff4	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000194ff8	mov	x0, x19
0000000000194ffc	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000195000	mov	x0, x21
0000000000195004	bl	0x575f8c ; symbol stub for: _objc_loadWeakRetained
0000000000195008	mov	x19, x0
000000000019500c	fmov	d0, d8
0000000000195010	fmov	d1, d9
0000000000195014	mov	x2, #0x0
0000000000195018	bl	"_objc_msgSend$convertPoint:fromView:"
000000000019501c	fmov	d8, d0
0000000000195020	fmov	d9, d1
0000000000195024	mov	x0, x19
0000000000195028	bl	0x575fd4 ; symbol stub for: _objc_release
000000000019502c	fcvtzs	w8, d8
0000000000195030	fcvtzs	w9, d9
0000000000195034	stp	w8, w9, [x20]
0000000000195038	str	wzr, [x20, #0x8]
000000000019503c	ldp	x29, x30, [sp, #0x30]
0000000000195040	ldp	x20, x19, [sp, #0x20]
0000000000195044	ldp	x22, x21, [sp, #0x10]
0000000000195048	ldp	d9, d8, [sp], #0x40
000000000019504c	ret
0000000000195050	b	0x195064
0000000000195054	mov	x20, x0
0000000000195058	mov	x0, x22
000000000019505c	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000195060	b	0x195068
0000000000195064	mov	x20, x0
0000000000195068	mov	x0, x19
000000000019506c	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000195070	mov	x0, x20
0000000000195074	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwViewPort::GetRect() const`

- **符号原名**：`__ZNK10CwViewPort7GetRectEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：34 行

```asm
0000000000194f24	stp	d11, d10, [sp, #-0x40]!
0000000000194f28	stp	d9, d8, [sp, #0x10]
0000000000194f2c	stp	x20, x19, [sp, #0x20]
0000000000194f30	stp	x29, x30, [sp, #0x30]
0000000000194f34	add	x29, sp, #0x30
0000000000194f38	mov	x19, x8
0000000000194f3c	add	x0, x0, #0xe8
0000000000194f40	bl	0x575f8c ; symbol stub for: _objc_loadWeakRetained
0000000000194f44	mov	x20, x0
0000000000194f48	bl	_objc_msgSend$bounds
0000000000194f4c	fmov	d8, d0
0000000000194f50	fmov	d10, d1
0000000000194f54	fmov	d9, d2
0000000000194f58	fmov	d11, d3
0000000000194f5c	mov	x0, x20
0000000000194f60	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000194f64	fcvtzs	w8, d10
0000000000194f68	fcvtzs	w9, d8
0000000000194f6c	fadd	d0, d10, d11
0000000000194f70	fcvtzs	w10, d0
0000000000194f74	fadd	d0, d8, d9
0000000000194f78	fcvtzs	w11, d0
0000000000194f7c	stp	w8, w9, [x19]
0000000000194f80	stp	w10, w11, [x19, #0x8]
0000000000194f84	ldp	x29, x30, [sp, #0x30]
0000000000194f88	ldp	x20, x19, [sp, #0x20]
0000000000194f8c	ldp	d9, d8, [sp, #0x10]
0000000000194f90	ldp	d11, d10, [sp], #0x40
0000000000194f94	ret
0000000000194f98	mov	x19, x0
0000000000194f9c	mov	x0, x20
0000000000194fa0	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000194fa4	mov	x0, x19
0000000000194fa8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwViewPort::CwViewPort(NSView*)`

- **符号原名**：`__ZN10CwViewPortC2EP6NSView`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
0000000000194cf0	stp	x20, x19, [sp, #-0x20]!
0000000000194cf4	stp	x29, x30, [sp, #0x10]
0000000000194cf8	add	x29, sp, #0x10
0000000000194cfc	mov	x19, x0
0000000000194d00	mov	x0, x1
0000000000194d04	bl	0x575fe0 ; symbol stub for: _objc_retain
0000000000194d08	mov	x20, x0
0000000000194d0c	mov	x0, x19
0000000000194d10	bl	__ZN18CwCoreGraphicsPortC2Ev
0000000000194d14	adrp	x8, 1269 ; 0x689000
0000000000194d18	add	x8, x8, #0x8e8
0000000000194d1c	str	x8, [x19]
0000000000194d20	add	x0, x19, #0xe8
0000000000194d24	mov	x1, x20
0000000000194d28	bl	0x575f80 ; symbol stub for: _objc_initWeak
0000000000194d2c	stp	xzr, xzr, [x19, #0xf0]
0000000000194d30	mov	x0, x20
0000000000194d34	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000194d38	mov	x0, x19
0000000000194d3c	ldp	x29, x30, [sp, #0x10]
0000000000194d40	ldp	x20, x19, [sp], #0x20
0000000000194d44	ret
0000000000194d48	mov	x19, x0
0000000000194d4c	mov	x0, x20
0000000000194d50	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000194d54	mov	x0, x19
0000000000194d58	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwViewPort::InvalRect(cs::RectTemplate<int> const&)`

- **符号原名**：`__ZN10CwViewPort9InvalRectERKN2cs12RectTemplateIiEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
0000000000194da4	stp	x20, x19, [sp, #-0x20]!
0000000000194da8	stp	x29, x30, [sp, #0x10]
0000000000194dac	add	x29, sp, #0x10
0000000000194db0	mov	x20, x1
0000000000194db4	add	x0, x0, #0xe8
0000000000194db8	bl	0x575f8c ; symbol stub for: _objc_loadWeakRetained
0000000000194dbc	mov	x19, x0
0000000000194dc0	ldp	w9, w8, [x20]
0000000000194dc4	scvtf	d0, w8
0000000000194dc8	scvtf	d1, w9
0000000000194dcc	ldp	w11, w10, [x20, #0x8]
0000000000194dd0	sub	w8, w10, w8
0000000000194dd4	scvtf	d2, w8
0000000000194dd8	sub	w8, w11, w9
0000000000194ddc	scvtf	d3, w8
0000000000194de0	bl	"_objc_msgSend$setNeedsDisplayInRect:"
0000000000194de4	mov	x0, x19
0000000000194de8	ldp	x29, x30, [sp, #0x10]
0000000000194dec	ldp	x20, x19, [sp], #0x20
0000000000194df0	b	0x575fd4 ; symbol stub for: _objc_release
0000000000194df4	mov	x20, x0
0000000000194df8	mov	x0, x19
0000000000194dfc	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000194e00	mov	x0, x20
0000000000194e04	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwViewPort::InvalAll()`

- **符号原名**：`__ZN10CwViewPort8InvalAllEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
0000000000194d60	stp	x20, x19, [sp, #-0x20]!
0000000000194d64	stp	x29, x30, [sp, #0x10]
0000000000194d68	add	x29, sp, #0x10
0000000000194d6c	add	x0, x0, #0xe8
0000000000194d70	bl	0x575f8c ; symbol stub for: _objc_loadWeakRetained
0000000000194d74	mov	x19, x0
0000000000194d78	mov	w2, #0x1
0000000000194d7c	bl	"_objc_msgSend$setNeedsDisplay:"
0000000000194d80	mov	x0, x19
0000000000194d84	ldp	x29, x30, [sp, #0x10]
0000000000194d88	ldp	x20, x19, [sp], #0x20
0000000000194d8c	b	0x575fd4 ; symbol stub for: _objc_release
0000000000194d90	mov	x20, x0
0000000000194d94	mov	x0, x19
0000000000194d98	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000194d9c	mov	x0, x20
0000000000194da0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwViewPort::~CwViewPort()`

- **符号原名**：`__ZN10CwViewPortD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
00000000001950a0	stp	x20, x19, [sp, #-0x20]!
00000000001950a4	stp	x29, x30, [sp, #0x10]
00000000001950a8	add	x29, sp, #0x10
00000000001950ac	mov	x19, x0
00000000001950b0	add	x0, x0, #0xe8
00000000001950b4	bl	0x575f44 ; symbol stub for: _objc_destroyWeak
00000000001950b8	mov	x0, x19
00000000001950bc	bl	__ZN18CwCoreGraphicsPortD2Ev
00000000001950c0	ldp	x29, x30, [sp, #0x10]
00000000001950c4	ldp	x20, x19, [sp], #0x20
00000000001950c8	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `CwViewPort::~CwViewPort()`

- **符号原名**：`__ZN10CwViewPortD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
0000000000195078	stp	x20, x19, [sp, #-0x20]!
000000000019507c	stp	x29, x30, [sp, #0x10]
0000000000195080	add	x29, sp, #0x10
0000000000195084	mov	x19, x0
0000000000195088	add	x0, x0, #0xe8
000000000019508c	bl	0x575f44 ; symbol stub for: _objc_destroyWeak
0000000000195090	mov	x0, x19
0000000000195094	ldp	x29, x30, [sp, #0x10]
0000000000195098	ldp	x20, x19, [sp], #0x20
000000000019509c	b	__ZN18CwCoreGraphicsPortD2Ev
```


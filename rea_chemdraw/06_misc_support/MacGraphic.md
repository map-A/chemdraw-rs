# 类反汇编规范：`MacGraphic`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：17

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MacGraphic::MacGraphic()` | 9 | Medium |
| `MacGraphic::MacGraphic()` | 9 | Medium |
| `MacGraphic::MacGraphic(CDColor const&)` | 9 | Medium |
| `MacGraphic::MacGraphic(CDColor const&)` | 9 | Medium |
| `MacGraphic::MacGraphic(NSImage*)` | 22 | Medium |
| `MacGraphic::MacGraphic(NSImage*)` | 1 | Trivial/Inline |
| `MacGraphic::GetWidth() const` | 20 | Medium |
| `MacGraphic::GetNSImage() const` | 12 | Medium |
| `MacGraphic::GetHeight() const` | 20 | Medium |
| `MacGraphic::LoadImage() const` | 110 | Complex |
| `MacGraphic::Draw(CGContext*, CGRect, bool)` | 80 | Complex |
| `MacGraphic::GetImageURL() const` | 40 | Complex |
| `MacGraphic::GetRetinaImageURL() const` | 96 | Complex |
| `MacGraphic::MakeColorSwatchWithBorder(CDColor const&)` | 48 | Complex |
| `MacGraphic::MakeColorSwatchWithoutBorder(CDColor const&)` | 2 | Trivial/Inline |
| `MacGraphic::~MacGraphic()` | 26 | Medium |
| `MacGraphic::~MacGraphic()` | 27 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MacGraphic::LoadImage() const`

- **符号原名**：`__ZNK10MacGraphic9LoadImageEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：110 行

```asm
00000000003e4dc4	sub	sp, sp, #0x50
00000000003e4dc8	stp	x24, x23, [sp, #0x10]
00000000003e4dcc	stp	x22, x21, [sp, #0x20]
00000000003e4dd0	stp	x20, x19, [sp, #0x30]
00000000003e4dd4	stp	x29, x30, [sp, #0x40]
00000000003e4dd8	add	x29, sp, #0x40
00000000003e4ddc	mov	x21, x0
00000000003e4de0	ldrb	w8, [x0, #0x60]
00000000003e4de4	cbz	w8, 0x3e4e2c
00000000003e4de8	add	x1, x21, #0x64
00000000003e4dec	mov	x0, sp
00000000003e4df0	bl	__ZN7CDColorC1ERKS_
00000000003e4df4	mov	x0, sp
00000000003e4df8	bl	__ZN10MacGraphic25MakeColorSwatchWithBorderERK7CDColor
00000000003e4dfc	mov	x29, x29
00000000003e4e00	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e4e04	ldr	x8, [x21, #0x90]
00000000003e4e08	str	x0, [x21, #0x90]
00000000003e4e0c	mov	x0, x8
00000000003e4e10	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e4e14	ldp	x29, x30, [sp, #0x40]
00000000003e4e18	ldp	x20, x19, [sp, #0x30]
00000000003e4e1c	ldp	x22, x21, [sp, #0x20]
00000000003e4e20	ldp	x24, x23, [sp, #0x10]
00000000003e4e24	add	sp, sp, #0x50
00000000003e4e28	ret
00000000003e4e2c	mov	x0, x21
00000000003e4e30	bl	__ZNK10MacGraphic11GetImageURLEv
00000000003e4e34	mov	x29, x29
00000000003e4e38	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e4e3c	mov	x19, x0
00000000003e4e40	cbz	x0, 0x3e4ef4
00000000003e4e44	adrp	x23, 740 ; 0x6c8000
00000000003e4e48	ldr	x0, [x23, #0x870] ; Objc class ref: bad class ref
00000000003e4e4c	mov	x2, x19
00000000003e4e50	bl	"_objc_msgSend$imageRepWithContentsOfURL:"
00000000003e4e54	mov	x29, x29
00000000003e4e58	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e4e5c	mov	x20, x0
00000000003e4e60	adrp	x8, 740 ; 0x6c8000
00000000003e4e64	ldr	x0, [x8, #0x8f0] ; Objc class ref: bad class ref
00000000003e4e68	bl	0x575ed8 ; symbol stub for: _objc_alloc
00000000003e4e6c	mov	x22, x0
00000000003e4e70	mov	x0, x20
00000000003e4e74	bl	_objc_msgSend$size
00000000003e4e78	mov	x0, x22
00000000003e4e7c	bl	"_objc_msgSend$initWithSize:"
00000000003e4e80	ldr	x8, [x21, #0x90]
00000000003e4e84	str	x0, [x21, #0x90]
00000000003e4e88	mov	x0, x8
00000000003e4e8c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e4e90	ldr	x0, [x21, #0x90]
00000000003e4e94	mov	x2, x20
00000000003e4e98	bl	"_objc_msgSend$addRepresentation:"
00000000003e4e9c	mov	x0, x21
00000000003e4ea0	bl	__ZNK10MacGraphic17GetRetinaImageURLEv
00000000003e4ea4	mov	x29, x29
00000000003e4ea8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e4eac	mov	x22, x0
00000000003e4eb0	cbz	x0, 0x3e4ee4
00000000003e4eb4	ldr	x0, [x23, #0x870]
00000000003e4eb8	mov	x2, x22
00000000003e4ebc	bl	"_objc_msgSend$imageRepWithContentsOfURL:"
00000000003e4ec0	mov	x29, x29
00000000003e4ec4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e4ec8	mov	x23, x0
00000000003e4ecc	mov	x0, x20
00000000003e4ed0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e4ed4	ldr	x0, [x21, #0x90]
00000000003e4ed8	mov	x20, x23
00000000003e4edc	mov	x2, x23
00000000003e4ee0	bl	"_objc_msgSend$addRepresentation:"
00000000003e4ee4	mov	x0, x22
00000000003e4ee8	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e4eec	mov	x0, x20
00000000003e4ef0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e4ef4	mov	x0, x19
00000000003e4ef8	ldp	x29, x30, [sp, #0x40]
00000000003e4efc	ldp	x20, x19, [sp, #0x30]
00000000003e4f00	ldp	x22, x21, [sp, #0x20]
00000000003e4f04	ldp	x24, x23, [sp, #0x10]
00000000003e4f08	add	sp, sp, #0x50
00000000003e4f0c	b	0x575fd4 ; symbol stub for: _objc_release
00000000003e4f10	b	0x3e4f3c
00000000003e4f14	mov	x22, x1
00000000003e4f18	mov	x21, x0
00000000003e4f1c	b	0x3e4f4c
00000000003e4f20	mov	x8, x22
00000000003e4f24	mov	x22, x1
00000000003e4f28	mov	x21, x0
00000000003e4f2c	mov	x0, x8
00000000003e4f30	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e4f34	b	0x3e4f44
00000000003e4f38	b	0x3e4f58
00000000003e4f3c	mov	x22, x1
00000000003e4f40	mov	x21, x0
00000000003e4f44	mov	x0, x20
00000000003e4f48	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e4f4c	mov	x0, x19
00000000003e4f50	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e4f54	b	0x3e4f60
00000000003e4f58	mov	x22, x1
00000000003e4f5c	mov	x21, x0
00000000003e4f60	mov	x0, x21
00000000003e4f64	cmp	w22, #0x1
00000000003e4f68	b.ne	0x3e4f78
00000000003e4f6c	bl	0x575f20 ; symbol stub for: _objc_begin_catch
00000000003e4f70	bl	0x575f50 ; symbol stub for: _objc_end_catch
00000000003e4f74	b	0x3e4e14
00000000003e4f78	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MacGraphic::GetRetinaImageURL() const`

- **符号原名**：`__ZNK10MacGraphic17GetRetinaImageURLEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：96 行

```asm
00000000003e515c	sub	sp, sp, #0x50
00000000003e5160	stp	x24, x23, [sp, #0x10]
00000000003e5164	stp	x22, x21, [sp, #0x20]
00000000003e5168	stp	x20, x19, [sp, #0x30]
00000000003e516c	stp	x29, x30, [sp, #0x40]
00000000003e5170	add	x29, sp, #0x40
00000000003e5174	bl	__ZNK10MacGraphic11GetImageURLEv
00000000003e5178	mov	x29, x29
00000000003e517c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e5180	mov	x19, x0
00000000003e5184	cbz	x0, 0x3e5234
00000000003e5188	mov	x0, x19
00000000003e518c	bl	_objc_msgSend$URLByDeletingPathExtension
00000000003e5190	mov	x29, x29
00000000003e5194	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e5198	mov	x21, x0
00000000003e519c	bl	_objc_msgSend$absoluteString
00000000003e51a0	mov	x29, x29
00000000003e51a4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e51a8	mov	x20, x0
00000000003e51ac	mov	x0, x21
00000000003e51b0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e51b4	mov	x0, x19
00000000003e51b8	bl	_objc_msgSend$pathExtension
00000000003e51bc	mov	x29, x29
00000000003e51c0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e51c4	mov	x21, x0
00000000003e51c8	adrp	x8, 739 ; 0x6c8000
00000000003e51cc	ldr	x0, [x8, #0x798] ; Objc class ref: bad class ref
00000000003e51d0	bl	0x575ed8 ; symbol stub for: _objc_alloc
00000000003e51d4	mov	x22, x0
00000000003e51d8	adrp	x8, 739 ; 0x6c8000
00000000003e51dc	ldr	x0, [x8, #0x778] ; Objc class ref: bad class ref
00000000003e51e0	stp	x20, x21, [sp]
00000000003e51e4	adrp	x2, 719 ; 0x6b4000
00000000003e51e8	add	x2, x2, #0x198 ; Objc cfstring ref: @"bad cfstring ref"
00000000003e51ec	bl	"_objc_msgSend$stringWithFormat:"
00000000003e51f0	mov	x29, x29
00000000003e51f4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e51f8	mov	x23, x0
00000000003e51fc	mov	x0, x22
00000000003e5200	mov	x2, x23
00000000003e5204	bl	"_objc_msgSend$initWithString:"
00000000003e5208	mov	x22, x0
00000000003e520c	mov	x0, x23
00000000003e5210	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e5214	mov	x0, x22
00000000003e5218	mov	x2, #0x0
00000000003e521c	bl	"_objc_msgSend$checkResourceIsReachableAndReturnError:"
00000000003e5220	cbz	w0, 0x3e523c
00000000003e5224	mov	x0, x22
00000000003e5228	bl	0x575fe0 ; symbol stub for: _objc_retain
00000000003e522c	mov	x23, x0
00000000003e5230	b	0x3e5240
00000000003e5234	mov	x23, #0x0
00000000003e5238	b	0x3e5258
00000000003e523c	mov	x23, #0x0
00000000003e5240	mov	x0, x22
00000000003e5244	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e5248	mov	x0, x21
00000000003e524c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e5250	mov	x0, x20
00000000003e5254	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e5258	mov	x0, x19
00000000003e525c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e5260	mov	x0, x23
00000000003e5264	ldp	x29, x30, [sp, #0x40]
00000000003e5268	ldp	x20, x19, [sp, #0x30]
00000000003e526c	ldp	x22, x21, [sp, #0x20]
00000000003e5270	ldp	x24, x23, [sp, #0x10]
00000000003e5274	add	sp, sp, #0x50
00000000003e5278	b	0x575f14 ; symbol stub for: _objc_autoreleaseReturnValue
00000000003e527c	mov	x1, x22
00000000003e5280	mov	x22, x0
00000000003e5284	mov	x0, x1
00000000003e5288	b	0x3e5294
00000000003e528c	mov	x22, x0
00000000003e5290	mov	x0, x23
00000000003e5294	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e5298	b	0x3e52bc
00000000003e529c	mov	x22, x0
00000000003e52a0	b	0x3e52c4
00000000003e52a4	mov	x22, x0
00000000003e52a8	mov	x0, x21
00000000003e52ac	b	0x3e52c8
00000000003e52b0	mov	x22, x0
00000000003e52b4	b	0x3e52cc
00000000003e52b8	mov	x22, x0
00000000003e52bc	mov	x0, x21
00000000003e52c0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e52c4	mov	x0, x20
00000000003e52c8	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e52cc	mov	x0, x19
00000000003e52d0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e52d4	mov	x0, x22
00000000003e52d8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MacGraphic::Draw(CGContext*, CGRect, bool)`

- **符号原名**：`__ZN10MacGraphic4DrawEP9CGContext6CGRectb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：80 行

```asm
00000000003e4f7c	sub	sp, sp, #0x70
00000000003e4f80	stp	d13, d12, [sp, #0x10]
00000000003e4f84	stp	d11, d10, [sp, #0x20]
00000000003e4f88	stp	d9, d8, [sp, #0x30]
00000000003e4f8c	stp	x22, x21, [sp, #0x40]
00000000003e4f90	stp	x20, x19, [sp, #0x50]
00000000003e4f94	stp	x29, x30, [sp, #0x60]
00000000003e4f98	add	x29, sp, #0x60
00000000003e4f9c	mov	x21, x2
00000000003e4fa0	fmov	d8, d3
00000000003e4fa4	fmov	d9, d2
00000000003e4fa8	fmov	d10, d1
00000000003e4fac	fmov	d11, d0
00000000003e4fb0	mov	x20, x1
00000000003e4fb4	bl	__ZNK10MacGraphic10GetNSImageEv
00000000003e4fb8	mov	x29, x29
00000000003e4fbc	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e4fc0	mov	x19, x0
00000000003e4fc4	cbz	x0, 0x3e506c
00000000003e4fc8	adrp	x22, 740 ; 0x6c8000
00000000003e4fcc	ldr	x0, [x22, #0x868] ; Objc class ref: bad class ref
00000000003e4fd0	mov	x2, x20
00000000003e4fd4	mov	w3, #0x1
00000000003e4fd8	bl	"_objc_msgSend$graphicsContextWithCGContext:flipped:"
00000000003e4fdc	mov	x29, x29
00000000003e4fe0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e4fe4	mov	x20, x0
00000000003e4fe8	ldr	x0, [x22, #0x868]
00000000003e4fec	mov	x2, x20
00000000003e4ff0	bl	"_objc_msgSend$setCurrentContext:"
00000000003e4ff4	cbz	w21, 0x3e5014
00000000003e4ff8	mov	x0, x19
00000000003e4ffc	fmov	d0, d11
00000000003e5000	fmov	d1, d10
00000000003e5004	fmov	d2, d9
00000000003e5008	fmov	d3, d8
00000000003e500c	bl	"_objc_msgSend$drawInRect:"
00000000003e5010	b	0x3e5064
00000000003e5014	adrp	x8, 659 ; 0x678000
00000000003e5018	ldr	x8, [x8, #0x830] ; literal pool symbol address: _NSZeroRect
00000000003e501c	ldp	d12, d13, [x8]
00000000003e5020	mov	x0, x19
00000000003e5024	bl	_objc_msgSend$size
00000000003e5028	fmov	d6, d0
00000000003e502c	fmov	d7, d1
00000000003e5030	mov	x8, #-0x6666666666666667
00000000003e5034	movk	x8, #0x999a
00000000003e5038	movk	x8, #0x3fd9, lsl #48
00000000003e503c	str	x8, [sp]
00000000003e5040	fmov	d0, d11
00000000003e5044	mov	x0, x19
00000000003e5048	fmov	d1, d10
00000000003e504c	fmov	d2, d9
00000000003e5050	fmov	d3, d8
00000000003e5054	fmov	d4, d12
00000000003e5058	fmov	d5, d13
00000000003e505c	mov	w2, #0x2
00000000003e5060	bl	"_objc_msgSend$drawInRect:fromRect:operation:fraction:"
00000000003e5064	mov	x0, x20
00000000003e5068	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e506c	mov	x0, x19
00000000003e5070	ldp	x29, x30, [sp, #0x60]
00000000003e5074	ldp	x20, x19, [sp, #0x50]
00000000003e5078	ldp	x22, x21, [sp, #0x40]
00000000003e507c	ldp	d9, d8, [sp, #0x30]
00000000003e5080	ldp	d11, d10, [sp, #0x20]
00000000003e5084	ldp	d13, d12, [sp, #0x10]
00000000003e5088	add	sp, sp, #0x70
00000000003e508c	b	0x575fd4 ; symbol stub for: _objc_release
00000000003e5090	b	0x3e50a0
00000000003e5094	b	0x3e50a0
00000000003e5098	mov	x21, x0
00000000003e509c	b	0x3e50ac
00000000003e50a0	mov	x21, x0
00000000003e50a4	mov	x0, x20
00000000003e50a8	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e50ac	mov	x0, x19
00000000003e50b0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e50b4	mov	x0, x21
00000000003e50b8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MacGraphic::MakeColorSwatchWithBorder(CDColor const&)`

- **符号原名**：`__ZN10MacGraphic25MakeColorSwatchWithBorderERK7CDColor`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：48 行

```asm
00000000003e52dc	stp	d9, d8, [sp, #-0x30]!
00000000003e52e0	stp	x20, x19, [sp, #0x10]
00000000003e52e4	stp	x29, x30, [sp, #0x20]
00000000003e52e8	add	x29, sp, #0x20
00000000003e52ec	mov	w1, #0x6
00000000003e52f0	bl	__ZN12_GLOBAL__N_115MakeColorSwatchERK7CDColorj
00000000003e52f4	mov	x29, x29
00000000003e52f8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e52fc	mov	x19, x0
00000000003e5300	bl	_objc_msgSend$lockFocus
00000000003e5304	adrp	x8, 739 ; 0x6c8000
00000000003e5308	ldr	x0, [x8, #0x840] ; Objc class ref: bad class ref
00000000003e530c	bl	_objc_msgSend$controlShadowColor
00000000003e5310	mov	x29, x29
00000000003e5314	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e5318	mov	x20, x0
00000000003e531c	bl	_objc_msgSend$set
00000000003e5320	mov	x0, x20
00000000003e5324	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e5328	mov	x0, x19
00000000003e532c	bl	_objc_msgSend$size
00000000003e5330	fmov	d8, d0
00000000003e5334	mov	x0, x19
00000000003e5338	bl	_objc_msgSend$size
00000000003e533c	fmov	d3, d1
00000000003e5340	movi	d0, #0000000000000000
00000000003e5344	movi	d1, #0000000000000000
00000000003e5348	fmov	d2, d8
00000000003e534c	bl	0x57301c ; symbol stub for: _NSFrameRect
00000000003e5350	mov	x0, x19
00000000003e5354	bl	_objc_msgSend$unlockFocus
00000000003e5358	mov	x0, x19
00000000003e535c	ldp	x29, x30, [sp, #0x20]
00000000003e5360	ldp	x20, x19, [sp, #0x10]
00000000003e5364	ldp	d9, d8, [sp], #0x30
00000000003e5368	b	0x575f14 ; symbol stub for: _objc_autoreleaseReturnValue
00000000003e536c	b	0x3e5388
00000000003e5370	mov	x1, x20
00000000003e5374	mov	x20, x0
00000000003e5378	mov	x0, x1
00000000003e537c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e5380	b	0x3e538c
00000000003e5384	b	0x3e5388
00000000003e5388	mov	x20, x0
00000000003e538c	mov	x0, x19
00000000003e5390	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e5394	mov	x0, x20
00000000003e5398	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MacGraphic::GetImageURL() const`

- **符号原名**：`__ZNK10MacGraphic11GetImageURLEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
00000000003e50bc	sub	sp, sp, #0x30
00000000003e50c0	stp	x20, x19, [sp, #0x10]
00000000003e50c4	stp	x29, x30, [sp, #0x20]
00000000003e50c8	add	x29, sp, #0x20
00000000003e50cc	mov	x20, sp
00000000003e50d0	mov	x8, sp
00000000003e50d4	bl	__ZNK14ToolbarContext7Graphic12GetImageFileEv
00000000003e50d8	ldr	x0, [sp]
00000000003e50dc	cbz	x0, 0x3e5120
00000000003e50e0	ldr	x8, [x0]
00000000003e50e4	ldr	x8, [x8, #0x70]
00000000003e50e8	blr	x8
00000000003e50ec	tbz	w0, #0x0, 0x3e5120
00000000003e50f0	mov	x0, sp
00000000003e50f4	mov	w1, #0x0
00000000003e50f8	bl	__ZN16MacFileReference9SGetNSURLERKN5boost10shared_ptrIS_EEb
00000000003e50fc	mov	x29, x29
00000000003e5100	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e5104	mov	x19, x0
00000000003e5108	cbz	x0, 0x3e5114
00000000003e510c	mov	x0, x19
00000000003e5110	bl	0x575fe0 ; symbol stub for: _objc_retain
00000000003e5114	mov	x0, x19
00000000003e5118	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e511c	b	0x3e5124
00000000003e5120	mov	x19, #0x0
00000000003e5124	add	x0, x20, #0x8
00000000003e5128	bl	__ZN5boost6detail12shared_countD2Ev
00000000003e512c	mov	x0, x19
00000000003e5130	ldp	x29, x30, [sp, #0x20]
00000000003e5134	ldp	x20, x19, [sp, #0x10]
00000000003e5138	add	sp, sp, #0x30
00000000003e513c	b	0x575f14 ; symbol stub for: _objc_autoreleaseReturnValue
00000000003e5140	b	0x3e5144
00000000003e5144	mov	x19, x0
00000000003e5148	mov	x8, sp
00000000003e514c	add	x0, x8, #0x8
00000000003e5150	bl	__ZN5boost6detail12shared_countD2Ev
00000000003e5154	mov	x0, x19
00000000003e5158	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MacGraphic::~MacGraphic()`

- **符号原名**：`__ZN10MacGraphicD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
00000000003e5b30	stp	x20, x19, [sp, #-0x20]!
00000000003e5b34	stp	x29, x30, [sp, #0x10]
00000000003e5b38	add	x29, sp, #0x10
00000000003e5b3c	mov	x19, x0
00000000003e5b40	ldr	x0, [x0, #0x98]
00000000003e5b44	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e5b48	ldr	x0, [x19, #0x90]
00000000003e5b4c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e5b50	adrp	x8, 712 ; 0x6ad000
00000000003e5b54	add	x8, x8, #0x228
00000000003e5b58	add	x8, x8, #0x10
00000000003e5b5c	str	x8, [x19]
00000000003e5b60	ldrsb	w8, [x19, #0x8f]
00000000003e5b64	tbz	w8, #0x1f, 0x3e5b70
00000000003e5b68	ldr	x0, [x19, #0x78]
00000000003e5b6c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003e5b70	add	x0, x19, #0x58
00000000003e5b74	bl	__ZN5boost6detail12shared_countD2Ev
00000000003e5b78	ldrsb	w8, [x19, #0x4f]
00000000003e5b7c	tbz	w8, #0x1f, 0x3e5b88
00000000003e5b80	ldr	x0, [x19, #0x38]
00000000003e5b84	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003e5b88	mov	x0, x19
00000000003e5b8c	bl	__ZN14XMLBasedObjectD2Ev
00000000003e5b90	ldp	x29, x30, [sp, #0x10]
00000000003e5b94	ldp	x20, x19, [sp], #0x20
00000000003e5b98	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `MacGraphic::~MacGraphic()`

- **符号原名**：`__ZN10MacGraphicD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：26 行

```asm
00000000003e5ac8	stp	x20, x19, [sp, #-0x20]!
00000000003e5acc	stp	x29, x30, [sp, #0x10]
00000000003e5ad0	add	x29, sp, #0x10
00000000003e5ad4	mov	x19, x0
00000000003e5ad8	ldr	x0, [x0, #0x98]
00000000003e5adc	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e5ae0	ldr	x0, [x19, #0x90]
00000000003e5ae4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e5ae8	adrp	x8, 712 ; 0x6ad000
00000000003e5aec	add	x8, x8, #0x228
00000000003e5af0	add	x8, x8, #0x10
00000000003e5af4	str	x8, [x19]
00000000003e5af8	ldrsb	w8, [x19, #0x8f]
00000000003e5afc	tbz	w8, #0x1f, 0x3e5b08
00000000003e5b00	ldr	x0, [x19, #0x78]
00000000003e5b04	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003e5b08	add	x0, x19, #0x58
00000000003e5b0c	bl	__ZN5boost6detail12shared_countD2Ev
00000000003e5b10	ldrsb	w8, [x19, #0x4f]
00000000003e5b14	tbz	w8, #0x1f, 0x3e5b20
00000000003e5b18	ldr	x0, [x19, #0x38]
00000000003e5b1c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003e5b20	mov	x0, x19
00000000003e5b24	ldp	x29, x30, [sp, #0x10]
00000000003e5b28	ldp	x20, x19, [sp], #0x20
00000000003e5b2c	b	__ZN14XMLBasedObjectD2Ev
```

### `MacGraphic::MacGraphic(NSImage*)`

- **符号原名**：`__ZN10MacGraphicC2EP7NSImage`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
00000000003e4c98	stp	x20, x19, [sp, #-0x20]!
00000000003e4c9c	stp	x29, x30, [sp, #0x10]
00000000003e4ca0	add	x29, sp, #0x10
00000000003e4ca4	mov	x19, x0
00000000003e4ca8	mov	x0, x1
00000000003e4cac	bl	0x575fe0 ; symbol stub for: _objc_retain
00000000003e4cb0	mov	x20, x0
00000000003e4cb4	mov	x0, x19
00000000003e4cb8	bl	__ZN14ToolbarContext7GraphicC2Ev
00000000003e4cbc	adrp	x8, 705 ; 0x6a5000
00000000003e4cc0	add	x8, x8, #0x2a0
00000000003e4cc4	str	x8, [x19]
00000000003e4cc8	stp	x20, xzr, [x19, #0x90]
00000000003e4ccc	mov	x0, x19
00000000003e4cd0	ldp	x29, x30, [sp, #0x10]
00000000003e4cd4	ldp	x20, x19, [sp], #0x20
00000000003e4cd8	ret
00000000003e4cdc	mov	x19, x0
00000000003e4ce0	mov	x0, x20
00000000003e4ce4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e4ce8	mov	x0, x19
00000000003e4cec	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MacGraphic::GetWidth() const`

- **符号原名**：`__ZNK10MacGraphic8GetWidthEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
00000000003e4cf4	stp	x20, x19, [sp, #-0x20]!
00000000003e4cf8	stp	x29, x30, [sp, #0x10]
00000000003e4cfc	add	x29, sp, #0x10
00000000003e4d00	bl	__ZNK10MacGraphic10GetNSImageEv
00000000003e4d04	mov	x29, x29
00000000003e4d08	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e4d0c	mov	x19, x0
00000000003e4d10	bl	_objc_msgSend$size
00000000003e4d14	fcvtzu	w20, d0
00000000003e4d18	mov	x0, x19
00000000003e4d1c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e4d20	mov	x0, x20
00000000003e4d24	ldp	x29, x30, [sp, #0x10]
00000000003e4d28	ldp	x20, x19, [sp], #0x20
00000000003e4d2c	ret
00000000003e4d30	mov	x20, x0
00000000003e4d34	mov	x0, x19
00000000003e4d38	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e4d3c	mov	x0, x20
00000000003e4d40	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MacGraphic::GetHeight() const`

- **符号原名**：`__ZNK10MacGraphic9GetHeightEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
00000000003e4d74	stp	x20, x19, [sp, #-0x20]!
00000000003e4d78	stp	x29, x30, [sp, #0x10]
00000000003e4d7c	add	x29, sp, #0x10
00000000003e4d80	bl	__ZNK10MacGraphic10GetNSImageEv
00000000003e4d84	mov	x29, x29
00000000003e4d88	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e4d8c	mov	x19, x0
00000000003e4d90	bl	_objc_msgSend$size
00000000003e4d94	fcvtzu	w20, d1
00000000003e4d98	mov	x0, x19
00000000003e4d9c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e4da0	mov	x0, x20
00000000003e4da4	ldp	x29, x30, [sp, #0x10]
00000000003e4da8	ldp	x20, x19, [sp], #0x20
00000000003e4dac	ret
00000000003e4db0	mov	x20, x0
00000000003e4db4	mov	x0, x19
00000000003e4db8	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e4dbc	mov	x0, x20
00000000003e4dc0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MacGraphic::GetNSImage() const`

- **符号原名**：`__ZNK10MacGraphic10GetNSImageEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
00000000003e4d44	stp	x20, x19, [sp, #-0x20]!
00000000003e4d48	stp	x29, x30, [sp, #0x10]
00000000003e4d4c	add	x29, sp, #0x10
00000000003e4d50	mov	x19, x0
00000000003e4d54	ldr	x0, [x0, #0x90]
00000000003e4d58	cbnz	x0, 0x3e4d68
00000000003e4d5c	mov	x0, x19
00000000003e4d60	bl	__ZNK10MacGraphic9LoadImageEv
00000000003e4d64	ldr	x0, [x19, #0x90]
00000000003e4d68	ldp	x29, x30, [sp, #0x10]
00000000003e4d6c	ldp	x20, x19, [sp], #0x20
00000000003e4d70	b	0x575ff8 ; symbol stub for: _objc_retainAutoreleaseReturnValue
```

### `MacGraphic::MacGraphic()`

- **符号原名**：`__ZN10MacGraphicC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
00000000003e4c08	stp	x29, x30, [sp, #-0x10]!
00000000003e4c0c	mov	x29, sp
00000000003e4c10	bl	__ZN14ToolbarContext7GraphicC2Ev
00000000003e4c14	adrp	x8, 705 ; 0x6a5000
00000000003e4c18	add	x8, x8, #0x2a0
00000000003e4c1c	str	x8, [x0]
00000000003e4c20	stp	xzr, xzr, [x0, #0x90]
00000000003e4c24	ldp	x29, x30, [sp], #0x10
00000000003e4c28	ret
```

### `MacGraphic::MacGraphic()`

- **符号原名**：`__ZN10MacGraphicC1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
00000000003e4c2c	stp	x29, x30, [sp, #-0x10]!
00000000003e4c30	mov	x29, sp
00000000003e4c34	bl	__ZN14ToolbarContext7GraphicC2Ev
00000000003e4c38	adrp	x8, 705 ; 0x6a5000
00000000003e4c3c	add	x8, x8, #0x2a0
00000000003e4c40	str	x8, [x0]
00000000003e4c44	stp	xzr, xzr, [x0, #0x90]
00000000003e4c48	ldp	x29, x30, [sp], #0x10
00000000003e4c4c	ret
```

### `MacGraphic::MacGraphic(CDColor const&)`

- **符号原名**：`__ZN10MacGraphicC2ERK7CDColor`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
00000000003e4c50	stp	x29, x30, [sp, #-0x10]!
00000000003e4c54	mov	x29, sp
00000000003e4c58	bl	__ZN14ToolbarContext7GraphicC2ERK7CDColor
00000000003e4c5c	adrp	x8, 705 ; 0x6a5000
00000000003e4c60	add	x8, x8, #0x2a0
00000000003e4c64	str	x8, [x0]
00000000003e4c68	stp	xzr, xzr, [x0, #0x90]
00000000003e4c6c	ldp	x29, x30, [sp], #0x10
00000000003e4c70	ret
```

### `MacGraphic::MacGraphic(CDColor const&)`

- **符号原名**：`__ZN10MacGraphicC1ERK7CDColor`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
00000000003e4c74	stp	x29, x30, [sp, #-0x10]!
00000000003e4c78	mov	x29, sp
00000000003e4c7c	bl	__ZN14ToolbarContext7GraphicC2ERK7CDColor
00000000003e4c80	adrp	x8, 705 ; 0x6a5000
00000000003e4c84	add	x8, x8, #0x2a0
00000000003e4c88	str	x8, [x0]
00000000003e4c8c	stp	xzr, xzr, [x0, #0x90]
00000000003e4c90	ldp	x29, x30, [sp], #0x10
00000000003e4c94	ret
```


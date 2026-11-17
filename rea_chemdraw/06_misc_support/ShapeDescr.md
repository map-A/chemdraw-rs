# 类反汇编规范：`ShapeDescr`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ShapeDescr::Offset(double, double)` | 15 | Medium |
| `ShapeDescr::Flip(bool, bool)` | 33 | Complex |
| `ShapeDescr::Frame() const` | 35 | Complex |
| `ShapeDescr::~ShapeDescr()` | 16 | Medium |
| `ShapeDescr::~ShapeDescr()` | 16 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ShapeDescr::Frame() const`

- **符号原名**：`__ZNK10ShapeDescr5FrameEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：35 行

```asm
00000000001ca478	movi.2d	v0, #0000000000000000
00000000001ca47c	stp	q0, q0, [x8]
00000000001ca480	ldp	x9, x10, [x0, #0x8]
00000000001ca484	cmp	x9, x10
00000000001ca488	b.eq	0x1ca500
00000000001ca48c	mov	x11, #0x0
00000000001ca490	movi	d0, #0000000000000000
00000000001ca494	movi	d1, #0000000000000000
00000000001ca498	movi	d2, #0000000000000000
00000000001ca49c	movi	d3, #0000000000000000
00000000001ca4a0	cbz	x11, 0x1ca4d8
00000000001ca4a4	add	x12, x9, x11
00000000001ca4a8	ldp	d4, d5, [x12]
00000000001ca4ac	fcmp	d3, d5
00000000001ca4b0	fcsel	d3, d3, d5, mi
00000000001ca4b4	fcmp	d2, d4
00000000001ca4b8	fcsel	d2, d2, d4, mi
00000000001ca4bc	stp	d3, d2, [x8]
00000000001ca4c0	fcmp	d1, d5
00000000001ca4c4	fcsel	d1, d1, d5, gt
00000000001ca4c8	str	d1, [x8, #0x10]
00000000001ca4cc	fcmp	d0, d4
00000000001ca4d0	fcsel	d0, d0, d4, gt
00000000001ca4d4	b	0x1ca4ec
00000000001ca4d8	ldp	d0, d1, [x9]
00000000001ca4dc	stp	d1, d0, [x8]
00000000001ca4e0	str	d1, [x8, #0x10]
00000000001ca4e4	fmov	d2, d0
00000000001ca4e8	fmov	d3, d1
00000000001ca4ec	add	x11, x11, #0x18
00000000001ca4f0	add	x12, x9, x11
00000000001ca4f4	cmp	x12, x10
00000000001ca4f8	b.ne	0x1ca4a0
00000000001ca4fc	str	d0, [x8, #0x18]
00000000001ca500	ret
```

### `ShapeDescr::Flip(bool, bool)`

- **符号原名**：`__ZN10ShapeDescr4FlipEbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：33 行

```asm
00000000001ca3f4	sub	sp, sp, #0x50
00000000001ca3f8	stp	x22, x21, [sp, #0x20]
00000000001ca3fc	stp	x20, x19, [sp, #0x30]
00000000001ca400	stp	x29, x30, [sp, #0x40]
00000000001ca404	add	x29, sp, #0x40
00000000001ca408	mov	x19, x2
00000000001ca40c	mov	x20, x1
00000000001ca410	mov	x21, x0
00000000001ca414	mov	x8, sp
00000000001ca418	bl	__ZNK10ShapeDescr5FrameEv
00000000001ca41c	ldp	x8, x9, [x21, #0x8]
00000000001ca420	cmp	x8, x9
00000000001ca424	b.eq	0x1ca464
00000000001ca428	ldp	d1, d0, [sp, #0x10]
00000000001ca42c	ldp	d3, d2, [sp]
00000000001ca430	cbz	w20, 0x1ca444
00000000001ca434	ldr	d4, [x8]
00000000001ca438	fsub	d4, d4, d2
00000000001ca43c	fsub	d4, d0, d4
00000000001ca440	str	d4, [x8]
00000000001ca444	cbz	w19, 0x1ca458
00000000001ca448	ldr	d4, [x8, #0x8]
00000000001ca44c	fsub	d4, d4, d3
00000000001ca450	fsub	d4, d1, d4
00000000001ca454	str	d4, [x8, #0x8]
00000000001ca458	add	x8, x8, #0x18
00000000001ca45c	cmp	x8, x9
00000000001ca460	b.ne	0x1ca430
00000000001ca464	ldp	x29, x30, [sp, #0x40]
00000000001ca468	ldp	x20, x19, [sp, #0x30]
00000000001ca46c	ldp	x22, x21, [sp, #0x20]
00000000001ca470	add	sp, sp, #0x50
00000000001ca474	ret
```

### `ShapeDescr::~ShapeDescr()`

- **符号原名**：`__ZN10ShapeDescrD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000001d2398	stp	x20, x19, [sp, #-0x20]!
00000000001d239c	stp	x29, x30, [sp, #0x10]
00000000001d23a0	add	x29, sp, #0x10
00000000001d23a4	mov	x19, x0
00000000001d23a8	adrp	x8, 1212 ; 0x68e000
00000000001d23ac	add	x8, x8, #0x7b8
00000000001d23b0	add	x8, x8, #0x10
00000000001d23b4	str	x8, [x0]
00000000001d23b8	ldr	x0, [x0, #0x8]
00000000001d23bc	cbz	x0, 0x1d23c8
00000000001d23c0	str	x0, [x19, #0x10]
00000000001d23c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001d23c8	mov	x0, x19
00000000001d23cc	ldp	x29, x30, [sp, #0x10]
00000000001d23d0	ldp	x20, x19, [sp], #0x20
00000000001d23d4	ret
```

### `ShapeDescr::~ShapeDescr()`

- **符号原名**：`__ZN10ShapeDescrD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000001d67a4	stp	x20, x19, [sp, #-0x20]!
00000000001d67a8	stp	x29, x30, [sp, #0x10]
00000000001d67ac	add	x29, sp, #0x10
00000000001d67b0	mov	x19, x0
00000000001d67b4	adrp	x8, 1208 ; 0x68e000
00000000001d67b8	add	x8, x8, #0x7b8
00000000001d67bc	add	x8, x8, #0x10
00000000001d67c0	str	x8, [x0]
00000000001d67c4	ldr	x0, [x0, #0x8]
00000000001d67c8	cbz	x0, 0x1d67d4
00000000001d67cc	str	x0, [x19, #0x10]
00000000001d67d0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001d67d4	mov	x0, x19
00000000001d67d8	ldp	x29, x30, [sp, #0x10]
00000000001d67dc	ldp	x20, x19, [sp], #0x20
00000000001d67e0	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `ShapeDescr::Offset(double, double)`

- **符号原名**：`__ZN10ShapeDescr6OffsetEdd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
00000000001ca3b8	ldp	x8, x9, [x0, #0x8]
00000000001ca3bc	cmp	x8, x9
00000000001ca3c0	b.eq	0x1ca3f0
00000000001ca3c4	mov.d	v0[1], v1[0]
00000000001ca3c8	movi	d1, #0000000000000000
00000000001ca3cc	ldr	q2, [x8]
00000000001ca3d0	fadd.2d	v2, v2, v0
00000000001ca3d4	str	q2, [x8]
00000000001ca3d8	ldr	d2, [x8, #0x10]
00000000001ca3dc	fadd	d2, d2, d1
00000000001ca3e0	str	d2, [x8, #0x10]
00000000001ca3e4	add	x8, x8, #0x18
00000000001ca3e8	cmp	x8, x9
00000000001ca3ec	b.ne	0x1ca3cc
00000000001ca3f0	ret
```


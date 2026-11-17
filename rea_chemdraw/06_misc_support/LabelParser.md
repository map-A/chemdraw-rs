# 类反汇编规范：`LabelParser`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：20

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `LabelParser::CanIgnoreParseResult()` | 41 | Complex |
| `LabelParser::GetContractedParser()` | 21 | Medium |
| `LabelParser::GetDerivedParser()` | 21 | Medium |
| `LabelParser::MarkChargeObjectsForTitle(CDText const*, CDObjectSet<CDObject>&, bool)` | 55 | Complex |
| `LabelParser::~LabelParser()` | 21 | Medium |
| `LabelParser::GetErrorString()` | 33 | Complex |
| `LabelParser::Transform(cs::MatrixTemplate2D<double> const&)` | 13 | Medium |
| `LabelParser::Transform(cs::MatrixTemplate3D<double> const&)` | 29 | Medium |
| `LabelParser::ResizeCaptions(cs::MatrixTemplate2D<double> const&, cs::MatrixTemplate2D<double> const*)` | 1 | Trivial/Inline |
| `LabelParser::Flip(FlipType, cs::PointTemplate3D<double> const&, bool)` | 46 | Complex |
| `LabelParser::IsValid() const` | 2 | Trivial/Inline |
| `LabelParser::Result()` | 14 | Medium |
| `LabelParser::NeedsClean() const` | 2 | Trivial/Inline |
| `LabelParser::SetClassification(CDXNodeType)` | 2 | Trivial/Inline |
| `LabelParser::NeedsClean(bool)` | 2 | Trivial/Inline |
| `LabelParser::CountElements(std::__1::vector<std::__1::pair<AtomTabEntry, double>, std::__1::allocator<std::__1::pair<AtomTabEntry, double>>>&, int&, int&) const` | 1 | Trivial/Inline |
| `LabelParser::IsContracted() const` | 2 | Trivial/Inline |
| `LabelParser::CountAlternatives()` | 2 | Trivial/Inline |
| `LabelParser::~LabelParser()` | 1 | Trivial/Inline |
| `LabelParser::~LabelParser()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `LabelParser::MarkChargeObjectsForTitle(CDText const*, CDObjectSet<CDObject>&, bool)`

- **符号原名**：`__ZN11LabelParser25MarkChargeObjectsForTitleEPK6CDTextR11CDObjectSetI8CDObjectEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：55 行

```asm
00000000003032a0	sub	sp, sp, #0x50
00000000003032a4	stp	x22, x21, [sp, #0x20]
00000000003032a8	stp	x20, x19, [sp, #0x30]
00000000003032ac	stp	x29, x30, [sp, #0x40]
00000000003032b0	add	x29, sp, #0x40
00000000003032b4	cbz	x0, 0x303368
00000000003032b8	mov	x19, x2
00000000003032bc	mov	x20, x1
00000000003032c0	mov	x21, x0
00000000003032c4	ldr	x22, [x0, #0x70]
00000000003032c8	add	x0, x22, #0x518
00000000003032cc	bl	__ZNK11CdSelection20RefreshCachedSymbolsEv
00000000003032d0	ldr	x8, [x22, #0x560]
00000000003032d4	ldr	x8, [x8, #0x10]
00000000003032d8	cbz	x8, 0x303368
00000000003032dc	ldr	x8, [x21, #0x70]
00000000003032e0	add	x0, x8, #0x518
00000000003032e4	bl	__ZNK11CdSelection16GetChargeEffectsEv
00000000003032e8	mov	x8, sp
00000000003032ec	mov	x1, x21
00000000003032f0	bl	__ZNK13ChargeEffects16GetObjectChargesEPK8CDObject
00000000003032f4	ldr	x8, [sp, #0x8]
00000000003032f8	ldr	x9, [sp, #0x10]
00000000003032fc	cmp	x8, x9
0000000000303300	b.eq	0x303368
0000000000303304	ldr	x1, [x8, #0x30]
0000000000303308	cbz	x1, 0x303330
000000000030330c	cbz	w19, 0x303328
0000000000303310	str	x1, [sp, #0x18]
0000000000303314	add	x1, sp, #0x18
0000000000303318	add	x2, sp, #0x18
000000000030331c	mov	x0, x20
0000000000303320	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000303324	b	0x303330
0000000000303328	mov	x0, x20
000000000030332c	bl	__ZN5CDSetI8CDObject16CDInstanceIDLessIS0_EE6removeEPS0_
0000000000303330	ldr	x9, [sp, #0x8]
0000000000303334	ldr	x10, [x9, #0x8]
0000000000303338	cbz	x10, 0x30334c
000000000030333c	mov	x8, x10
0000000000303340	ldr	x10, [x10]
0000000000303344	cbnz	x10, 0x30333c
0000000000303348	b	0x303360
000000000030334c	ldr	x8, [x9, #0x10]
0000000000303350	ldr	x10, [x8]
0000000000303354	cmp	x10, x9
0000000000303358	mov	x9, x8
000000000030335c	b.ne	0x30334c
0000000000303360	str	x8, [sp, #0x8]
0000000000303364	b	0x3032f8
0000000000303368	ldp	x29, x30, [sp, #0x40]
000000000030336c	ldp	x20, x19, [sp, #0x30]
0000000000303370	ldp	x22, x21, [sp, #0x20]
0000000000303374	add	sp, sp, #0x50
0000000000303378	ret
```

### `LabelParser::Flip(FlipType, cs::PointTemplate3D<double> const&, bool)`

- **符号原名**：`__ZN11LabelParser4FlipE8FlipTypeRKN2cs15PointTemplate3DIdEEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：46 行

```asm
000000000030d57c	stp	x22, x21, [sp, #-0x30]!
000000000030d580	stp	x20, x19, [sp, #0x10]
000000000030d584	stp	x29, x30, [sp, #0x20]
000000000030d588	add	x29, sp, #0x20
000000000030d58c	mov	x19, x3
000000000030d590	mov	x20, x0
000000000030d594	ldp	x9, x8, [x0, #0x8]
000000000030d598	cmp	x9, x8
000000000030d59c	b.eq	0x30d5f0
000000000030d5a0	add	x9, x9, #0x20
000000000030d5a4	fmov	d0, #2.00000000
000000000030d5a8	add	x10, x2, #0x8
000000000030d5ac	add	x11, x9, #0x8
000000000030d5b0	cmp	w1, #0x0
000000000030d5b4	csel	x11, x11, x9, eq
000000000030d5b8	csel	x10, x10, x2, eq
000000000030d5bc	ldr	d1, [x10]
000000000030d5c0	ldr	d2, [x11]
000000000030d5c4	fnmsub	d1, d1, d0, d2
000000000030d5c8	str	d1, [x11]
000000000030d5cc	cbz	w19, 0x30d5e0
000000000030d5d0	ldr	d1, [x2, #0x10]
000000000030d5d4	ldr	d2, [x9, #0x10]
000000000030d5d8	fnmsub	d1, d1, d0, d2
000000000030d5dc	str	d1, [x9, #0x10]
000000000030d5e0	add	x10, x9, #0xb0
000000000030d5e4	add	x9, x9, #0xd0
000000000030d5e8	cmp	x10, x8
000000000030d5ec	b.ne	0x30d5a8
000000000030d5f0	ldp	x21, x8, [x20, #0x20]
000000000030d5f4	cmp	x21, x8
000000000030d5f8	b.eq	0x30d624
000000000030d5fc	ldrb	w9, [x21, #0x4]
000000000030d600	cmp	w9, #0x1
000000000030d604	ccmp	w19, #0x0, #0x4, eq
000000000030d608	b.eq	0x30d61c
000000000030d60c	ldrsb	w0, [x21, #0x5]
000000000030d610	bl	__Z17ReverseStereoBonda
000000000030d614	strb	w0, [x21, #0x5]
000000000030d618	ldr	x8, [x20, #0x28]
000000000030d61c	add	x21, x21, #0x6
000000000030d620	b	0x30d5f4
000000000030d624	ldp	x29, x30, [sp, #0x20]
000000000030d628	ldp	x20, x19, [sp, #0x10]
000000000030d62c	ldp	x22, x21, [sp], #0x30
000000000030d630	ret
```

### `LabelParser::CanIgnoreParseResult()`

- **符号原名**：`__ZN11LabelParser20CanIgnoreParseResultEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：41 行

```asm
0000000000303154	stp	x20, x19, [sp, #-0x20]!
0000000000303158	stp	x29, x30, [sp, #0x10]
000000000030315c	add	x29, sp, #0x10
0000000000303160	mov	x20, x0
0000000000303164	ldr	x8, [x0]
0000000000303168	ldr	x8, [x8, #0x28]
000000000030316c	blr	x8
0000000000303170	mov	x19, x0
0000000000303174	mov	w0, #0x1
0000000000303178	cmp	w19, #0xe
000000000030317c	b.gt	0x3031cc
0000000000303180	cbz	w19, 0x3031ec
0000000000303184	cmp	w19, #0x1
0000000000303188	b.ne	0x3031d8
000000000030318c	ldrb	w8, [x20, #0x38]
0000000000303190	cbnz	w8, 0x3031a4
0000000000303194	ldr	x8, [x20]
0000000000303198	ldr	x8, [x8, #0x10]
000000000030319c	mov	x0, x20
00000000003031a0	blr	x8
00000000003031a4	ldp	x9, x8, [x20, #0x8]
00000000003031a8	sub	x8, x8, x9
00000000003031ac	lsr	x8, x8, #4
00000000003031b0	mov	w9, #0x4ec5
00000000003031b4	movk	w9, #0xc4ec, lsl #16
00000000003031b8	mul	w8, w8, w9
00000000003031bc	cmp	w8, #0x0
00000000003031c0	b.le	0x3031e4
00000000003031c4	mov	w0, #0x1
00000000003031c8	b	0x3031ec
00000000003031cc	cmp	w19, #0xf
00000000003031d0	ccmp	w19, #0x18, #0x4, ne
00000000003031d4	b.eq	0x3031ec
00000000003031d8	sub	w8, w19, #0x19
00000000003031dc	cmp	w8, #0x2
00000000003031e0	b.lo	0x3031c4
00000000003031e4	cmp	w19, #0x17
00000000003031e8	cset	w0, eq
00000000003031ec	ldp	x29, x30, [sp, #0x10]
00000000003031f0	ldp	x20, x19, [sp], #0x20
00000000003031f4	ret
```

### `LabelParser::GetErrorString()`

- **符号原名**：`__ZN11LabelParser14GetErrorStringEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：33 行

```asm
000000000030b54c	sub	sp, sp, #0x50
000000000030b550	stp	x22, x21, [sp, #0x20]
000000000030b554	stp	x20, x19, [sp, #0x30]
000000000030b558	stp	x29, x30, [sp, #0x40]
000000000030b55c	add	x29, sp, #0x40
000000000030b560	mov	x19, x8
000000000030b564	ldr	w20, [x0, #0x3c]
000000000030b568	cbz	w20, 0x30b5a8
000000000030b56c	mov	x21, sp
000000000030b570	mov	x8, sp
000000000030b574	mov	w0, #0x22
000000000030b578	bl	__Z18Rsrc_GetStringListi
000000000030b57c	ldp	x9, x8, [sp]
000000000030b580	sub	x8, x8, x9
000000000030b584	asr	x8, x8, #3
000000000030b588	mov	x9, #-0x5555555555555556
000000000030b58c	movk	x9, #0xaaab
000000000030b590	mul	x22, x8, x9
000000000030b594	str	x21, [sp, #0x18]
000000000030b598	add	x0, sp, #0x18
000000000030b59c	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000030b5a0	cmp	x22, x20
000000000030b5a4	b.hs	0x30b5ac
000000000030b5a8	mov	w20, #0x5
000000000030b5ac	mov	x8, x19
000000000030b5b0	mov	w0, #0x22
000000000030b5b4	mov	x1, x20
000000000030b5b8	bl	__Z22Rsrc_GetStringFromListii
000000000030b5bc	ldp	x29, x30, [sp, #0x40]
000000000030b5c0	ldp	x20, x19, [sp, #0x30]
000000000030b5c4	ldp	x22, x21, [sp, #0x20]
000000000030b5c8	add	sp, sp, #0x50
000000000030b5cc	ret
```

### `LabelParser::Transform(cs::MatrixTemplate3D<double> const&)`

- **符号原名**：`__ZN11LabelParser9TransformERKN2cs16MatrixTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
000000000030cb40	sub	sp, sp, #0x50
000000000030cb44	stp	x22, x21, [sp, #0x20]
000000000030cb48	stp	x20, x19, [sp, #0x30]
000000000030cb4c	stp	x29, x30, [sp, #0x40]
000000000030cb50	add	x29, sp, #0x40
000000000030cb54	ldp	x8, x9, [x0, #0x8]
000000000030cb58	cmp	x8, x9
000000000030cb5c	b.eq	0x30cba0
000000000030cb60	mov	x19, x1
000000000030cb64	mov	x20, x0
000000000030cb68	add	x21, x8, #0x20
000000000030cb6c	mov	x8, sp
000000000030cb70	mov	x0, x19
000000000030cb74	mov	x1, x21
000000000030cb78	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
000000000030cb7c	ldr	q0, [sp]
000000000030cb80	str	q0, [x21]
000000000030cb84	ldr	d0, [sp, #0x10]
000000000030cb88	str	d0, [x21, #0x10]
000000000030cb8c	ldr	x8, [x20, #0x10]
000000000030cb90	add	x9, x21, #0xb0
000000000030cb94	add	x21, x21, #0xd0
000000000030cb98	cmp	x9, x8
000000000030cb9c	b.ne	0x30cb6c
000000000030cba0	ldp	x29, x30, [sp, #0x40]
000000000030cba4	ldp	x20, x19, [sp, #0x30]
000000000030cba8	ldp	x22, x21, [sp, #0x20]
000000000030cbac	add	sp, sp, #0x50
000000000030cbb0	ret
```

### `LabelParser::GetContractedParser()`

- **符号原名**：`__ZN11LabelParser19GetContractedParserEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
00000000003031f8	stp	x20, x19, [sp, #-0x20]!
00000000003031fc	stp	x29, x30, [sp, #0x10]
0000000000303200	add	x29, sp, #0x10
0000000000303204	mov	x19, x0
0000000000303208	ldr	x8, [x0]
000000000030320c	ldr	x8, [x8, #0x70]
0000000000303210	blr	x8
0000000000303214	cbz	w0, 0x30323c
0000000000303218	adrp	x1, 921 ; 0x69c000
000000000030321c	add	x1, x1, #0x570
0000000000303220	adrp	x2, 921 ; 0x69c000
0000000000303224	add	x2, x2, #0x628
0000000000303228	mov	x0, x19
000000000030322c	mov	x3, #0x0
0000000000303230	ldp	x29, x30, [sp, #0x10]
0000000000303234	ldp	x20, x19, [sp], #0x20
0000000000303238	b	0x575a64 ; symbol stub for: ___dynamic_cast
000000000030323c	mov	x0, #0x0
0000000000303240	ldp	x29, x30, [sp, #0x10]
0000000000303244	ldp	x20, x19, [sp], #0x20
0000000000303248	ret
```

### `LabelParser::GetDerivedParser()`

- **符号原名**：`__ZN11LabelParser16GetDerivedParserEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
000000000030324c	stp	x20, x19, [sp, #-0x20]!
0000000000303250	stp	x29, x30, [sp, #0x10]
0000000000303254	add	x29, sp, #0x10
0000000000303258	mov	x19, x0
000000000030325c	ldr	x8, [x0]
0000000000303260	ldr	x8, [x8, #0x70]
0000000000303264	blr	x8
0000000000303268	tbz	w0, #0x0, 0x30327c
000000000030326c	mov	x0, #0x0
0000000000303270	ldp	x29, x30, [sp, #0x10]
0000000000303274	ldp	x20, x19, [sp], #0x20
0000000000303278	ret
000000000030327c	adrp	x1, 921 ; 0x69c000
0000000000303280	add	x1, x1, #0x570
0000000000303284	adrp	x2, 921 ; 0x69c000
0000000000303288	add	x2, x2, #0x610
000000000030328c	mov	x0, x19
0000000000303290	mov	x3, #0x0
0000000000303294	ldp	x29, x30, [sp, #0x10]
0000000000303298	ldp	x20, x19, [sp], #0x20
000000000030329c	b	0x575a64 ; symbol stub for: ___dynamic_cast
```

### `LabelParser::~LabelParser()`

- **符号原名**：`__ZN11LabelParserD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
0000000000305ce0	sub	sp, sp, #0x30
0000000000305ce4	stp	x20, x19, [sp, #0x10]
0000000000305ce8	stp	x29, x30, [sp, #0x20]
0000000000305cec	add	x29, sp, #0x20
0000000000305cf0	mov	x19, x0
0000000000305cf4	adrp	x8, 919 ; 0x69c000
0000000000305cf8	add	x8, x8, #0x4e0
0000000000305cfc	str	x8, [x0]
0000000000305d00	ldr	x0, [x0, #0x20]
0000000000305d04	cbz	x0, 0x305d10
0000000000305d08	str	x0, [x19, #0x28]
0000000000305d0c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000305d10	add	x8, x19, #0x8
0000000000305d14	str	x8, [sp, #0x8]
0000000000305d18	add	x0, sp, #0x8
0000000000305d1c	bl	__ZNSt3__16vectorI12AtomTabEntryNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000305d20	mov	x0, x19
0000000000305d24	ldp	x29, x30, [sp, #0x20]
0000000000305d28	ldp	x20, x19, [sp, #0x10]
0000000000305d2c	add	sp, sp, #0x30
0000000000305d30	ret
```

### `LabelParser::Result()`

- **符号原名**：`__ZN11LabelParser6ResultEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
000000000030d780	stp	x20, x19, [sp, #-0x20]!
000000000030d784	stp	x29, x30, [sp, #0x10]
000000000030d788	add	x29, sp, #0x10
000000000030d78c	mov	x19, x0
000000000030d790	ldrb	w8, [x0, #0x38]
000000000030d794	cbnz	w8, 0x30d7a8
000000000030d798	ldr	x8, [x19]
000000000030d79c	ldr	x8, [x8, #0x10]
000000000030d7a0	mov	x0, x19
000000000030d7a4	blr	x8
000000000030d7a8	ldr	w0, [x19, #0x3c]
000000000030d7ac	ldp	x29, x30, [sp, #0x10]
000000000030d7b0	ldp	x20, x19, [sp], #0x20
000000000030d7b4	ret
```

### `LabelParser::Transform(cs::MatrixTemplate2D<double> const&)`

- **符号原名**：`__ZN11LabelParser9TransformERKN2cs16MatrixTemplate2DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
000000000030cb0c	ldp	x8, x9, [x0, #0x8]
000000000030cb10	cmp	x8, x9
000000000030cb14	b.eq	0x30cb3c
000000000030cb18	ldp	d0, d1, [x8, #0x20]
000000000030cb1c	ldp	q2, q3, [x1]
000000000030cb20	fmul.2d	v1, v3, v1[0]
000000000030cb24	fmla.2d	v1, v2, v0[0]
000000000030cb28	ldr	q0, [x1, #0x20]
000000000030cb2c	fadd.2d	v0, v0, v1
000000000030cb30	str	q0, [x8, #0x20]
000000000030cb34	add	x8, x8, #0xd0
000000000030cb38	b	0x30cb10
000000000030cb3c	ret
```


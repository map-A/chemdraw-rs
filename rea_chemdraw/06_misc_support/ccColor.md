# 类反汇编规范：`ccColor`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccColor::ColorType() const` | 33 | Complex |
| `ccColor::IsPrimaryColor() const` | 7 | Medium |
| `ccColor::IsSecondaryColor() const` | 7 | Medium |
| `ccColor::IsTertiaryColor() const` | 7 | Medium |
| `ccColor::ColorSlop(ccColorType) const` | 44 | Complex |
| `ccColor::RemoveColorSlop(ccColorType)` | 51 | Complex |
| `ccColor::IsValid() const` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccColor::RemoveColorSlop(ccColorType)`

- **符号原名**：`__ZN7ccColor15RemoveColorSlopE11ccColorType`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：51 行

```asm
0000000000030220	mov	w8, #0x40
0000000000030224	mov	w9, #0x80
0000000000030228	cmp	w1, #0x1
000000000003022c	csel	w8, w9, w8, eq
0000000000030230	mov	w9, #0x100
0000000000030234	cmp	w1, #0x0
0000000000030238	csel	w8, w9, w8, eq
000000000003023c	ldrb	w9, [x0, #0x4]
0000000000030240	cmp	w8, w9
0000000000030244	csel	w10, wzr, w8, hi
0000000000030248	sub	w10, w9, w10
000000000003024c	sub	w11, w8, #0x1
0000000000030250	sub	w12, w8, w10, uxtb
0000000000030254	cmp	w12, w10, uxtb
0000000000030258	csel	w12, wzr, w8, gt
000000000003025c	sub	w12, w12, w10
0000000000030260	cmp	w11, w10, uxtb
0000000000030264	csel	w10, wzr, w12, eq
0000000000030268	add	w9, w10, w9
000000000003026c	strb	w9, [x0, #0x4]
0000000000030270	ldrb	w10, [x0, #0x5]
0000000000030274	cmp	w8, w10
0000000000030278	csel	w12, wzr, w8, hi
000000000003027c	sub	w12, w10, w12
0000000000030280	sub	w13, w8, w12, uxtb
0000000000030284	cmp	w13, w12, uxtb
0000000000030288	csel	w13, wzr, w8, gt
000000000003028c	sub	w13, w13, w12
0000000000030290	cmp	w11, w12, uxtb
0000000000030294	csel	w12, wzr, w13, eq
0000000000030298	add	w10, w12, w10
000000000003029c	strb	w10, [x0, #0x5]
00000000000302a0	ldrb	w12, [x0, #0x6]
00000000000302a4	cmp	w8, w12
00000000000302a8	csel	w13, wzr, w8, hi
00000000000302ac	sub	w13, w12, w13
00000000000302b0	sub	w14, w8, w13, uxtb
00000000000302b4	cmp	w14, w13, uxtb
00000000000302b8	csel	w8, wzr, w8, gt
00000000000302bc	sub	w8, w8, w13
00000000000302c0	cmp	w11, w13, uxtb
00000000000302c4	csel	w8, wzr, w8, eq
00000000000302c8	add	w8, w8, w12
00000000000302cc	strb	w8, [x0, #0x6]
00000000000302d0	and	w9, w9, #0xff
00000000000302d4	and	w10, w10, #0xff
00000000000302d8	bfi	w9, w10, #8, #8
00000000000302dc	and	w8, w8, #0xff
00000000000302e0	bfi	w9, w8, #16, #8
00000000000302e4	str	w9, [x0]
00000000000302e8	ret
```

### `ccColor::ColorSlop(ccColorType) const`

- **符号原名**：`__ZNK7ccColor9ColorSlopE11ccColorType`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
0000000000030170	mov	w8, #0x40
0000000000030174	mov	w9, #0x80
0000000000030178	cmp	w1, #0x1
000000000003017c	csel	w8, w9, w8, eq
0000000000030180	mov	w9, #0x100
0000000000030184	cmp	w1, #0x0
0000000000030188	csel	w8, w9, w8, eq
000000000003018c	sub	w9, w8, #0x1
0000000000030190	ldrb	w10, [x0, #0x4]
0000000000030194	fmov	s0, w10
0000000000030198	ldrb	w10, [x0, #0x5]
000000000003019c	mov.s	v0[1], w10
00000000000301a0	movi	d1, #0x0000ff000000ff
00000000000301a4	dup.2s	v2, w8
00000000000301a8	cmhi.2s	v3, v2, v0
00000000000301ac	bic.8b	v3, v2, v3
00000000000301b0	sub.2s	v0, v0, v3
00000000000301b4	and.8b	v0, v0, v1
00000000000301b8	dup.2s	v1, w9
00000000000301bc	cmeq.2s	v1, v1, v0
00000000000301c0	sub.2s	v3, v2, v0
00000000000301c4	cmgt.2s	v3, v3, v0
00000000000301c8	bic.8b	v2, v2, v3
00000000000301cc	sub.2s	v0, v0, v2
00000000000301d0	bic.8b	v0, v0, v1
00000000000301d4	abs.2s	v0, v0
00000000000301d8	dup.2s	v1, v0[1]
00000000000301dc	add.2s	v0, v1, v0
00000000000301e0	fmov	w10, s0
00000000000301e4	ldrb	w11, [x0, #0x6]
00000000000301e8	cmp	w8, w11
00000000000301ec	csel	w12, wzr, w8, hi
00000000000301f0	sub	w11, w11, w12
00000000000301f4	and	w12, w11, #0xff
00000000000301f8	sub	w13, w8, w11, uxtb
00000000000301fc	cmp	w13, w11, uxtb
0000000000030200	csel	w8, wzr, w8, gt
0000000000030204	sub	w8, w12, w8
0000000000030208	cmp	w9, w11, uxtb
000000000003020c	csel	w8, wzr, w8, eq
0000000000030210	cmp	w8, #0x0
0000000000030214	cneg	w8, w8, mi
0000000000030218	add	w0, w10, w8
000000000003021c	ret
```

### `ccColor::ColorType() const`

- **符号原名**：`__ZNK7ccColor9ColorTypeEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：33 行

```asm
0000000000030098	ldrb	w8, [x0, #0x4]
000000000003009c	add	w9, w8, #0x1
00000000000300a0	and	w9, w9, #0xff
00000000000300a4	sub	w8, w8, #0x7f
00000000000300a8	and	w8, w8, #0xff
00000000000300ac	cmp	w8, #0x2
00000000000300b0	mov	w8, #0x1
00000000000300b4	cinc	w10, w8, hs
00000000000300b8	cmp	w9, #0x2
00000000000300bc	csel	w9, wzr, w10, lo
00000000000300c0	ldrb	w10, [x0, #0x5]
00000000000300c4	add	w11, w10, #0x1
00000000000300c8	and	w11, w11, #0xff
00000000000300cc	sub	w10, w10, #0x7f
00000000000300d0	and	w10, w10, #0xff
00000000000300d4	cmp	w10, #0x2
00000000000300d8	cinc	w10, w8, hs
00000000000300dc	cmp	w11, #0x2
00000000000300e0	csel	w10, wzr, w10, lo
00000000000300e4	ldrb	w11, [x0, #0x6]
00000000000300e8	add	w12, w11, #0x1
00000000000300ec	and	w12, w12, #0xff
00000000000300f0	sub	w11, w11, #0x7f
00000000000300f4	and	w11, w11, #0xff
00000000000300f8	cmp	w11, #0x2
00000000000300fc	cinc	w8, w8, hs
0000000000030100	cmp	w12, #0x2
0000000000030104	csel	w8, wzr, w8, lo
0000000000030108	cmp	w9, w10
000000000003010c	csel	w9, w9, w10, hi
0000000000030110	cmp	w9, w8
0000000000030114	csel	w0, w9, w8, hi
0000000000030118	ret
```

### `ccColor::IsPrimaryColor() const`

- **符号原名**：`__ZNK7ccColor14IsPrimaryColorEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
000000000003011c	stp	x29, x30, [sp, #-0x10]!
0000000000030120	mov	x29, sp
0000000000030124	bl	__ZNK7ccColor9ColorTypeEv
0000000000030128	cmp	w0, #0x0
000000000003012c	cset	w0, eq
0000000000030130	ldp	x29, x30, [sp], #0x10
0000000000030134	ret
```

### `ccColor::IsSecondaryColor() const`

- **符号原名**：`__ZNK7ccColor16IsSecondaryColorEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
0000000000030138	stp	x29, x30, [sp, #-0x10]!
000000000003013c	mov	x29, sp
0000000000030140	bl	__ZNK7ccColor9ColorTypeEv
0000000000030144	cmp	w0, #0x1
0000000000030148	cset	w0, eq
000000000003014c	ldp	x29, x30, [sp], #0x10
0000000000030150	ret
```

### `ccColor::IsTertiaryColor() const`

- **符号原名**：`__ZNK7ccColor15IsTertiaryColorEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
0000000000030154	stp	x29, x30, [sp, #-0x10]!
0000000000030158	mov	x29, sp
000000000003015c	bl	__ZNK7ccColor9ColorTypeEv
0000000000030160	cmp	w0, #0x2
0000000000030164	cset	w0, eq
0000000000030168	ldp	x29, x30, [sp], #0x10
000000000003016c	ret
```

### `ccColor::IsValid() const`

- **符号原名**：`__ZNK7ccColor7IsValidEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000030330	ldp	w8, w9, [x0]
0000000000030334	and	w9, w9, #0xffffff
0000000000030338	cmp	w9, w8
000000000003033c	cset	w0, eq
0000000000030340	ret
```


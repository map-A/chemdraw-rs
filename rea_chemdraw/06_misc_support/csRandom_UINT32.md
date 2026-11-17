# 类反汇编规范：`csRandom_UINT32`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `csRandom_UINT32::GetRandomUINT16()` | 9 | Medium |
| `csRandom_UINT32::GetRandomUINT32()` | 11 | Medium |
| `csRandom_UINT32::Probable(double const&)` | 16 | Medium |
| `csRandom_UINT32::operator()(unsigned int, unsigned int)` | 22 | Medium |
| `csRandom_UINT32::operator()()` | 23 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `csRandom_UINT32::operator()()`

- **符号原名**：`__ZN15csRandom_UINT32clEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
00000000004af1a8	ldp	w9, w8, [x0]
00000000004af1ac	mov	w10, #0x43fd
00000000004af1b0	movk	w10, #0x3, lsl #16
00000000004af1b4	mov	w11, #0x9ec3
00000000004af1b8	movk	w11, #0x26, lsl #16
00000000004af1bc	madd	w9, w9, w10, w11
00000000004af1c0	madd	w10, w9, w10, w11
00000000004af1c4	str	w10, [x0]
00000000004af1c8	bfxil	w9, w10, #16, #16
00000000004af1cc	ldr	s0, [x0, #0x8]
00000000004af1d0	ucvtf	d0, d0
00000000004af1d4	ucvtf	d1, w8
00000000004af1d8	fsub	d0, d0, d1
00000000004af1dc	fmov	d1, #1.00000000
00000000004af1e0	fadd	d0, d0, d1
00000000004af1e4	ucvtf	d1, w9
00000000004af1e8	mov	x9, #0x3df0000000000000
00000000004af1ec	fmov	d2, x9
00000000004af1f0	fmul	d0, d0, d2
00000000004af1f4	fmul	d0, d0, d1
00000000004af1f8	fcvtzu	w9, d0
00000000004af1fc	add	w0, w8, w9
00000000004af200	ret
```

### `csRandom_UINT32::operator()(unsigned int, unsigned int)`

- **符号原名**：`__ZN15csRandom_UINT32clEjj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
00000000004af150	ldr	w8, [x0]
00000000004af154	mov	w9, #0x43fd
00000000004af158	movk	w9, #0x3, lsl #16
00000000004af15c	mov	w10, #0x9ec3
00000000004af160	movk	w10, #0x26, lsl #16
00000000004af164	madd	w8, w8, w9, w10
00000000004af168	madd	w9, w8, w9, w10
00000000004af16c	str	w9, [x0]
00000000004af170	bfxil	w8, w9, #16, #16
00000000004af174	ucvtf	d0, w2
00000000004af178	ucvtf	d1, w1
00000000004af17c	fsub	d0, d0, d1
00000000004af180	fmov	d1, #1.00000000
00000000004af184	fadd	d0, d0, d1
00000000004af188	ucvtf	d1, w8
00000000004af18c	mov	x8, #0x3df0000000000000
00000000004af190	fmov	d2, x8
00000000004af194	fmul	d0, d0, d2
00000000004af198	fmul	d0, d0, d1
00000000004af19c	fcvtzu	w8, d0
00000000004af1a0	add	w0, w8, w1
00000000004af1a4	ret
```

### `csRandom_UINT32::Probable(double const&)`

- **符号原名**：`__ZN15csRandom_UINT328ProbableERKd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000004af110	ldr	w8, [x0]
00000000004af114	mov	w9, #0x43fd
00000000004af118	movk	w9, #0x3, lsl #16
00000000004af11c	mov	w10, #0x9ec3
00000000004af120	movk	w10, #0x26, lsl #16
00000000004af124	madd	w8, w8, w9, w10
00000000004af128	str	w8, [x0]
00000000004af12c	lsr	w8, w8, #16
00000000004af130	ucvtf	d0, w8
00000000004af134	ldr	d1, [x1]
00000000004af138	adrp	x8, 1193 ; 0x958000
00000000004af13c	ldr	d2, [x8, #0x798]
00000000004af140	fmul	d1, d1, d2
00000000004af144	fcmp	d1, d0
00000000004af148	cset	w0, gt
00000000004af14c	ret
```

### `csRandom_UINT32::GetRandomUINT32()`

- **符号原名**：`__ZN15csRandom_UINT3215GetRandomUINT32Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
00000000004af0e4	ldr	w8, [x0]
00000000004af0e8	mov	w9, #0x43fd
00000000004af0ec	movk	w9, #0x3, lsl #16
00000000004af0f0	mov	w10, #0x9ec3
00000000004af0f4	movk	w10, #0x26, lsl #16
00000000004af0f8	madd	w8, w8, w9, w10
00000000004af0fc	madd	w9, w8, w9, w10
00000000004af100	str	w9, [x0]
00000000004af104	bfxil	w8, w9, #16, #16
00000000004af108	mov	x0, x8
00000000004af10c	ret
```

### `csRandom_UINT32::GetRandomUINT16()`

- **符号原名**：`__ZN15csRandom_UINT3215GetRandomUINT16Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
00000000004af0c0	ldr	w8, [x0]
00000000004af0c4	mov	w9, #0x43fd
00000000004af0c8	movk	w9, #0x3, lsl #16
00000000004af0cc	mov	w10, #0x9ec3
00000000004af0d0	movk	w10, #0x26, lsl #16
00000000004af0d4	madd	w8, w8, w9, w10
00000000004af0d8	str	w8, [x0]
00000000004af0dc	lsr	w0, w8, #16
00000000004af0e0	ret
```


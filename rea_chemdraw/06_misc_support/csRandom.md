# 类反汇编规范：`csRandom`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `csRandom::GetRandomUINT16()` | 9 | Medium |
| `csRandom::GetRandomUINT32()` | 11 | Medium |
| `csRandom::Probable(double const&)` | 16 | Medium |
| `csRandom::operator()(int, int)` | 22 | Medium |
| `csRandom::operator()()` | 23 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `csRandom::operator()()`

- **符号原名**：`__ZN8csRandomclEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
00000000004af064	ldp	w9, w8, [x0, #0x4]
00000000004af068	ldr	w10, [x0]
00000000004af06c	mov	w11, #0x43fd
00000000004af070	movk	w11, #0x3, lsl #16
00000000004af074	mov	w12, #0x9ec3
00000000004af078	movk	w12, #0x26, lsl #16
00000000004af07c	madd	w10, w10, w11, w12
00000000004af080	madd	w11, w10, w11, w12
00000000004af084	str	w11, [x0]
00000000004af088	bfxil	w10, w11, #16, #16
00000000004af08c	scvtf	d0, w8
00000000004af090	scvtf	d1, w9
00000000004af094	fsub	d0, d0, d1
00000000004af098	fmov	d1, #1.00000000
00000000004af09c	fadd	d0, d0, d1
00000000004af0a0	ucvtf	d1, w10
00000000004af0a4	mov	x8, #0x3df0000000000000
00000000004af0a8	fmov	d2, x8
00000000004af0ac	fmul	d1, d1, d2
00000000004af0b0	fmul	d0, d0, d1
00000000004af0b4	fcvtzs	w8, d0
00000000004af0b8	add	w0, w9, w8
00000000004af0bc	ret
```

### `csRandom::operator()(int, int)`

- **符号原名**：`__ZN8csRandomclEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
00000000004af00c	ldr	w8, [x0]
00000000004af010	mov	w9, #0x43fd
00000000004af014	movk	w9, #0x3, lsl #16
00000000004af018	mov	w10, #0x9ec3
00000000004af01c	movk	w10, #0x26, lsl #16
00000000004af020	madd	w8, w8, w9, w10
00000000004af024	madd	w9, w8, w9, w10
00000000004af028	str	w9, [x0]
00000000004af02c	bfxil	w8, w9, #16, #16
00000000004af030	scvtf	d0, w2
00000000004af034	scvtf	d1, w1
00000000004af038	fsub	d0, d0, d1
00000000004af03c	fmov	d1, #1.00000000
00000000004af040	fadd	d0, d0, d1
00000000004af044	ucvtf	d1, w8
00000000004af048	mov	x8, #0x3df0000000000000
00000000004af04c	fmov	d2, x8
00000000004af050	fmul	d1, d1, d2
00000000004af054	fmul	d0, d0, d1
00000000004af058	fcvtzs	w8, d0
00000000004af05c	add	w0, w8, w1
00000000004af060	ret
```

### `csRandom::Probable(double const&)`

- **符号原名**：`__ZN8csRandom8ProbableERKd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000004aefcc	ldr	w8, [x0]
00000000004aefd0	mov	w9, #0x43fd
00000000004aefd4	movk	w9, #0x3, lsl #16
00000000004aefd8	mov	w10, #0x9ec3
00000000004aefdc	movk	w10, #0x26, lsl #16
00000000004aefe0	madd	w8, w8, w9, w10
00000000004aefe4	str	w8, [x0]
00000000004aefe8	lsr	w8, w8, #16
00000000004aefec	ucvtf	d0, w8
00000000004aeff0	ldr	d1, [x1]
00000000004aeff4	adrp	x8, 1194 ; 0x958000
00000000004aeff8	ldr	d2, [x8, #0x798]
00000000004aeffc	fmul	d1, d1, d2
00000000004af000	fcmp	d1, d0
00000000004af004	cset	w0, gt
00000000004af008	ret
```

### `csRandom::GetRandomUINT32()`

- **符号原名**：`__ZN8csRandom15GetRandomUINT32Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
00000000004aefa0	ldr	w8, [x0]
00000000004aefa4	mov	w9, #0x43fd
00000000004aefa8	movk	w9, #0x3, lsl #16
00000000004aefac	mov	w10, #0x9ec3
00000000004aefb0	movk	w10, #0x26, lsl #16
00000000004aefb4	madd	w8, w8, w9, w10
00000000004aefb8	madd	w9, w8, w9, w10
00000000004aefbc	str	w9, [x0]
00000000004aefc0	bfxil	w8, w9, #16, #16
00000000004aefc4	mov	x0, x8
00000000004aefc8	ret
```

### `csRandom::GetRandomUINT16()`

- **符号原名**：`__ZN8csRandom15GetRandomUINT16Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
00000000004aef7c	ldr	w8, [x0]
00000000004aef80	mov	w9, #0x43fd
00000000004aef84	movk	w9, #0x3, lsl #16
00000000004aef88	mov	w10, #0x9ec3
00000000004aef8c	movk	w10, #0x26, lsl #16
00000000004aef90	madd	w8, w8, w9, w10
00000000004aef94	str	w8, [x0]
00000000004aef98	lsr	w0, w8, #16
00000000004aef9c	ret
```


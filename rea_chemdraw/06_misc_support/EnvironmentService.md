# 类反汇编规范：`EnvironmentService`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `EnvironmentService::GetEOLIndex() const` | 10 | Medium |
| `EnvironmentService::GetContrastingSelectionColor(CDColor const&) const` | 57 | Complex |
| `EnvironmentService::GetSelectionColor() const` | 8 | Medium |
| `EnvironmentService::~EnvironmentService()` | 1 | Trivial/Inline |
| `EnvironmentService::~EnvironmentService()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `EnvironmentService::GetContrastingSelectionColor(CDColor const&) const`

- **符号原名**：`__ZNK18EnvironmentService28GetContrastingSelectionColorERK7CDColor`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：57 行

```asm
00000000000eec14	sub	sp, sp, #0x40
00000000000eec18	stp	x20, x19, [sp, #0x20]
00000000000eec1c	stp	x29, x30, [sp, #0x30]
00000000000eec20	add	x29, sp, #0x30
00000000000eec24	mov	x20, x1
00000000000eec28	mov	x19, x8
00000000000eec2c	ldr	x8, [x0]
00000000000eec30	ldr	x9, [x8, #0x28]
00000000000eec34	add	x8, sp, #0x10
00000000000eec38	blr	x9
00000000000eec3c	ldrh	w8, [sp, #0x10]
00000000000eec40	ldrh	w9, [x20]
00000000000eec44	sub	w8, w8, w9
00000000000eec48	scvtf	d0, w8
00000000000eec4c	ldrh	w8, [sp, #0x12]
00000000000eec50	ldrh	w9, [x20, #0x2]
00000000000eec54	sub	w8, w8, w9
00000000000eec58	scvtf	d1, w8
00000000000eec5c	ldrh	w8, [sp, #0x14]
00000000000eec60	ldrh	w9, [x20, #0x4]
00000000000eec64	sub	w8, w8, w9
00000000000eec68	scvtf	d2, w8
00000000000eec6c	fmul	d1, d1, d1
00000000000eec70	fmadd	d0, d0, d0, d1
00000000000eec74	fmadd	d0, d2, d2, d0
00000000000eec78	fsqrt	d0, d0
00000000000eec7c	adrp	x8, 1181 ; 0x58b000
00000000000eec80	ldr	d1, [x8, #0x4d8]
00000000000eec84	fcmp	d0, d1
00000000000eec88	b.pl	0xeecdc
00000000000eec8c	adrp	x1, 1181 ; 0x58b000
00000000000eec90	add	x1, x1, #0x4e8
00000000000eec94	mov	x0, x19
00000000000eec98	bl	__ZN7CDColorC1ERK8RGBColor
00000000000eec9c	mov	x0, x20
00000000000eeca0	bl	__Z14Color_RGBToHSLRK8RGBColor
00000000000eeca4	ubfx	x8, x0, #32, #16
00000000000eeca8	cmp	w8, #0x8, lsl #12
00000000000eecac	b.ls	0xeecd0
00000000000eecb0	adrp	x1, 1181 ; 0x58b000
00000000000eecb4	add	x1, x1, #0x4ee
00000000000eecb8	mov	x0, sp
00000000000eecbc	bl	__ZN7CDColorC1ERK8RGBColor
00000000000eecc0	ldr	x8, [sp]
00000000000eecc4	str	x8, [x19]
00000000000eecc8	ldr	w8, [sp, #0x8]
00000000000eeccc	str	w8, [x19, #0x8]
00000000000eecd0	ldrh	w8, [sp, #0x1c]
00000000000eecd4	str	w8, [x19, #0xc]
00000000000eecd8	b	0xeece8
00000000000eecdc	add	x1, sp, #0x10
00000000000eece0	mov	x0, x19
00000000000eece4	bl	__ZN7CDColorC1ERKS_
00000000000eece8	ldp	x29, x30, [sp, #0x30]
00000000000eecec	ldp	x20, x19, [sp, #0x20]
00000000000eecf0	add	sp, sp, #0x40
00000000000eecf4	ret
```

### `EnvironmentService::GetEOLIndex() const`

- **符号原名**：`__ZNK18EnvironmentService11GetEOLIndexEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
00000000000eebec	stp	x29, x30, [sp, #-0x10]!
00000000000eebf0	mov	x29, sp
00000000000eebf4	ldr	x8, [x0]
00000000000eebf8	ldr	x8, [x8, #0x20]
00000000000eebfc	blr	x8
00000000000eec00	cmp	w0, #0x0
00000000000eec04	mov	w8, #0x1
00000000000eec08	cinc	w0, w8, ne
00000000000eec0c	ldp	x29, x30, [sp], #0x10
00000000000eec10	ret
```

### `EnvironmentService::GetSelectionColor() const`

- **符号原名**：`__ZNK18EnvironmentService17GetSelectionColorEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
00000000000eecf8	mov	x0, x8
00000000000eecfc	adrp	x8, 1181 ; 0x58b000
00000000000eed00	ldr	d0, [x8, #0x4e0]
00000000000eed04	adrp	x8, 1180 ; 0x58a000
00000000000eed08	ldr	d1, [x8, #0xd90]
00000000000eed0c	fmov	d2, #1.00000000
00000000000eed10	fmov	d3, #0.75000000
00000000000eed14	b	__ZN7CDColorC1Edddd
```


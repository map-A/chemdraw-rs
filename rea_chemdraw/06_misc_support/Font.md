# 类反汇编规范：`Font`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `Font::Font(short, double)` | 4 | Trivial/Inline |
| `Font::Font(short, double)` | 4 | Trivial/Inline |
| `Font::Font(short, double, unsigned char)` | 4 | Trivial/Inline |
| `Font::Font(short, double, unsigned char)` | 4 | Trivial/Inline |
| `Font::GetFamilyName() const` | 13 | Medium |
| `Font::FontWithSize(Font const&, double)` | 6 | Medium |
| `Font::FontWithFace(Font const&, double)` | 7 | Medium |
| `Font::operator<(Font const&) const` | 19 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `Font::operator<(Font const&) const`

- **符号原名**：`__ZNK4FontltERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
00000000000a2878	ldrsh	w8, [x0]
00000000000a287c	ldrsh	w9, [x1]
00000000000a2880	cmp	w8, w9
00000000000a2884	b.ge	0xa2890
00000000000a2888	mov	w0, #0x1
00000000000a288c	ret
00000000000a2890	b.ne	0xa28bc
00000000000a2894	ldr	d0, [x0, #0x8]
00000000000a2898	ldr	d1, [x1, #0x8]
00000000000a289c	fcmp	d0, d1
00000000000a28a0	b.mi	0xa2888
00000000000a28a4	b.ne	0xa28bc
00000000000a28a8	ldrb	w8, [x0, #0x10]
00000000000a28ac	ldrb	w9, [x1, #0x10]
00000000000a28b0	cmp	w8, w9
00000000000a28b4	cset	w0, lo
00000000000a28b8	ret
00000000000a28bc	mov	w0, #0x0
00000000000a28c0	ret
```

### `Font::GetFamilyName() const`

- **符号原名**：`__ZNK4Font13GetFamilyNameEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
00000000000a2810	stp	x20, x19, [sp, #-0x20]!
00000000000a2814	stp	x29, x30, [sp, #0x10]
00000000000a2818	add	x29, sp, #0x10
00000000000a281c	mov	x19, x0
00000000000a2820	mov	x20, x8
00000000000a2824	bl	__ZN17LocatableServiceTI11FontServiceE10GetServiceEv
00000000000a2828	ldrsh	w1, [x19]
00000000000a282c	ldr	x8, [x0]
00000000000a2830	ldr	x2, [x8, #0x28]
00000000000a2834	mov	x8, x20
00000000000a2838	ldp	x29, x30, [sp, #0x10]
00000000000a283c	ldp	x20, x19, [sp], #0x20
00000000000a2840	br	x2
```

### `Font::FontWithFace(Font const&, double)`

- **符号原名**：`__ZN4Font12FontWithFaceERKS_d`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
00000000000a285c	ldrh	w9, [x0]
00000000000a2860	ldr	d1, [x0, #0x8]
00000000000a2864	fcvtzs	w10, d0
00000000000a2868	strh	w9, [x8]
00000000000a286c	str	d1, [x8, #0x8]
00000000000a2870	strb	w10, [x8, #0x10]
00000000000a2874	ret
```

### `Font::FontWithSize(Font const&, double)`

- **符号原名**：`__ZN4Font12FontWithSizeERKS_d`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
00000000000a2844	ldrh	w9, [x0]
00000000000a2848	ldrb	w10, [x0, #0x10]
00000000000a284c	strh	w9, [x8]
00000000000a2850	str	d0, [x8, #0x8]
00000000000a2854	strb	w10, [x8, #0x10]
00000000000a2858	ret
```


# 类反汇编规范：`SpectrumUVVis`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SpectrumUVVis::~SpectrumUVVis()` | 1 | Trivial/Inline |
| `SpectrumUVVis::~SpectrumUVVis()` | 5 | Medium |
| `SpectrumUVVis::Clone() const` | 16 | Medium |
| `SpectrumUVVis::TypeName() const` | 2 | Trivial/Inline |
| `SpectrumUVVis::IsXAxisLowToHigh() const` | 2 | Trivial/Inline |
| `SpectrumUVVis::operator=(Spectrum const&)` | 9 | Medium |
| `SpectrumUVVis::PeaksGoDown() const` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SpectrumUVVis::Clone() const`

- **符号原名**：`__ZNK13SpectrumUVVis5CloneEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000003bfabc	stp	x29, x30, [sp, #-0x10]!
00000000003bfac0	mov	x29, sp
00000000003bfac4	mov	w0, #0x78
00000000003bfac8	bl	0x5759bc ; symbol stub for: __Znwm
00000000003bfacc	str	wzr, [x0, #0x8]
00000000003bfad0	movi.2d	v0, #0000000000000000
00000000003bfad4	stp	q0, q0, [x0, #0x10]
00000000003bfad8	stp	q0, q0, [x0, #0x30]
00000000003bfadc	stp	q0, q0, [x0, #0x50]
00000000003bfae0	str	xzr, [x0, #0x70]
00000000003bfae4	adrp	x8, 741 ; 0x6a4000
00000000003bfae8	add	x8, x8, #0x48
00000000003bfaec	add	x8, x8, #0x10
00000000003bfaf0	str	x8, [x0]
00000000003bfaf4	ldp	x29, x30, [sp], #0x10
00000000003bfaf8	ret
```

### `SpectrumUVVis::operator=(Spectrum const&)`

- **符号原名**：`__ZN13SpectrumUVVisaSERK8Spectrum`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
00000000003bfb0c	stp	x20, x19, [sp, #-0x20]!
00000000003bfb10	stp	x29, x30, [sp, #0x10]
00000000003bfb14	add	x29, sp, #0x10
00000000003bfb18	mov	x19, x0
00000000003bfb1c	bl	__ZN8SpectrumaSERKS_
00000000003bfb20	mov	x0, x19
00000000003bfb24	ldp	x29, x30, [sp, #0x10]
00000000003bfb28	ldp	x20, x19, [sp], #0x20
00000000003bfb2c	ret
```

### `SpectrumUVVis::~SpectrumUVVis()`

- **符号原名**：`__ZN13SpectrumUVVisD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000003bfaa8	stp	x29, x30, [sp, #-0x10]!
00000000003bfaac	mov	x29, sp
00000000003bfab0	bl	__ZN8SpectrumD2Ev
00000000003bfab4	ldp	x29, x30, [sp], #0x10
00000000003bfab8	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `SpectrumUVVis::PeaksGoDown() const`

- **符号原名**：`__ZNK13SpectrumUVVis11PeaksGoDownEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000003bfb30	ldr	w8, [x0, #0x58]
00000000003bfb34	sub	w8, w8, #0x4
00000000003bfb38	cmn	w8, #0x2
00000000003bfb3c	cset	w0, lo
00000000003bfb40	ret
```


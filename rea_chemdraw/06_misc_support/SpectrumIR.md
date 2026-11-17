# 类反汇编规范：`SpectrumIR`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SpectrumIR::~SpectrumIR()` | 1 | Trivial/Inline |
| `SpectrumIR::~SpectrumIR()` | 5 | Medium |
| `SpectrumIR::Clone() const` | 16 | Medium |
| `SpectrumIR::TypeName() const` | 2 | Trivial/Inline |
| `SpectrumIR::IsXAxisLowToHigh() const` | 2 | Trivial/Inline |
| `SpectrumIR::operator=(Spectrum const&)` | 9 | Medium |
| `SpectrumIR::PeaksGoDown() const` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SpectrumIR::Clone() const`

- **符号原名**：`__ZNK10SpectrumIR5CloneEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
0000000000121ad4	stp	x29, x30, [sp, #-0x10]!
0000000000121ad8	mov	x29, sp
0000000000121adc	mov	w0, #0x78
0000000000121ae0	bl	0x5759bc ; symbol stub for: __Znwm
0000000000121ae4	str	wzr, [x0, #0x8]
0000000000121ae8	movi.2d	v0, #0000000000000000
0000000000121aec	stp	q0, q0, [x0, #0x10]
0000000000121af0	stp	q0, q0, [x0, #0x30]
0000000000121af4	stp	q0, q0, [x0, #0x50]
0000000000121af8	str	xzr, [x0, #0x70]
0000000000121afc	adrp	x8, 1379 ; 0x684000
0000000000121b00	add	x8, x8, #0xd98
0000000000121b04	add	x8, x8, #0x10
0000000000121b08	str	x8, [x0]
0000000000121b0c	ldp	x29, x30, [sp], #0x10
0000000000121b10	ret
```

### `SpectrumIR::operator=(Spectrum const&)`

- **符号原名**：`__ZN10SpectrumIRaSERK8Spectrum`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
0000000000121b24	stp	x20, x19, [sp, #-0x20]!
0000000000121b28	stp	x29, x30, [sp, #0x10]
0000000000121b2c	add	x29, sp, #0x10
0000000000121b30	mov	x19, x0
0000000000121b34	bl	__ZN8SpectrumaSERKS_
0000000000121b38	mov	x0, x19
0000000000121b3c	ldp	x29, x30, [sp, #0x10]
0000000000121b40	ldp	x20, x19, [sp], #0x20
0000000000121b44	ret
```

### `SpectrumIR::~SpectrumIR()`

- **符号原名**：`__ZN10SpectrumIRD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000121ac0	stp	x29, x30, [sp, #-0x10]!
0000000000121ac4	mov	x29, sp
0000000000121ac8	bl	__ZN8SpectrumD2Ev
0000000000121acc	ldp	x29, x30, [sp], #0x10
0000000000121ad0	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `SpectrumIR::PeaksGoDown() const`

- **符号原名**：`__ZNK10SpectrumIR11PeaksGoDownEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000121b48	ldr	w8, [x0, #0x58]
0000000000121b4c	and	w8, w8, #0xfffffffe
0000000000121b50	cmp	w8, #0x2
0000000000121b54	cset	w0, eq
0000000000121b58	ret
```


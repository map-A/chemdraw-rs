# 类反汇编规范：`SpectrumGeneric`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：9

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SpectrumGeneric::GetXAxisLabel() const` | 18 | Medium |
| `SpectrumGeneric::GetYAxisLabel() const` | 22 | Medium |
| `SpectrumGeneric::~SpectrumGeneric()` | 1 | Trivial/Inline |
| `SpectrumGeneric::~SpectrumGeneric()` | 5 | Medium |
| `SpectrumGeneric::Clone() const` | 21 | Medium |
| `SpectrumGeneric::TypeName() const` | 2 | Trivial/Inline |
| `SpectrumGeneric::IsXAxisLowToHigh() const` | 2 | Trivial/Inline |
| `SpectrumGeneric::IsYAxisLabeled() const` | 2 | Trivial/Inline |
| `SpectrumGeneric::operator=(Spectrum const&)` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SpectrumGeneric::GetYAxisLabel() const`

- **符号原名**：`__ZNK15SpectrumGeneric13GetYAxisLabelEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
00000000000e5898	mov	x8, x0
00000000000e589c	add	x0, x0, #0x40
00000000000e58a0	ldrsb	w9, [x8, #0x57]
00000000000e58a4	tbnz	w9, #0x1f, 0xe58b0
00000000000e58a8	cbz	w9, 0xe58c0
00000000000e58ac	ret
00000000000e58b0	ldr	x9, [x8, #0x48]
00000000000e58b4	cbz	x9, 0xe58c0
00000000000e58b8	ldr	x0, [x0]
00000000000e58bc	ret
00000000000e58c0	ldr	w8, [x8, #0x58]
00000000000e58c4	adrp	x9, 1330 ; 0x617000
00000000000e58c8	add	x9, x9, #0x357 ; literal pool for: "Unknown"
00000000000e58cc	adrp	x10, 1327 ; 0x614000
00000000000e58d0	add	x10, x10, #0xcff ; literal pool for: ""
00000000000e58d4	cmp	w8, #0x4
00000000000e58d8	csel	x9, x10, x9, eq
00000000000e58dc	adrp	x10, 1331 ; 0x618000
00000000000e58e0	add	x10, x10, #0x19e ; literal pool for: "Arbitrary Units"
00000000000e58e4	cmp	w8, #0x5
00000000000e58e8	csel	x0, x10, x9, eq
00000000000e58ec	ret
```

### `SpectrumGeneric::Clone() const`

- **符号原名**：`__ZNK15SpectrumGeneric5CloneEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
00000000000e5aa8	stp	x20, x19, [sp, #-0x20]!
00000000000e5aac	stp	x29, x30, [sp, #0x10]
00000000000e5ab0	add	x29, sp, #0x10
00000000000e5ab4	mov	x20, x0
00000000000e5ab8	mov	w0, #0x78
00000000000e5abc	bl	0x5759bc ; symbol stub for: __Znwm
00000000000e5ac0	mov	x19, x0
00000000000e5ac4	mov	x1, x20
00000000000e5ac8	bl	__ZN8SpectrumC2ERKS_
00000000000e5acc	adrp	x8, 1437 ; 0x682000
00000000000e5ad0	add	x8, x8, #0xa68
00000000000e5ad4	str	x8, [x19]
00000000000e5ad8	mov	x0, x19
00000000000e5adc	ldp	x29, x30, [sp, #0x10]
00000000000e5ae0	ldp	x20, x19, [sp], #0x20
00000000000e5ae4	ret
00000000000e5ae8	mov	x20, x0
00000000000e5aec	mov	x0, x19
00000000000e5af0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000e5af4	mov	x0, x20
00000000000e5af8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SpectrumGeneric::GetXAxisLabel() const`

- **符号原名**：`__ZNK15SpectrumGeneric13GetXAxisLabelEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
00000000000e5850	mov	x8, x0
00000000000e5854	add	x0, x0, #0x28
00000000000e5858	ldrsb	w9, [x8, #0x3f]
00000000000e585c	tbnz	w9, #0x1f, 0xe5868
00000000000e5860	cbz	w9, 0xe5878
00000000000e5864	ret
00000000000e5868	ldr	x9, [x8, #0x30]
00000000000e586c	cbz	x9, 0xe5878
00000000000e5870	ldr	x0, [x0]
00000000000e5874	ret
00000000000e5878	ldr	w8, [x8, #0x5c]
00000000000e587c	adrp	x9, 1330 ; 0x617000
00000000000e5880	add	x9, x9, #0x357 ; literal pool for: "Unknown"
00000000000e5884	adrp	x10, 1327 ; 0x614000
00000000000e5888	add	x10, x10, #0xcff ; literal pool for: ""
00000000000e588c	cmp	w8, #0x6
00000000000e5890	csel	x0, x10, x9, eq
00000000000e5894	ret
```

### `SpectrumGeneric::~SpectrumGeneric()`

- **符号原名**：`__ZN15SpectrumGenericD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000000e5a94	stp	x29, x30, [sp, #-0x10]!
00000000000e5a98	mov	x29, sp
00000000000e5a9c	bl	__ZN8SpectrumD2Ev
00000000000e5aa0	ldp	x29, x30, [sp], #0x10
00000000000e5aa4	b	0x5759a4 ; symbol stub for: __ZdlPv
```


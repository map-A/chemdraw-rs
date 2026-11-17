# 类反汇编规范：`FractionScale`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `FractionScale::FractionScale()` | 31 | Medium |
| `FractionScale::FractionScale()` | 1 | Trivial/Inline |
| `FractionScale::GetTextAtPosition(double) const` | 28 | Medium |
| `FractionScale::GetUnit() const` | 4 | Trivial/Inline |
| `FractionScale::~FractionScale()` | 16 | Medium |
| `FractionScale::~FractionScale()` | 16 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `FractionScale::FractionScale()`

- **符号原名**：`__ZN13FractionScaleC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：31 行

```asm
00000000001fb6bc	sub	sp, sp, #0x40
00000000001fb6c0	stp	x20, x19, [sp, #0x20]
00000000001fb6c4	stp	x29, x30, [sp, #0x30]
00000000001fb6c8	add	x29, sp, #0x30
00000000001fb6cc	mov	x19, x0
00000000001fb6d0	adrp	x1, 1065 ; 0x624000
00000000001fb6d4	add	x1, x1, #0x473 ; literal pool for: "Distance"
00000000001fb6d8	add	x0, sp, #0x8
00000000001fb6dc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001fb6e0	add	x1, sp, #0x8
00000000001fb6e4	mov	x0, x19
00000000001fb6e8	bl	__ZN12NumericScaleC2ENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001fb6ec	ldrsb	w8, [sp, #0x1f]
00000000001fb6f0	tbz	w8, #0x1f, 0x1fb6fc
00000000001fb6f4	ldr	x0, [sp, #0x8]
00000000001fb6f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001fb6fc	adrp	x8, 1176 ; 0x693000
00000000001fb700	add	x8, x8, #0x2b0
00000000001fb704	str	x8, [x19]
00000000001fb708	mov	x0, x19
00000000001fb70c	ldp	x29, x30, [sp, #0x30]
00000000001fb710	ldp	x20, x19, [sp, #0x20]
00000000001fb714	add	sp, sp, #0x40
00000000001fb718	ret
00000000001fb71c	mov	x19, x0
00000000001fb720	ldrsb	w8, [sp, #0x1f]
00000000001fb724	tbz	w8, #0x1f, 0x1fb730
00000000001fb728	ldr	x0, [sp, #0x8]
00000000001fb72c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001fb730	mov	x0, x19
00000000001fb734	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FractionScale::GetTextAtPosition(double) const`

- **符号原名**：`__ZNK13FractionScale17GetTextAtPositionEd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
00000000001fb73c	sub	sp, sp, #0x40
00000000001fb740	stp	d9, d8, [sp, #0x10]
00000000001fb744	stp	x20, x19, [sp, #0x20]
00000000001fb748	stp	x29, x30, [sp, #0x30]
00000000001fb74c	add	x29, sp, #0x30
00000000001fb750	mov	x19, x0
00000000001fb754	mov	x20, x8
00000000001fb758	ldr	d9, [x0, #0x20]
00000000001fb75c	fdiv	d0, d0, d9
00000000001fb760	bl	0x575e48 ; symbol stub for: _log10
00000000001fb764	fmov	d8, d0
00000000001fb768	ldr	d0, [x19, #0x28]
00000000001fb76c	fdiv	d0, d0, d9
00000000001fb770	bl	0x575e48 ; symbol stub for: _log10
00000000001fb774	fdiv	d0, d8, d0
00000000001fb778	fmov	d1, #1.00000000
00000000001fb77c	fsub	d0, d1, d0
00000000001fb780	str	d0, [sp, #0x8]
00000000001fb784	adrp	x1, 1065 ; 0x624000
00000000001fb788	add	x1, x1, #0x47c ; literal pool for: "%.2f"
00000000001fb78c	add	x0, sp, #0x8
00000000001fb790	mov	x8, x20
00000000001fb794	bl	0x5743cc ; symbol stub for: __ZN2cs8NumToStrERKdPKc
00000000001fb798	ldp	x29, x30, [sp, #0x30]
00000000001fb79c	ldp	x20, x19, [sp, #0x20]
00000000001fb7a0	ldp	d9, d8, [sp, #0x10]
00000000001fb7a4	add	sp, sp, #0x40
00000000001fb7a8	ret
```

### `FractionScale::~FractionScale()`

- **符号原名**：`__ZN13FractionScaleD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000001fb7bc	stp	x20, x19, [sp, #-0x20]!
00000000001fb7c0	stp	x29, x30, [sp, #0x10]
00000000001fb7c4	add	x29, sp, #0x10
00000000001fb7c8	mov	x19, x0
00000000001fb7cc	adrp	x8, 1192 ; 0x6a3000
00000000001fb7d0	add	x8, x8, #0xe08
00000000001fb7d4	add	x8, x8, #0x10
00000000001fb7d8	str	x8, [x0]
00000000001fb7dc	ldrsb	w8, [x0, #0x1f]
00000000001fb7e0	tbz	w8, #0x1f, 0x1fb7ec
00000000001fb7e4	ldr	x0, [x19, #0x8]
00000000001fb7e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001fb7ec	mov	x0, x19
00000000001fb7f0	ldp	x29, x30, [sp, #0x10]
00000000001fb7f4	ldp	x20, x19, [sp], #0x20
00000000001fb7f8	ret
```

### `FractionScale::~FractionScale()`

- **符号原名**：`__ZN13FractionScaleD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000001fb7fc	stp	x20, x19, [sp, #-0x20]!
00000000001fb800	stp	x29, x30, [sp, #0x10]
00000000001fb804	add	x29, sp, #0x10
00000000001fb808	mov	x19, x0
00000000001fb80c	adrp	x8, 1192 ; 0x6a3000
00000000001fb810	add	x8, x8, #0xe08
00000000001fb814	add	x8, x8, #0x10
00000000001fb818	str	x8, [x0]
00000000001fb81c	ldrsb	w8, [x0, #0x1f]
00000000001fb820	tbz	w8, #0x1f, 0x1fb82c
00000000001fb824	ldr	x0, [x19, #0x8]
00000000001fb828	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001fb82c	mov	x0, x19
00000000001fb830	ldp	x29, x30, [sp, #0x10]
00000000001fb834	ldp	x20, x19, [sp], #0x20
00000000001fb838	b	0x5759a4 ; symbol stub for: __ZdlPv
```


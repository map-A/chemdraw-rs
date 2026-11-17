# 类反汇编规范：`ccAAMapper`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：15

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccAAMapper::ccAAMapper(ccReaction const&, ccReactionStep const*, unsigned short)` | 10 | Medium |
| `ccAAMapper::MakeMap(csTimeout*, unsigned int, bool)` | 4 | Trivial/Inline |
| `ccAAMapper::UpdateReactionWithFoundMap(ccReaction&) const` | 3 | Trivial/Inline |
| `ccAAMapper::CurtailedDueToTimeout() const` | 4 | Trivial/Inline |
| `ccAAMapper::~ccAAMapper()` | 1 | Trivial/Inline |
| `ccAAMapper::GetAtomMap() const` | 13 | Medium |
| `ccAAMapper::ccAAMapper()` | 2 | Trivial/Inline |
| `ccAAMapper::ccAAMapper()` | 2 | Trivial/Inline |
| `ccAAMapper::ccAAMapper(ccReaction const&, ccReactionStep const*, unsigned short)` | 10 | Medium |
| `ccAAMapper::SetReactionStep(ccReaction const&, ccReactionStep const*, unsigned short)` | 31 | Medium |
| `ccAAMapper::~ccAAMapper()` | 13 | Medium |
| `ccAAMapper::GetTimingInfo() const` | 4 | Trivial/Inline |
| `ccAAMapper::GetBondMap() const` | 3 | Trivial/Inline |
| `ccAAMapper::OptionsToText(unsigned int)` | 12 | Medium |
| `ccAAMapper::TextToOptions(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 22 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccAAMapper::SetReactionStep(ccReaction const&, ccReactionStep const*, unsigned short)`

- **符号原名**：`__ZN10ccAAMapper15SetReactionStepERK10ccReactionPK14ccReactionStept`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：31 行

```asm
0000000000033af8	stp	x24, x23, [sp, #-0x40]!
0000000000033afc	stp	x22, x21, [sp, #0x10]
0000000000033b00	stp	x20, x19, [sp, #0x20]
0000000000033b04	stp	x29, x30, [sp, #0x30]
0000000000033b08	add	x29, sp, #0x30
0000000000033b0c	mov	x20, x3
0000000000033b10	mov	x21, x2
0000000000033b14	mov	x22, x1
0000000000033b18	mov	x19, x0
0000000000033b1c	ldr	x0, [x0]
0000000000033b20	cbz	x0, 0x33b2c
0000000000033b24	bl	__ZN13ccMapperShellD2Ev
0000000000033b28	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000033b2c	mov	w0, #0x318
0000000000033b30	bl	0x889298 ; symbol stub for: __Znwm
0000000000033b34	mov	x23, x0
0000000000033b38	mov	x1, x22
0000000000033b3c	mov	x2, x21
0000000000033b40	mov	x3, x20
0000000000033b44	bl	__ZN13ccMapperShellC2ERK10ccReactionPK14ccReactionStept
0000000000033b48	str	x23, [x19]
0000000000033b4c	ldp	x29, x30, [sp, #0x30]
0000000000033b50	ldp	x20, x19, [sp, #0x20]
0000000000033b54	ldp	x22, x21, [sp, #0x10]
0000000000033b58	ldp	x24, x23, [sp], #0x40
0000000000033b5c	ret
0000000000033b60	mov	x19, x0
0000000000033b64	mov	x0, x23
0000000000033b68	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000033b6c	mov	x0, x19
0000000000033b70	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccAAMapper::TextToOptions(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN10ccAAMapper13TextToOptionsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
00000000000340ac	sub	sp, sp, #0x20
00000000000340b0	stp	x29, x30, [sp, #0x10]
00000000000340b4	add	x29, sp, #0x10
00000000000340b8	ldrsb	w8, [x0, #0x17]
00000000000340bc	ldr	x9, [x0]
00000000000340c0	cmp	w8, #0x0
00000000000340c4	csel	x1, x9, x0, lt
00000000000340c8	adrp	x0, 2485 ; 0x9e9000
00000000000340cc	add	x0, x0, #0x7b8
00000000000340d0	adrp	x5, 2274 ; 0x916000
00000000000340d4	add	x5, x5, #0x7a ; literal pool for: "k"
00000000000340d8	sub	x2, x29, #0x4
00000000000340dc	mov	w3, #0x0
00000000000340e0	mov	w4, #0x5
00000000000340e4	mov	x6, #0x0
00000000000340e8	bl	__ZNK2cs19csCodeNamesMapFlags14LookUpTextListEPKcRjNS_11csMatchCaseEmS2_PNSt3__112basic_stringIcNS5_11char_traitsIcEENS5_9allocatorIcEEEE
00000000000340ec	ldur	w8, [x29, #-0x4]
00000000000340f0	cmp	w0, #0x0
00000000000340f4	csinv	w0, w8, wzr, ne
00000000000340f8	ldp	x29, x30, [sp, #0x10]
00000000000340fc	add	sp, sp, #0x20
0000000000034100	ret
```

### `ccAAMapper::GetAtomMap() const`

- **符号原名**：`__ZNK10ccAAMapper10GetAtomMapEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
0000000000031fa0	stp	x20, x19, [sp, #-0x20]!
0000000000031fa4	stp	x29, x30, [sp, #0x10]
0000000000031fa8	add	x29, sp, #0x10
0000000000031fac	ldr	x8, [x0]
0000000000031fb0	ldr	x19, [x8, #0x310]
0000000000031fb4	ldrb	w8, [x19, #0x44e]
0000000000031fb8	cbnz	w8, 0x31fc4
0000000000031fbc	mov	x0, x19
0000000000031fc0	bl	__ZN13AaMapper_Impl13TranslateMapsEv
0000000000031fc4	add	x0, x19, #0x458
0000000000031fc8	ldp	x29, x30, [sp, #0x10]
0000000000031fcc	ldp	x20, x19, [sp], #0x20
0000000000031fd0	ret
```

### `ccAAMapper::~ccAAMapper()`

- **符号原名**：`__ZN10ccAAMapperD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
0000000000033b74	stp	x20, x19, [sp, #-0x20]!
0000000000033b78	stp	x29, x30, [sp, #0x10]
0000000000033b7c	add	x29, sp, #0x10
0000000000033b80	mov	x19, x0
0000000000033b84	ldr	x0, [x0]
0000000000033b88	cbz	x0, 0x33b94
0000000000033b8c	bl	__ZN13ccMapperShellD2Ev
0000000000033b90	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000033b94	str	xzr, [x19]
0000000000033b98	mov	x0, x19
0000000000033b9c	ldp	x29, x30, [sp, #0x10]
0000000000033ba0	ldp	x20, x19, [sp], #0x20
0000000000033ba4	ret
```

### `ccAAMapper::OptionsToText(unsigned int)`

- **符号原名**：`__ZN10ccAAMapper13OptionsToTextEj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
000000000003404c	sub	sp, sp, #0x20
0000000000034050	stp	x29, x30, [sp, #0x10]
0000000000034054	add	x29, sp, #0x10
0000000000034058	stur	w0, [x29, #-0x4]
000000000003405c	adrp	x0, 2485 ; 0x9e9000
0000000000034060	add	x0, x0, #0x7b8
0000000000034064	sub	x1, x29, #0x4
0000000000034068	mov	x2, #0x0
000000000003406c	bl	__ZNK2cs19csCodeNamesMapFlags12GetFlagsTextERKjPKc
0000000000034070	ldp	x29, x30, [sp, #0x10]
0000000000034074	add	sp, sp, #0x20
0000000000034078	ret
```

### `ccAAMapper::ccAAMapper(ccReaction const&, ccReactionStep const*, unsigned short)`

- **符号原名**：`__ZN10ccAAMapperC1ERK10ccReactionPK14ccReactionStept`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
0000000000031e08	stp	x20, x19, [sp, #-0x20]!
0000000000031e0c	stp	x29, x30, [sp, #0x10]
0000000000031e10	add	x29, sp, #0x10
0000000000031e14	mov	x19, x0
0000000000031e18	str	xzr, [x0]
0000000000031e1c	bl	__ZN10ccAAMapper15SetReactionStepERK10ccReactionPK14ccReactionStept
0000000000031e20	mov	x0, x19
0000000000031e24	ldp	x29, x30, [sp, #0x10]
0000000000031e28	ldp	x20, x19, [sp], #0x20
0000000000031e2c	ret
```

### `ccAAMapper::ccAAMapper(ccReaction const&, ccReactionStep const*, unsigned short)`

- **符号原名**：`__ZN10ccAAMapperC2ERK10ccReactionPK14ccReactionStept`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
0000000000033ad0	stp	x20, x19, [sp, #-0x20]!
0000000000033ad4	stp	x29, x30, [sp, #0x10]
0000000000033ad8	add	x29, sp, #0x10
0000000000033adc	mov	x19, x0
0000000000033ae0	str	xzr, [x0]
0000000000033ae4	bl	__ZN10ccAAMapper15SetReactionStepERK10ccReactionPK14ccReactionStept
0000000000033ae8	mov	x0, x19
0000000000033aec	ldp	x29, x30, [sp, #0x10]
0000000000033af0	ldp	x20, x19, [sp], #0x20
0000000000033af4	ret
```


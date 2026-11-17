# 类反汇编规范：`CDXReactionScheme`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：10

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXReactionScheme::CDXReactionScheme(int)` | 10 | Medium |
| `CDXReactionScheme::CDXReactionScheme(int)` | 10 | Medium |
| `CDXReactionScheme::CDXReactionScheme(CDXReactionScheme const&)` | 8 | Medium |
| `CDXReactionScheme::CDXReactionScheme(CDXReactionScheme const&)` | 8 | Medium |
| `CDXReactionScheme::~CDXReactionScheme()` | 1 | Trivial/Inline |
| `CDXReactionScheme::~CDXReactionScheme()` | 1 | Trivial/Inline |
| `CDXReactionScheme::~CDXReactionScheme()` | 5 | Medium |
| `CDXReactionScheme::Clone() const` | 21 | Medium |
| `CDXReactionScheme::XMLObjectName() const` | 4 | Trivial/Inline |
| `CDXReactionScheme::GetTag() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXReactionScheme::Clone() const`

- **符号原名**：`__ZNK17CDXReactionScheme5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
00000000006cabd8	stp	x20, x19, [sp, #-0x20]!
00000000006cabdc	stp	x29, x30, [sp, #0x10]
00000000006cabe0	add	x29, sp, #0x10
00000000006cabe4	mov	x20, x0
00000000006cabe8	mov	w0, #0x30
00000000006cabec	bl	0x889298 ; symbol stub for: __Znwm
00000000006cabf0	mov	x19, x0
00000000006cabf4	mov	x1, x20
00000000006cabf8	bl	__ZN9CDXObjectC2ERKS_
00000000006cabfc	adrp	x8, 779 ; 0x9d5000
00000000006cac00	add	x8, x8, #0xfd8
00000000006cac04	str	x8, [x19]
00000000006cac08	mov	x0, x19
00000000006cac0c	ldp	x29, x30, [sp, #0x10]
00000000006cac10	ldp	x20, x19, [sp], #0x20
00000000006cac14	ret
00000000006cac18	mov	x20, x0
00000000006cac1c	mov	x0, x19
00000000006cac20	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006cac24	mov	x0, x20
00000000006cac28	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXReactionScheme::CDXReactionScheme(int)`

- **符号原名**：`__ZN17CDXReactionSchemeC2Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
00000000006cab2c	stp	x29, x30, [sp, #-0x10]!
00000000006cab30	mov	x29, sp
00000000006cab34	mov	x2, x1
00000000006cab38	mov	w1, #0x800d
00000000006cab3c	bl	__ZN9CDXObjectC2Eti
00000000006cab40	adrp	x8, 779 ; 0x9d5000
00000000006cab44	add	x8, x8, #0xfd8
00000000006cab48	str	x8, [x0]
00000000006cab4c	ldp	x29, x30, [sp], #0x10
00000000006cab50	ret
```

### `CDXReactionScheme::CDXReactionScheme(int)`

- **符号原名**：`__ZN17CDXReactionSchemeC1Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
00000000006cab54	stp	x29, x30, [sp, #-0x10]!
00000000006cab58	mov	x29, sp
00000000006cab5c	mov	x2, x1
00000000006cab60	mov	w1, #0x800d
00000000006cab64	bl	__ZN9CDXObjectC2Eti
00000000006cab68	adrp	x8, 779 ; 0x9d5000
00000000006cab6c	add	x8, x8, #0xfd8
00000000006cab70	str	x8, [x0]
00000000006cab74	ldp	x29, x30, [sp], #0x10
00000000006cab78	ret
```

### `CDXReactionScheme::CDXReactionScheme(CDXReactionScheme const&)`

- **符号原名**：`__ZN17CDXReactionSchemeC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
00000000006cab7c	stp	x29, x30, [sp, #-0x10]!
00000000006cab80	mov	x29, sp
00000000006cab84	bl	__ZN9CDXObjectC2ERKS_
00000000006cab88	adrp	x8, 779 ; 0x9d5000
00000000006cab8c	add	x8, x8, #0xfd8
00000000006cab90	str	x8, [x0]
00000000006cab94	ldp	x29, x30, [sp], #0x10
00000000006cab98	ret
```

### `CDXReactionScheme::CDXReactionScheme(CDXReactionScheme const&)`

- **符号原名**：`__ZN17CDXReactionSchemeC1ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
00000000006cab9c	stp	x29, x30, [sp, #-0x10]!
00000000006caba0	mov	x29, sp
00000000006caba4	bl	__ZN9CDXObjectC2ERKS_
00000000006caba8	adrp	x8, 779 ; 0x9d5000
00000000006cabac	add	x8, x8, #0xfd8
00000000006cabb0	str	x8, [x0]
00000000006cabb4	ldp	x29, x30, [sp], #0x10
00000000006cabb8	ret
```

### `CDXReactionScheme::~CDXReactionScheme()`

- **符号原名**：`__ZN17CDXReactionSchemeD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000006cabc4	stp	x29, x30, [sp, #-0x10]!
00000000006cabc8	mov	x29, sp
00000000006cabcc	bl	__ZN9CDXObjectD2Ev
00000000006cabd0	ldp	x29, x30, [sp], #0x10
00000000006cabd4	b	0x889280 ; symbol stub for: __ZdlPv
```


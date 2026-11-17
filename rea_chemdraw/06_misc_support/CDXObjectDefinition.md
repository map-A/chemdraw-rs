# 类反汇编规范：`CDXObjectDefinition`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：10

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXObjectDefinition::CDXObjectDefinition(int)` | 10 | Medium |
| `CDXObjectDefinition::CDXObjectDefinition(int)` | 10 | Medium |
| `CDXObjectDefinition::CDXObjectDefinition(CDXObjectDefinition const&)` | 8 | Medium |
| `CDXObjectDefinition::CDXObjectDefinition(CDXObjectDefinition const&)` | 8 | Medium |
| `CDXObjectDefinition::~CDXObjectDefinition()` | 1 | Trivial/Inline |
| `CDXObjectDefinition::~CDXObjectDefinition()` | 1 | Trivial/Inline |
| `CDXObjectDefinition::~CDXObjectDefinition()` | 5 | Medium |
| `CDXObjectDefinition::Clone() const` | 21 | Medium |
| `CDXObjectDefinition::XMLObjectName() const` | 4 | Trivial/Inline |
| `CDXObjectDefinition::GetTag() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXObjectDefinition::Clone() const`

- **符号原名**：`__ZNK19CDXObjectDefinition5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
00000000004cd784	stp	x20, x19, [sp, #-0x20]!
00000000004cd788	stp	x29, x30, [sp, #0x10]
00000000004cd78c	add	x29, sp, #0x10
00000000004cd790	mov	x20, x0
00000000004cd794	mov	w0, #0x30
00000000004cd798	bl	0x889298 ; symbol stub for: __Znwm
00000000004cd79c	mov	x19, x0
00000000004cd7a0	mov	x1, x20
00000000004cd7a4	bl	__ZN9CDXObjectC2ERKS_
00000000004cd7a8	adrp	x8, 1277 ; 0x9ca000
00000000004cd7ac	add	x8, x8, #0x7d0
00000000004cd7b0	str	x8, [x19]
00000000004cd7b4	mov	x0, x19
00000000004cd7b8	ldp	x29, x30, [sp, #0x10]
00000000004cd7bc	ldp	x20, x19, [sp], #0x20
00000000004cd7c0	ret
00000000004cd7c4	mov	x20, x0
00000000004cd7c8	mov	x0, x19
00000000004cd7cc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004cd7d0	mov	x0, x20
00000000004cd7d4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXObjectDefinition::CDXObjectDefinition(int)`

- **符号原名**：`__ZN19CDXObjectDefinitionC2Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
00000000004cd6d8	stp	x29, x30, [sp, #-0x10]!
00000000004cd6dc	mov	x29, sp
00000000004cd6e0	mov	x2, x1
00000000004cd6e4	mov	w1, #0x800f
00000000004cd6e8	bl	__ZN9CDXObjectC2Eti
00000000004cd6ec	adrp	x8, 1277 ; 0x9ca000
00000000004cd6f0	add	x8, x8, #0x7d0
00000000004cd6f4	str	x8, [x0]
00000000004cd6f8	ldp	x29, x30, [sp], #0x10
00000000004cd6fc	ret
```

### `CDXObjectDefinition::CDXObjectDefinition(int)`

- **符号原名**：`__ZN19CDXObjectDefinitionC1Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
00000000004cd700	stp	x29, x30, [sp, #-0x10]!
00000000004cd704	mov	x29, sp
00000000004cd708	mov	x2, x1
00000000004cd70c	mov	w1, #0x800f
00000000004cd710	bl	__ZN9CDXObjectC2Eti
00000000004cd714	adrp	x8, 1277 ; 0x9ca000
00000000004cd718	add	x8, x8, #0x7d0
00000000004cd71c	str	x8, [x0]
00000000004cd720	ldp	x29, x30, [sp], #0x10
00000000004cd724	ret
```

### `CDXObjectDefinition::CDXObjectDefinition(CDXObjectDefinition const&)`

- **符号原名**：`__ZN19CDXObjectDefinitionC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
00000000004cd728	stp	x29, x30, [sp, #-0x10]!
00000000004cd72c	mov	x29, sp
00000000004cd730	bl	__ZN9CDXObjectC2ERKS_
00000000004cd734	adrp	x8, 1277 ; 0x9ca000
00000000004cd738	add	x8, x8, #0x7d0
00000000004cd73c	str	x8, [x0]
00000000004cd740	ldp	x29, x30, [sp], #0x10
00000000004cd744	ret
```

### `CDXObjectDefinition::CDXObjectDefinition(CDXObjectDefinition const&)`

- **符号原名**：`__ZN19CDXObjectDefinitionC1ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
00000000004cd748	stp	x29, x30, [sp, #-0x10]!
00000000004cd74c	mov	x29, sp
00000000004cd750	bl	__ZN9CDXObjectC2ERKS_
00000000004cd754	adrp	x8, 1277 ; 0x9ca000
00000000004cd758	add	x8, x8, #0x7d0
00000000004cd75c	str	x8, [x0]
00000000004cd760	ldp	x29, x30, [sp], #0x10
00000000004cd764	ret
```

### `CDXObjectDefinition::~CDXObjectDefinition()`

- **符号原名**：`__ZN19CDXObjectDefinitionD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000004cd770	stp	x29, x30, [sp, #-0x10]!
00000000004cd774	mov	x29, sp
00000000004cd778	bl	__ZN9CDXObjectD2Ev
00000000004cd77c	ldp	x29, x30, [sp], #0x10
00000000004cd780	b	0x889280 ; symbol stub for: __ZdlPv
```


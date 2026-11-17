# 类反汇编规范：`CDXTable`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：13

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXTable::CDXTable(int)` | 10 | Medium |
| `CDXTable::CDXTable(int)` | 10 | Medium |
| `CDXTable::CDXTable(CDXTable const&)` | 8 | Medium |
| `CDXTable::CDXTable(CDXTable const&)` | 8 | Medium |
| `CDXTable::Clone() const` | 21 | Medium |
| `CDXTable::XMLObjectName() const` | 4 | Trivial/Inline |
| `CDXTable::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)` | 1 | Trivial/Inline |
| `CDXTable::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `CDXTable::WriteAttributesTo(CDXDataSink&) const` | 1 | Trivial/Inline |
| `CDXTable::XMLWriteAttributes(XMLDataSink&) const` | 1 | Trivial/Inline |
| `CDXTable::~CDXTable()` | 1 | Trivial/Inline |
| `CDXTable::~CDXTable()` | 5 | Medium |
| `CDXTable::GetTag() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXTable::Clone() const`

- **符号原名**：`__ZNK8CDXTable5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
000000000014cb00	stp	x20, x19, [sp, #-0x20]!
000000000014cb04	stp	x29, x30, [sp, #0x10]
000000000014cb08	add	x29, sp, #0x10
000000000014cb0c	mov	x20, x0
000000000014cb10	mov	w0, #0x138
000000000014cb14	bl	0x889298 ; symbol stub for: __Znwm
000000000014cb18	mov	x19, x0
000000000014cb1c	mov	x1, x20
000000000014cb20	bl	__ZN16CDXGraphicObjectC2ERKS_
000000000014cb24	adrp	x8, 2165 ; 0x9c1000
000000000014cb28	add	x8, x8, #0xa88
000000000014cb2c	str	x8, [x19]
000000000014cb30	mov	x0, x19
000000000014cb34	ldp	x29, x30, [sp, #0x10]
000000000014cb38	ldp	x20, x19, [sp], #0x20
000000000014cb3c	ret
000000000014cb40	mov	x20, x0
000000000014cb44	mov	x0, x19
000000000014cb48	bl	0x889280 ; symbol stub for: __ZdlPv
000000000014cb4c	mov	x0, x20
000000000014cb50	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXTable::CDXTable(int)`

- **符号原名**：`__ZN8CDXTableC2Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
000000000014ca70	stp	x29, x30, [sp, #-0x10]!
000000000014ca74	mov	x29, sp
000000000014ca78	mov	x2, x1
000000000014ca7c	mov	w1, #0x8016
000000000014ca80	bl	__ZN16CDXGraphicObjectC2Eti
000000000014ca84	adrp	x8, 2165 ; 0x9c1000
000000000014ca88	add	x8, x8, #0xa88
000000000014ca8c	str	x8, [x0]
000000000014ca90	ldp	x29, x30, [sp], #0x10
000000000014ca94	ret
```

### `CDXTable::CDXTable(int)`

- **符号原名**：`__ZN8CDXTableC1Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
000000000014ca98	stp	x29, x30, [sp, #-0x10]!
000000000014ca9c	mov	x29, sp
000000000014caa0	mov	x2, x1
000000000014caa4	mov	w1, #0x8016
000000000014caa8	bl	__ZN16CDXGraphicObjectC2Eti
000000000014caac	adrp	x8, 2165 ; 0x9c1000
000000000014cab0	add	x8, x8, #0xa88
000000000014cab4	str	x8, [x0]
000000000014cab8	ldp	x29, x30, [sp], #0x10
000000000014cabc	ret
```

### `CDXTable::CDXTable(CDXTable const&)`

- **符号原名**：`__ZN8CDXTableC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
000000000014cac0	stp	x29, x30, [sp, #-0x10]!
000000000014cac4	mov	x29, sp
000000000014cac8	bl	__ZN16CDXGraphicObjectC2ERKS_
000000000014cacc	adrp	x8, 2165 ; 0x9c1000
000000000014cad0	add	x8, x8, #0xa88
000000000014cad4	str	x8, [x0]
000000000014cad8	ldp	x29, x30, [sp], #0x10
000000000014cadc	ret
```

### `CDXTable::CDXTable(CDXTable const&)`

- **符号原名**：`__ZN8CDXTableC1ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
000000000014cae0	stp	x29, x30, [sp, #-0x10]!
000000000014cae4	mov	x29, sp
000000000014cae8	bl	__ZN16CDXGraphicObjectC2ERKS_
000000000014caec	adrp	x8, 2165 ; 0x9c1000
000000000014caf0	add	x8, x8, #0xa88
000000000014caf4	str	x8, [x0]
000000000014caf8	ldp	x29, x30, [sp], #0x10
000000000014cafc	ret
```

### `CDXTable::~CDXTable()`

- **符号原名**：`__ZN8CDXTableD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000014cb78	stp	x29, x30, [sp, #-0x10]!
000000000014cb7c	mov	x29, sp
000000000014cb80	bl	__ZN16CDXGraphicObjectD2Ev
000000000014cb84	ldp	x29, x30, [sp], #0x10
000000000014cb88	b	0x889280 ; symbol stub for: __ZdlPv
```


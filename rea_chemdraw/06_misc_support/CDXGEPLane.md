# 类反汇编规范：`CDXGEPLane`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：13

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXGEPLane::CDXGEPLane(int)` | 10 | Medium |
| `CDXGEPLane::CDXGEPLane(int)` | 10 | Medium |
| `CDXGEPLane::CDXGEPLane(CDXGEPLane const&)` | 8 | Medium |
| `CDXGEPLane::CDXGEPLane(CDXGEPLane const&)` | 8 | Medium |
| `CDXGEPLane::Clone() const` | 21 | Medium |
| `CDXGEPLane::XMLObjectName() const` | 4 | Trivial/Inline |
| `CDXGEPLane::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `CDXGEPLane::XMLWriteAttributes(XMLDataSink&) const` | 1 | Trivial/Inline |
| `CDXGEPLane::WriteAttributesTo(CDXDataSink&) const` | 1 | Trivial/Inline |
| `CDXGEPLane::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)` | 1 | Trivial/Inline |
| `CDXGEPLane::~CDXGEPLane()` | 1 | Trivial/Inline |
| `CDXGEPLane::~CDXGEPLane()` | 5 | Medium |
| `CDXGEPLane::GetTag() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXGEPLane::Clone() const`

- **符号原名**：`__ZNK10CDXGEPLane5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
00000000004cd624	stp	x20, x19, [sp, #-0x20]!
00000000004cd628	stp	x29, x30, [sp, #0x10]
00000000004cd62c	add	x29, sp, #0x10
00000000004cd630	mov	x20, x0
00000000004cd634	mov	w0, #0x138
00000000004cd638	bl	0x889298 ; symbol stub for: __Znwm
00000000004cd63c	mov	x19, x0
00000000004cd640	mov	x1, x20
00000000004cd644	bl	__ZN16CDXGraphicObjectC2ERKS_
00000000004cd648	adrp	x8, 1277 ; 0x9ca000
00000000004cd64c	add	x8, x8, #0x6e0
00000000004cd650	str	x8, [x19]
00000000004cd654	mov	x0, x19
00000000004cd658	ldp	x29, x30, [sp, #0x10]
00000000004cd65c	ldp	x20, x19, [sp], #0x20
00000000004cd660	ret
00000000004cd664	mov	x20, x0
00000000004cd668	mov	x0, x19
00000000004cd66c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004cd670	mov	x0, x20
00000000004cd674	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXGEPLane::CDXGEPLane(int)`

- **符号原名**：`__ZN10CDXGEPLaneC2Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
00000000004cd594	stp	x29, x30, [sp, #-0x10]!
00000000004cd598	mov	x29, sp
00000000004cd59c	mov	x2, x1
00000000004cd5a0	mov	w1, #0x802f
00000000004cd5a4	bl	__ZN16CDXGraphicObjectC2Eti
00000000004cd5a8	adrp	x8, 1277 ; 0x9ca000
00000000004cd5ac	add	x8, x8, #0x6e0
00000000004cd5b0	str	x8, [x0]
00000000004cd5b4	ldp	x29, x30, [sp], #0x10
00000000004cd5b8	ret
```

### `CDXGEPLane::CDXGEPLane(int)`

- **符号原名**：`__ZN10CDXGEPLaneC1Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
00000000004cd5bc	stp	x29, x30, [sp, #-0x10]!
00000000004cd5c0	mov	x29, sp
00000000004cd5c4	mov	x2, x1
00000000004cd5c8	mov	w1, #0x802f
00000000004cd5cc	bl	__ZN16CDXGraphicObjectC2Eti
00000000004cd5d0	adrp	x8, 1277 ; 0x9ca000
00000000004cd5d4	add	x8, x8, #0x6e0
00000000004cd5d8	str	x8, [x0]
00000000004cd5dc	ldp	x29, x30, [sp], #0x10
00000000004cd5e0	ret
```

### `CDXGEPLane::CDXGEPLane(CDXGEPLane const&)`

- **符号原名**：`__ZN10CDXGEPLaneC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
00000000004cd5e4	stp	x29, x30, [sp, #-0x10]!
00000000004cd5e8	mov	x29, sp
00000000004cd5ec	bl	__ZN16CDXGraphicObjectC2ERKS_
00000000004cd5f0	adrp	x8, 1277 ; 0x9ca000
00000000004cd5f4	add	x8, x8, #0x6e0
00000000004cd5f8	str	x8, [x0]
00000000004cd5fc	ldp	x29, x30, [sp], #0x10
00000000004cd600	ret
```

### `CDXGEPLane::CDXGEPLane(CDXGEPLane const&)`

- **符号原名**：`__ZN10CDXGEPLaneC1ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
00000000004cd604	stp	x29, x30, [sp, #-0x10]!
00000000004cd608	mov	x29, sp
00000000004cd60c	bl	__ZN16CDXGraphicObjectC2ERKS_
00000000004cd610	adrp	x8, 1277 ; 0x9ca000
00000000004cd614	add	x8, x8, #0x6e0
00000000004cd618	str	x8, [x0]
00000000004cd61c	ldp	x29, x30, [sp], #0x10
00000000004cd620	ret
```

### `CDXGEPLane::~CDXGEPLane()`

- **符号原名**：`__ZN10CDXGEPLaneD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000004cd6bc	stp	x29, x30, [sp, #-0x10]!
00000000004cd6c0	mov	x29, sp
00000000004cd6c4	bl	__ZN16CDXGraphicObjectD2Ev
00000000004cd6c8	ldp	x29, x30, [sp], #0x10
00000000004cd6cc	b	0x889280 ; symbol stub for: __ZdlPv
```


# 类反汇编规范：`CDXBandMarker`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：14

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXBandMarker::CDXBandMarker(int)` | 8 | Medium |
| `CDXBandMarker::CDXBandMarker(int)` | 8 | Medium |
| `CDXBandMarker::CDXBandMarker(CDXBandMarker const&)` | 8 | Medium |
| `CDXBandMarker::CDXBandMarker(CDXBandMarker const&)` | 8 | Medium |
| `CDXBandMarker::Clone() const` | 21 | Medium |
| `CDXBandMarker::XMLObjectName() const` | 4 | Trivial/Inline |
| `CDXBandMarker::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)` | 1 | Trivial/Inline |
| `CDXBandMarker::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `CDXBandMarker::WriteAttributesTo(CDXDataSink&) const` | 1 | Trivial/Inline |
| `CDXBandMarker::XMLWriteAttributes(XMLDataSink&) const` | 1 | Trivial/Inline |
| `CDXBandMarker::~CDXBandMarker()` | 1 | Trivial/Inline |
| `CDXBandMarker::~CDXBandMarker()` | 5 | Medium |
| `CDXBandMarker::GetTag() const` | 2 | Trivial/Inline |
| `CDXBandMarker::~CDXBandMarker()` | 20 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXBandMarker::Clone() const`

- **符号原名**：`__ZNK13CDXBandMarker5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
00000000005a2914	stp	x20, x19, [sp, #-0x20]!
00000000005a2918	stp	x29, x30, [sp, #0x10]
00000000005a291c	add	x29, sp, #0x10
00000000005a2920	mov	x20, x0
00000000005a2924	mov	w0, #0x190
00000000005a2928	bl	0x889298 ; symbol stub for: __Znwm
00000000005a292c	mov	x19, x0
00000000005a2930	mov	x1, x20
00000000005a2934	bl	__ZN12CDXObjectTagC2ERKS_
00000000005a2938	adrp	x8, 1066 ; 0x9cc000
00000000005a293c	add	x8, x8, #0xa20
00000000005a2940	str	x8, [x19]
00000000005a2944	mov	x0, x19
00000000005a2948	ldp	x29, x30, [sp, #0x10]
00000000005a294c	ldp	x20, x19, [sp], #0x20
00000000005a2950	ret
00000000005a2954	mov	x20, x0
00000000005a2958	mov	x0, x19
00000000005a295c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005a2960	mov	x0, x20
00000000005a2964	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXBandMarker::~CDXBandMarker()`

- **符号原名**：`__ZN13CDXBandMarkerD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
00000000005a29a8	stp	x20, x19, [sp, #-0x20]!
00000000005a29ac	stp	x29, x30, [sp, #0x10]
00000000005a29b0	add	x29, sp, #0x10
00000000005a29b4	mov	x19, x0
00000000005a29b8	adrp	x8, 1076 ; 0x9d6000
00000000005a29bc	add	x8, x8, #0x808
00000000005a29c0	add	x8, x8, #0x10
00000000005a29c4	str	x8, [x0]
00000000005a29c8	ldrsb	w8, [x0, #0x17f]
00000000005a29cc	tbz	w8, #0x1f, 0x5a29d8
00000000005a29d0	ldr	x0, [x19, #0x168]
00000000005a29d4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005a29d8	ldrsb	w8, [x19, #0x157]
00000000005a29dc	tbz	w8, #0x1f, 0x5a29e8
00000000005a29e0	ldr	x0, [x19, #0x140]
00000000005a29e4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005a29e8	mov	x0, x19
00000000005a29ec	ldp	x29, x30, [sp, #0x10]
00000000005a29f0	ldp	x20, x19, [sp], #0x20
00000000005a29f4	b	__ZN16CDXGraphicObjectD2Ev
```

### `CDXBandMarker::CDXBandMarker(int)`

- **符号原名**：`__ZN13CDXBandMarkerC2Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
00000000005a2894	stp	x29, x30, [sp, #-0x10]!
00000000005a2898	mov	x29, sp
00000000005a289c	bl	__ZN12CDXObjectTagC2Ei
00000000005a28a0	adrp	x8, 1066 ; 0x9cc000
00000000005a28a4	add	x8, x8, #0xa20
00000000005a28a8	str	x8, [x0]
00000000005a28ac	ldp	x29, x30, [sp], #0x10
00000000005a28b0	ret
```

### `CDXBandMarker::CDXBandMarker(int)`

- **符号原名**：`__ZN13CDXBandMarkerC1Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
00000000005a28b4	stp	x29, x30, [sp, #-0x10]!
00000000005a28b8	mov	x29, sp
00000000005a28bc	bl	__ZN12CDXObjectTagC2Ei
00000000005a28c0	adrp	x8, 1066 ; 0x9cc000
00000000005a28c4	add	x8, x8, #0xa20
00000000005a28c8	str	x8, [x0]
00000000005a28cc	ldp	x29, x30, [sp], #0x10
00000000005a28d0	ret
```

### `CDXBandMarker::CDXBandMarker(CDXBandMarker const&)`

- **符号原名**：`__ZN13CDXBandMarkerC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
00000000005a28d4	stp	x29, x30, [sp, #-0x10]!
00000000005a28d8	mov	x29, sp
00000000005a28dc	bl	__ZN12CDXObjectTagC2ERKS_
00000000005a28e0	adrp	x8, 1066 ; 0x9cc000
00000000005a28e4	add	x8, x8, #0xa20
00000000005a28e8	str	x8, [x0]
00000000005a28ec	ldp	x29, x30, [sp], #0x10
00000000005a28f0	ret
```

### `CDXBandMarker::CDXBandMarker(CDXBandMarker const&)`

- **符号原名**：`__ZN13CDXBandMarkerC1ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
00000000005a28f4	stp	x29, x30, [sp, #-0x10]!
00000000005a28f8	mov	x29, sp
00000000005a28fc	bl	__ZN12CDXObjectTagC2ERKS_
00000000005a2900	adrp	x8, 1066 ; 0x9cc000
00000000005a2904	add	x8, x8, #0xa20
00000000005a2908	str	x8, [x0]
00000000005a290c	ldp	x29, x30, [sp], #0x10
00000000005a2910	ret
```

### `CDXBandMarker::~CDXBandMarker()`

- **符号原名**：`__ZN13CDXBandMarkerD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000005a298c	stp	x29, x30, [sp, #-0x10]!
00000000005a2990	mov	x29, sp
00000000005a2994	bl	__ZN13CDXBandMarkerD2Ev
00000000005a2998	ldp	x29, x30, [sp], #0x10
00000000005a299c	b	0x889280 ; symbol stub for: __ZdlPv
```


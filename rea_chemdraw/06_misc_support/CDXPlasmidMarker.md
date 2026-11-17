# 类反汇编规范：`CDXPlasmidMarker`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：14

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXPlasmidMarker::CDXPlasmidMarker(int)` | 9 | Medium |
| `CDXPlasmidMarker::CDXPlasmidMarker(int)` | 9 | Medium |
| `CDXPlasmidMarker::CDXPlasmidMarker(CDXPlasmidMarker const&)` | 13 | Medium |
| `CDXPlasmidMarker::CDXPlasmidMarker(CDXPlasmidMarker const&)` | 13 | Medium |
| `CDXPlasmidMarker::Clone() const` | 23 | Medium |
| `CDXPlasmidMarker::XMLObjectName() const` | 4 | Trivial/Inline |
| `CDXPlasmidMarker::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)` | 18 | Medium |
| `CDXPlasmidMarker::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 20 | Medium |
| `CDXPlasmidMarker::WriteAttributesTo(CDXDataSink&) const` | 14 | Medium |
| `CDXPlasmidMarker::XMLWriteAttributes(XMLDataSink&) const` | 14 | Medium |
| `CDXPlasmidMarker::~CDXPlasmidMarker()` | 1 | Trivial/Inline |
| `CDXPlasmidMarker::~CDXPlasmidMarker()` | 5 | Medium |
| `CDXPlasmidMarker::GetTag() const` | 2 | Trivial/Inline |
| `CDXPlasmidMarker::~CDXPlasmidMarker()` | 20 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXPlasmidMarker::Clone() const`

- **符号原名**：`__ZNK16CDXPlasmidMarker5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
0000000000135950	stp	x20, x19, [sp, #-0x20]!
0000000000135954	stp	x29, x30, [sp, #0x10]
0000000000135958	add	x29, sp, #0x10
000000000013595c	mov	x19, x0
0000000000135960	mov	w0, #0x198
0000000000135964	bl	0x889298 ; symbol stub for: __Znwm
0000000000135968	mov	x20, x0
000000000013596c	mov	x1, x19
0000000000135970	bl	__ZN12CDXObjectTagC2ERKS_
0000000000135974	adrp	x8, 2188 ; 0x9c1000
0000000000135978	add	x8, x8, #0x70
000000000013597c	str	x8, [x20]
0000000000135980	ldr	w8, [x19, #0x190]
0000000000135984	str	w8, [x20, #0x190]
0000000000135988	mov	x0, x20
000000000013598c	ldp	x29, x30, [sp, #0x10]
0000000000135990	ldp	x20, x19, [sp], #0x20
0000000000135994	ret
0000000000135998	mov	x19, x0
000000000013599c	mov	x0, x20
00000000001359a0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001359a4	mov	x0, x19
00000000001359a8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXPlasmidMarker::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN16CDXPlasmidMarker17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
0000000000135a04	stp	x20, x19, [sp, #-0x20]!
0000000000135a08	stp	x29, x30, [sp, #0x10]
0000000000135a0c	add	x29, sp, #0x10
0000000000135a10	mov	x19, x0
0000000000135a14	mov	w8, #0x1302
0000000000135a18	cmp	w1, w8
0000000000135a1c	b.ne	0x135a44
0000000000135a20	ldrsb	w8, [x2, #0x17]
0000000000135a24	ldr	x9, [x2]
0000000000135a28	cmp	w8, #0x0
0000000000135a2c	csel	x0, x9, x2, lt
0000000000135a30	bl	__ZN2cs10csStrToIntEPKc
0000000000135a34	str	w0, [x19, #0x190]
0000000000135a38	ldp	x29, x30, [sp, #0x10]
0000000000135a3c	ldp	x20, x19, [sp], #0x20
0000000000135a40	ret
0000000000135a44	mov	x0, x19
0000000000135a48	ldp	x29, x30, [sp, #0x10]
0000000000135a4c	ldp	x20, x19, [sp], #0x20
0000000000135a50	b	__ZN12CDXObjectTag17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
```

### `CDXPlasmidMarker::~CDXPlasmidMarker()`

- **符号原名**：`__ZN16CDXPlasmidMarkerD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
00000000001360d4	stp	x20, x19, [sp, #-0x20]!
00000000001360d8	stp	x29, x30, [sp, #0x10]
00000000001360dc	add	x29, sp, #0x10
00000000001360e0	mov	x19, x0
00000000001360e4	adrp	x8, 2208 ; 0x9d6000
00000000001360e8	add	x8, x8, #0x808
00000000001360ec	add	x8, x8, #0x10
00000000001360f0	str	x8, [x0]
00000000001360f4	ldrsb	w8, [x0, #0x17f]
00000000001360f8	tbz	w8, #0x1f, 0x136104
00000000001360fc	ldr	x0, [x19, #0x168]
0000000000136100	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000136104	ldrsb	w8, [x19, #0x157]
0000000000136108	tbz	w8, #0x1f, 0x136114
000000000013610c	ldr	x0, [x19, #0x140]
0000000000136110	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000136114	mov	x0, x19
0000000000136118	ldp	x29, x30, [sp, #0x10]
000000000013611c	ldp	x20, x19, [sp], #0x20
0000000000136120	b	__ZN16CDXGraphicObjectD2Ev
```

### `CDXPlasmidMarker::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)`

- **符号原名**：`__ZN16CDXPlasmidMarker14StoreAttributeER13CDXDataSourcetm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
00000000001359bc	stp	x20, x19, [sp, #-0x20]!
00000000001359c0	stp	x29, x30, [sp, #0x10]
00000000001359c4	add	x29, sp, #0x10
00000000001359c8	mov	x19, x0
00000000001359cc	mov	w8, #0x1302
00000000001359d0	cmp	w2, w8
00000000001359d4	b.ne	0x1359f4
00000000001359d8	mov	x0, x1
00000000001359dc	mov	x1, x3
00000000001359e0	bl	__ZN13CDXDataSource7GetUINTEm
00000000001359e4	str	w0, [x19, #0x190]
00000000001359e8	ldp	x29, x30, [sp, #0x10]
00000000001359ec	ldp	x20, x19, [sp], #0x20
00000000001359f0	ret
00000000001359f4	mov	x0, x19
00000000001359f8	ldp	x29, x30, [sp, #0x10]
00000000001359fc	ldp	x20, x19, [sp], #0x20
0000000000135a00	b	__ZN12CDXObjectTag14StoreAttributeER13CDXDataSourcetm
```

### `CDXPlasmidMarker::WriteAttributesTo(CDXDataSink&) const`

- **符号原名**：`__ZNK16CDXPlasmidMarker17WriteAttributesToER11CDXDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
0000000000135a54	stp	x20, x19, [sp, #-0x20]!
0000000000135a58	stp	x29, x30, [sp, #0x10]
0000000000135a5c	add	x29, sp, #0x10
0000000000135a60	mov	x19, x1
0000000000135a64	mov	x20, x0
0000000000135a68	ldr	w2, [x0, #0x190]
0000000000135a6c	mov	x0, x1
0000000000135a70	mov	w1, #0x1302
0000000000135a74	bl	__ZN11CDXDataSink12PutAttributeEti
0000000000135a78	mov	x0, x20
0000000000135a7c	mov	x1, x19
0000000000135a80	ldp	x29, x30, [sp, #0x10]
0000000000135a84	ldp	x20, x19, [sp], #0x20
0000000000135a88	b	__ZNK12CDXObjectTag17WriteAttributesToER11CDXDataSink
```

### `CDXPlasmidMarker::XMLWriteAttributes(XMLDataSink&) const`

- **符号原名**：`__ZNK16CDXPlasmidMarker18XMLWriteAttributesER11XMLDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
0000000000135a8c	stp	x20, x19, [sp, #-0x20]!
0000000000135a90	stp	x29, x30, [sp, #0x10]
0000000000135a94	add	x29, sp, #0x10
0000000000135a98	mov	x19, x1
0000000000135a9c	mov	x20, x0
0000000000135aa0	add	x2, x0, #0x190
0000000000135aa4	mov	x0, x1
0000000000135aa8	mov	w1, #0x1302
0000000000135aac	bl	__Z17CDXMLPutAttributeIiEvR11XMLDataSinktRKT_
0000000000135ab0	mov	x0, x20
0000000000135ab4	mov	x1, x19
0000000000135ab8	ldp	x29, x30, [sp, #0x10]
0000000000135abc	ldp	x20, x19, [sp], #0x20
0000000000135ac0	b	__ZNK12CDXObjectTag18XMLWriteAttributesER11XMLDataSink
```

### `CDXPlasmidMarker::CDXPlasmidMarker(CDXPlasmidMarker const&)`

- **符号原名**：`__ZN16CDXPlasmidMarkerC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
00000000001358e8	stp	x20, x19, [sp, #-0x20]!
00000000001358ec	stp	x29, x30, [sp, #0x10]
00000000001358f0	add	x29, sp, #0x10
00000000001358f4	mov	x19, x1
00000000001358f8	bl	__ZN12CDXObjectTagC2ERKS_
00000000001358fc	adrp	x8, 2188 ; 0x9c1000
0000000000135900	add	x8, x8, #0x70
0000000000135904	str	x8, [x0]
0000000000135908	ldr	w8, [x19, #0x190]
000000000013590c	str	w8, [x0, #0x190]
0000000000135910	ldp	x29, x30, [sp, #0x10]
0000000000135914	ldp	x20, x19, [sp], #0x20
0000000000135918	ret
```

### `CDXPlasmidMarker::CDXPlasmidMarker(CDXPlasmidMarker const&)`

- **符号原名**：`__ZN16CDXPlasmidMarkerC1ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
000000000013591c	stp	x20, x19, [sp, #-0x20]!
0000000000135920	stp	x29, x30, [sp, #0x10]
0000000000135924	add	x29, sp, #0x10
0000000000135928	mov	x19, x1
000000000013592c	bl	__ZN12CDXObjectTagC2ERKS_
0000000000135930	adrp	x8, 2188 ; 0x9c1000
0000000000135934	add	x8, x8, #0x70
0000000000135938	str	x8, [x0]
000000000013593c	ldr	w8, [x19, #0x190]
0000000000135940	str	w8, [x0, #0x190]
0000000000135944	ldp	x29, x30, [sp, #0x10]
0000000000135948	ldp	x20, x19, [sp], #0x20
000000000013594c	ret
```

### `CDXPlasmidMarker::CDXPlasmidMarker(int)`

- **符号原名**：`__ZN16CDXPlasmidMarkerC2Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
00000000001358a0	stp	x29, x30, [sp, #-0x10]!
00000000001358a4	mov	x29, sp
00000000001358a8	bl	__ZN12CDXObjectTagC2Ei
00000000001358ac	adrp	x8, 2188 ; 0x9c1000
00000000001358b0	add	x8, x8, #0x70
00000000001358b4	str	x8, [x0]
00000000001358b8	str	wzr, [x0, #0x190]
00000000001358bc	ldp	x29, x30, [sp], #0x10
00000000001358c0	ret
```

### `CDXPlasmidMarker::CDXPlasmidMarker(int)`

- **符号原名**：`__ZN16CDXPlasmidMarkerC1Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
00000000001358c4	stp	x29, x30, [sp, #-0x10]!
00000000001358c8	mov	x29, sp
00000000001358cc	bl	__ZN12CDXObjectTagC2Ei
00000000001358d0	adrp	x8, 2188 ; 0x9c1000
00000000001358d4	add	x8, x8, #0x70
00000000001358d8	str	x8, [x0]
00000000001358dc	str	wzr, [x0, #0x190]
00000000001358e0	ldp	x29, x30, [sp], #0x10
00000000001358e4	ret
```

### `CDXPlasmidMarker::~CDXPlasmidMarker()`

- **符号原名**：`__ZN16CDXPlasmidMarkerD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000136098	stp	x29, x30, [sp, #-0x10]!
000000000013609c	mov	x29, sp
00000000001360a0	bl	__ZN16CDXPlasmidMarkerD2Ev
00000000001360a4	ldp	x29, x30, [sp], #0x10
00000000001360a8	b	0x889280 ; symbol stub for: __ZdlPv
```


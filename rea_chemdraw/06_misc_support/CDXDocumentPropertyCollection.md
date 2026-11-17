# 类反汇编规范：`CDXDocumentPropertyCollection`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：9

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXDocumentPropertyCollection::CDXDocumentPropertyCollection(int)` | 10 | Medium |
| `CDXDocumentPropertyCollection::CDXDocumentPropertyCollection(int)` | 10 | Medium |
| `CDXDocumentPropertyCollection::GetTag() const` | 2 | Trivial/Inline |
| `CDXDocumentPropertyCollection::XMLObjectName() const` | 4 | Trivial/Inline |
| `CDXDocumentPropertyCollection::Clone() const` | 21 | Medium |
| `CDXDocumentPropertyCollection::AddProperty(CDXDocumentProperty*)` | 1 | Trivial/Inline |
| `CDXDocumentPropertyCollection::RemoveProperty(CDXDocumentProperty*)` | 2 | Trivial/Inline |
| `CDXDocumentPropertyCollection::~CDXDocumentPropertyCollection()` | 1 | Trivial/Inline |
| `CDXDocumentPropertyCollection::~CDXDocumentPropertyCollection()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXDocumentPropertyCollection::Clone() const`

- **符号原名**：`__ZNK29CDXDocumentPropertyCollection5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
00000000002664a0	stp	x20, x19, [sp, #-0x20]!
00000000002664a4	stp	x29, x30, [sp, #0x10]
00000000002664a8	add	x29, sp, #0x10
00000000002664ac	mov	x20, x0
00000000002664b0	mov	w0, #0x30
00000000002664b4	bl	0x889298 ; symbol stub for: __Znwm
00000000002664b8	mov	x19, x0
00000000002664bc	mov	x1, x20
00000000002664c0	bl	__ZN9CDXObjectC2ERKS_
00000000002664c4	adrp	x8, 1884 ; 0x9c2000
00000000002664c8	add	x8, x8, #0xea8
00000000002664cc	str	x8, [x19]
00000000002664d0	mov	x0, x19
00000000002664d4	ldp	x29, x30, [sp, #0x10]
00000000002664d8	ldp	x20, x19, [sp], #0x20
00000000002664dc	ret
00000000002664e0	mov	x20, x0
00000000002664e4	mov	x0, x19
00000000002664e8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002664ec	mov	x0, x20
00000000002664f0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXDocumentPropertyCollection::CDXDocumentPropertyCollection(int)`

- **符号原名**：`__ZN29CDXDocumentPropertyCollectionC2Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
0000000000266438	stp	x29, x30, [sp, #-0x10]!
000000000026643c	mov	x29, sp
0000000000266440	mov	x2, x1
0000000000266444	mov	w1, #0x8030
0000000000266448	bl	__ZN9CDXObjectC2Eti
000000000026644c	adrp	x8, 1884 ; 0x9c2000
0000000000266450	add	x8, x8, #0xea8
0000000000266454	str	x8, [x0]
0000000000266458	ldp	x29, x30, [sp], #0x10
000000000026645c	ret
```

### `CDXDocumentPropertyCollection::CDXDocumentPropertyCollection(int)`

- **符号原名**：`__ZN29CDXDocumentPropertyCollectionC1Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
0000000000266460	stp	x29, x30, [sp, #-0x10]!
0000000000266464	mov	x29, sp
0000000000266468	mov	x2, x1
000000000026646c	mov	w1, #0x8030
0000000000266470	bl	__ZN9CDXObjectC2Eti
0000000000266474	adrp	x8, 1884 ; 0x9c2000
0000000000266478	add	x8, x8, #0xea8
000000000026647c	str	x8, [x0]
0000000000266480	ldp	x29, x30, [sp], #0x10
0000000000266484	ret
```

### `CDXDocumentPropertyCollection::~CDXDocumentPropertyCollection()`

- **符号原名**：`__ZN29CDXDocumentPropertyCollectionD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000266504	stp	x29, x30, [sp, #-0x10]!
0000000000266508	mov	x29, sp
000000000026650c	bl	__ZN9CDXObjectD2Ev
0000000000266510	ldp	x29, x30, [sp], #0x10
0000000000266514	b	0x889280 ; symbol stub for: __ZdlPv
```


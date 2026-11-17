# 类反汇编规范：`CDXObjectsByTag`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXObjectsByTag::~CDXObjectsByTag()` | 1 | Trivial/Inline |
| `CDXObjectsByTag::WriteTo(CDXDataSink&) const` | 30 | Medium |
| `CDXObjectsByTag::XMLWrite(XMLDataSink&) const` | 30 | Medium |
| `CDXObjectsByTag::insertObj(CDXObject*)` | 19 | Medium |
| `CDXObjectsByTag::~CDXObjectsByTag()` | 40 | Complex |
| `CDXObjectsByTag::~CDXObjectsByTag()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXObjectsByTag::~CDXObjectsByTag()`

- **符号原名**：`__ZN15CDXObjectsByTagD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：40 行

```asm
0000000000692e4c	stp	x22, x21, [sp, #-0x30]!
0000000000692e50	stp	x20, x19, [sp, #0x10]
0000000000692e54	stp	x29, x30, [sp, #0x20]
0000000000692e58	add	x29, sp, #0x20
0000000000692e5c	mov	x19, x0
0000000000692e60	adrp	x8, 835 ; 0x9d5000
0000000000692e64	add	x8, x8, #0x2d0
0000000000692e68	mov	x21, x0
0000000000692e6c	str	x8, [x21], #0x10
0000000000692e70	mov	x20, x0
0000000000692e74	ldr	x22, [x20, #0x8]!
0000000000692e78	cmp	x22, x21
0000000000692e7c	b.eq	0x692ecc
0000000000692e80	ldr	x0, [x22, #0x28]
0000000000692e84	cbz	x0, 0x692e94
0000000000692e88	ldr	x8, [x0]
0000000000692e8c	ldr	x8, [x8, #0x48]
0000000000692e90	blr	x8
0000000000692e94	ldr	x9, [x22, #0x8]
0000000000692e98	cbz	x9, 0x692eac
0000000000692e9c	mov	x8, x9
0000000000692ea0	ldr	x9, [x9]
0000000000692ea4	cbnz	x9, 0x692e9c
0000000000692ea8	b	0x692ec0
0000000000692eac	ldr	x8, [x22, #0x10]
0000000000692eb0	ldr	x9, [x8]
0000000000692eb4	cmp	x9, x22
0000000000692eb8	mov	x22, x8
0000000000692ebc	b.ne	0x692eac
0000000000692ec0	mov	x22, x8
0000000000692ec4	cmp	x8, x21
0000000000692ec8	b.ne	0x692e80
0000000000692ecc	ldr	x1, [x19, #0x10]
0000000000692ed0	mov	x0, x20
0000000000692ed4	bl	__ZNSt3__16__treeINS_12__value_typeItP9CDXObjectEENS_19__map_value_compareItS4_NS_4lessItEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
0000000000692ed8	mov	x0, x19
0000000000692edc	ldp	x29, x30, [sp, #0x20]
0000000000692ee0	ldp	x20, x19, [sp, #0x10]
0000000000692ee4	ldp	x22, x21, [sp], #0x30
0000000000692ee8	ret
```

### `CDXObjectsByTag::WriteTo(CDXDataSink&) const`

- **符号原名**：`__ZNK15CDXObjectsByTag7WriteToER11CDXDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
0000000000692124	stp	x22, x21, [sp, #-0x30]!
0000000000692128	stp	x20, x19, [sp, #0x10]
000000000069212c	stp	x29, x30, [sp, #0x20]
0000000000692130	add	x29, sp, #0x20
0000000000692134	ldr	x21, [x0, #0x8]
0000000000692138	add	x20, x0, #0x10
000000000069213c	cmp	x21, x20
0000000000692140	b.eq	0x69218c
0000000000692144	mov	x19, x1
0000000000692148	ldr	x0, [x21, #0x28]
000000000069214c	mov	x1, x19
0000000000692150	bl	__ZNK9CDXObject7WriteToER11CDXDataSink
0000000000692154	ldr	x9, [x21, #0x8]
0000000000692158	cbz	x9, 0x69216c
000000000069215c	mov	x8, x9
0000000000692160	ldr	x9, [x9]
0000000000692164	cbnz	x9, 0x69215c
0000000000692168	b	0x692180
000000000069216c	ldr	x8, [x21, #0x10]
0000000000692170	ldr	x9, [x8]
0000000000692174	cmp	x9, x21
0000000000692178	mov	x21, x8
000000000069217c	b.ne	0x69216c
0000000000692180	mov	x21, x8
0000000000692184	cmp	x8, x20
0000000000692188	b.ne	0x692148
000000000069218c	ldp	x29, x30, [sp, #0x20]
0000000000692190	ldp	x20, x19, [sp, #0x10]
0000000000692194	ldp	x22, x21, [sp], #0x30
0000000000692198	ret
```

### `CDXObjectsByTag::XMLWrite(XMLDataSink&) const`

- **符号原名**：`__ZNK15CDXObjectsByTag8XMLWriteER11XMLDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
000000000069244c	stp	x22, x21, [sp, #-0x30]!
0000000000692450	stp	x20, x19, [sp, #0x10]
0000000000692454	stp	x29, x30, [sp, #0x20]
0000000000692458	add	x29, sp, #0x20
000000000069245c	ldr	x21, [x0, #0x8]
0000000000692460	add	x20, x0, #0x10
0000000000692464	cmp	x21, x20
0000000000692468	b.eq	0x6924b4
000000000069246c	mov	x19, x1
0000000000692470	ldr	x0, [x21, #0x28]
0000000000692474	mov	x1, x19
0000000000692478	bl	__ZNK9CDXObject8XMLWriteER11XMLDataSink
000000000069247c	ldr	x9, [x21, #0x8]
0000000000692480	cbz	x9, 0x692494
0000000000692484	mov	x8, x9
0000000000692488	ldr	x9, [x9]
000000000069248c	cbnz	x9, 0x692484
0000000000692490	b	0x6924a8
0000000000692494	ldr	x8, [x21, #0x10]
0000000000692498	ldr	x9, [x8]
000000000069249c	cmp	x9, x21
00000000006924a0	mov	x21, x8
00000000006924a4	b.ne	0x692494
00000000006924a8	mov	x21, x8
00000000006924ac	cmp	x8, x20
00000000006924b0	b.ne	0x692470
00000000006924b4	ldp	x29, x30, [sp, #0x20]
00000000006924b8	ldp	x20, x19, [sp, #0x10]
00000000006924bc	ldp	x22, x21, [sp], #0x30
00000000006924c0	ret
```

### `CDXObjectsByTag::insertObj(CDXObject*)`

- **符号原名**：`__ZN15CDXObjectsByTag9insertObjEP9CDXObject`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
00000000006928e4	sub	sp, sp, #0x30
00000000006928e8	stp	x20, x19, [sp, #0x10]
00000000006928ec	stp	x29, x30, [sp, #0x20]
00000000006928f0	add	x29, sp, #0x20
00000000006928f4	mov	x19, x1
00000000006928f8	add	x20, x0, #0x8
00000000006928fc	ldr	x8, [x1]
0000000000692900	ldr	x8, [x8, #0x60]
0000000000692904	mov	x0, x1
0000000000692908	blr	x8
000000000069290c	strh	w0, [sp]
0000000000692910	str	x19, [sp, #0x8]
0000000000692914	mov	x1, sp
0000000000692918	mov	x0, x20
000000000069291c	bl	__ZNSt3__16__treeINS_12__value_typeItP9CDXObjectEENS_19__map_value_compareItS4_NS_4lessItEELb1EEENS_9allocatorIS4_EEE15__emplace_multiIJNS_4pairIKtS3_EEEEENS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEDpOT_
0000000000692920	ldp	x29, x30, [sp, #0x20]
0000000000692924	ldp	x20, x19, [sp, #0x10]
0000000000692928	add	sp, sp, #0x30
000000000069292c	ret
```

### `CDXObjectsByTag::~CDXObjectsByTag()`

- **符号原名**：`__ZN15CDXObjectsByTagD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000692eec	stp	x29, x30, [sp, #-0x10]!
0000000000692ef0	mov	x29, sp
0000000000692ef4	bl	__ZN15CDXObjectsByTagD2Ev
0000000000692ef8	ldp	x29, x30, [sp], #0x10
0000000000692efc	b	0x889280 ; symbol stub for: __ZdlPv
```


# 类反汇编规范：`CDXAttributes`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXAttributes::Remove(CDXAttribute*)` | 41 | Complex |
| `CDXAttributes::Insert(CDXAttribute*)` | 19 | Medium |
| `CDXAttributes::WriteTo(CDXDataSink&) const` | 30 | Medium |
| `CDXAttributes::XMLWrite(XMLDataSink&) const` | 30 | Medium |
| `CDXAttributes::~CDXAttributes()` | 53 | Complex |
| `CDXAttributes::~CDXAttributes()` | 1 | Trivial/Inline |
| `CDXAttributes::~CDXAttributes()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXAttributes::~CDXAttributes()`

- **符号原名**：`__ZN13CDXAttributesD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：53 行

```asm
000000000069351c	stp	x24, x23, [sp, #-0x40]!
0000000000693520	stp	x22, x21, [sp, #0x10]
0000000000693524	stp	x20, x19, [sp, #0x20]
0000000000693528	stp	x29, x30, [sp, #0x30]
000000000069352c	add	x29, sp, #0x30
0000000000693530	mov	x19, x0
0000000000693534	adrp	x8, 834 ; 0x9d5000
0000000000693538	add	x8, x8, #0x2f0
000000000069353c	str	x8, [x0]
0000000000693540	add	x20, x0, #0x8
0000000000693544	ldr	x8, [x0, #0x18]
0000000000693548	cbz	x8, 0x6935cc
000000000069354c	ldr	x23, [x19, #0x8]
0000000000693550	add	x22, x19, #0x10
0000000000693554	cmp	x23, x22
0000000000693558	b.eq	0x6935b0
000000000069355c	ldr	x21, [x23, #0x28]
0000000000693560	cbz	x21, 0x693578
0000000000693564	ldr	x0, [x21]
0000000000693568	cbz	x0, 0x693570
000000000069356c	bl	0x889274 ; symbol stub for: __ZdaPv
0000000000693570	mov	x0, x21
0000000000693574	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000693578	ldr	x9, [x23, #0x8]
000000000069357c	cbz	x9, 0x693590
0000000000693580	mov	x8, x9
0000000000693584	ldr	x9, [x9]
0000000000693588	cbnz	x9, 0x693580
000000000069358c	b	0x6935a4
0000000000693590	ldr	x8, [x23, #0x10]
0000000000693594	ldr	x9, [x8]
0000000000693598	cmp	x9, x23
000000000069359c	mov	x23, x8
00000000006935a0	b.ne	0x693590
00000000006935a4	mov	x23, x8
00000000006935a8	cmp	x8, x22
00000000006935ac	b.ne	0x69355c
00000000006935b0	ldr	x1, [x19, #0x10]
00000000006935b4	mov	x0, x20
00000000006935b8	bl	__ZNSt3__16__treeINS_12__value_typeItP12CDXAttributeEENS_19__map_value_compareItS4_NS_4lessItEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000006935bc	mov	x1, #0x0
00000000006935c0	stp	xzr, xzr, [x19, #0x10]
00000000006935c4	str	x22, [x19, #0x8]
00000000006935c8	b	0x6935d0
00000000006935cc	ldr	x1, [x19, #0x10]
00000000006935d0	mov	x0, x20
00000000006935d4	bl	__ZNSt3__16__treeINS_12__value_typeItP12CDXAttributeEENS_19__map_value_compareItS4_NS_4lessItEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000006935d8	mov	x0, x19
00000000006935dc	ldp	x29, x30, [sp, #0x30]
00000000006935e0	ldp	x20, x19, [sp, #0x20]
00000000006935e4	ldp	x22, x21, [sp, #0x10]
00000000006935e8	ldp	x24, x23, [sp], #0x40
00000000006935ec	ret
```

### `CDXAttributes::Remove(CDXAttribute*)`

- **符号原名**：`__ZN13CDXAttributes6RemoveEP12CDXAttribute`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：41 行

```asm
00000000006919f4	stp	x22, x21, [sp, #-0x30]!
00000000006919f8	stp	x20, x19, [sp, #0x10]
00000000006919fc	stp	x29, x30, [sp, #0x20]
0000000000691a00	add	x29, sp, #0x20
0000000000691a04	cbz	x1, 0x691a4c
0000000000691a08	ldr	x9, [x0, #0x10]!
0000000000691a0c	cbz	x9, 0x691a4c
0000000000691a10	sub	x19, x0, #0x8
0000000000691a14	ldrh	w8, [x1, #0x10]
0000000000691a18	mov	x20, x0
0000000000691a1c	ldrh	w10, [x9, #0x20]
0000000000691a20	add	x11, x9, #0x8
0000000000691a24	cmp	w10, w8
0000000000691a28	csel	x10, x11, x9, lo
0000000000691a2c	csel	x20, x20, x9, lo
0000000000691a30	ldr	x9, [x10]
0000000000691a34	cbnz	x9, 0x691a1c
0000000000691a38	cmp	x20, x0
0000000000691a3c	b.eq	0x691a4c
0000000000691a40	ldrh	w9, [x20, #0x20]
0000000000691a44	cmp	w8, w9
0000000000691a48	b.hs	0x691a60
0000000000691a4c	mov	w0, #0x0
0000000000691a50	ldp	x29, x30, [sp, #0x20]
0000000000691a54	ldp	x20, x19, [sp, #0x10]
0000000000691a58	ldp	x22, x21, [sp], #0x30
0000000000691a5c	ret
0000000000691a60	ldr	x21, [x20, #0x28]
0000000000691a64	cbz	x21, 0x691a7c
0000000000691a68	ldr	x0, [x21]
0000000000691a6c	cbz	x0, 0x691a74
0000000000691a70	bl	0x889274 ; symbol stub for: __ZdaPv
0000000000691a74	mov	x0, x21
0000000000691a78	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000691a7c	mov	x0, x19
0000000000691a80	mov	x1, x20
0000000000691a84	bl	__ZNSt3__16__treeINS_12__value_typeItP12CDXAttributeEENS_19__map_value_compareItS4_NS_4lessItEELb1EEENS_9allocatorIS4_EEE21__remove_node_pointerEPNS_11__tree_nodeIS4_PvEE
0000000000691a88	mov	x0, x20
0000000000691a8c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000691a90	mov	w0, #0x1
0000000000691a94	b	0x691a50
```

### `CDXAttributes::WriteTo(CDXDataSink&) const`

- **符号原名**：`__ZNK13CDXAttributes7WriteToER11CDXDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
0000000000691dd0	stp	x22, x21, [sp, #-0x30]!
0000000000691dd4	stp	x20, x19, [sp, #0x10]
0000000000691dd8	stp	x29, x30, [sp, #0x20]
0000000000691ddc	add	x29, sp, #0x20
0000000000691de0	ldr	x21, [x0, #0x8]
0000000000691de4	add	x20, x0, #0x10
0000000000691de8	cmp	x21, x20
0000000000691dec	b.eq	0x691e38
0000000000691df0	mov	x19, x1
0000000000691df4	ldr	x0, [x21, #0x28]
0000000000691df8	mov	x1, x19
0000000000691dfc	bl	__ZNK12CDXAttribute7WriteToER11CDXDataSink
0000000000691e00	ldr	x9, [x21, #0x8]
0000000000691e04	cbz	x9, 0x691e18
0000000000691e08	mov	x8, x9
0000000000691e0c	ldr	x9, [x9]
0000000000691e10	cbnz	x9, 0x691e08
0000000000691e14	b	0x691e2c
0000000000691e18	ldr	x8, [x21, #0x10]
0000000000691e1c	ldr	x9, [x8]
0000000000691e20	cmp	x9, x21
0000000000691e24	mov	x21, x8
0000000000691e28	b.ne	0x691e18
0000000000691e2c	mov	x21, x8
0000000000691e30	cmp	x8, x20
0000000000691e34	b.ne	0x691df4
0000000000691e38	ldp	x29, x30, [sp, #0x20]
0000000000691e3c	ldp	x20, x19, [sp, #0x10]
0000000000691e40	ldp	x22, x21, [sp], #0x30
0000000000691e44	ret
```

### `CDXAttributes::XMLWrite(XMLDataSink&) const`

- **符号原名**：`__ZNK13CDXAttributes8XMLWriteER11XMLDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
0000000000691e58	stp	x22, x21, [sp, #-0x30]!
0000000000691e5c	stp	x20, x19, [sp, #0x10]
0000000000691e60	stp	x29, x30, [sp, #0x20]
0000000000691e64	add	x29, sp, #0x20
0000000000691e68	ldr	x21, [x0, #0x8]
0000000000691e6c	add	x20, x0, #0x10
0000000000691e70	cmp	x21, x20
0000000000691e74	b.eq	0x691ec0
0000000000691e78	mov	x19, x1
0000000000691e7c	ldr	x0, [x21, #0x28]
0000000000691e80	mov	x1, x19
0000000000691e84	bl	__ZNK12CDXAttribute8XMLWriteER11XMLDataSink
0000000000691e88	ldr	x9, [x21, #0x8]
0000000000691e8c	cbz	x9, 0x691ea0
0000000000691e90	mov	x8, x9
0000000000691e94	ldr	x9, [x9]
0000000000691e98	cbnz	x9, 0x691e90
0000000000691e9c	b	0x691eb4
0000000000691ea0	ldr	x8, [x21, #0x10]
0000000000691ea4	ldr	x9, [x8]
0000000000691ea8	cmp	x9, x21
0000000000691eac	mov	x21, x8
0000000000691eb0	b.ne	0x691ea0
0000000000691eb4	mov	x21, x8
0000000000691eb8	cmp	x8, x20
0000000000691ebc	b.ne	0x691e7c
0000000000691ec0	ldp	x29, x30, [sp, #0x20]
0000000000691ec4	ldp	x20, x19, [sp, #0x10]
0000000000691ec8	ldp	x22, x21, [sp], #0x30
0000000000691ecc	ret
```

### `CDXAttributes::Insert(CDXAttribute*)`

- **符号原名**：`__ZN13CDXAttributes6InsertEP12CDXAttribute`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
0000000000691b18	sub	sp, sp, #0x30
0000000000691b1c	stp	x20, x19, [sp, #0x10]
0000000000691b20	stp	x29, x30, [sp, #0x20]
0000000000691b24	add	x29, sp, #0x20
0000000000691b28	mov	x19, x1
0000000000691b2c	mov	x20, x0
0000000000691b30	bl	__ZN13CDXAttributes6RemoveEP12CDXAttribute
0000000000691b34	add	x0, x20, #0x8
0000000000691b38	ldrh	w8, [x19, #0x10]
0000000000691b3c	strh	w8, [sp]
0000000000691b40	str	x19, [sp, #0x8]
0000000000691b44	mov	x1, sp
0000000000691b48	mov	x2, sp
0000000000691b4c	bl	__ZNSt3__16__treeINS_12__value_typeItP12CDXAttributeEENS_19__map_value_compareItS4_NS_4lessItEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsItJNS_4pairIKtS3_EEEEENSD_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000691b50	and	x1, x1, #0xff
0000000000691b54	ldp	x29, x30, [sp, #0x20]
0000000000691b58	ldp	x20, x19, [sp, #0x10]
0000000000691b5c	add	sp, sp, #0x30
0000000000691b60	ret
```

### `CDXAttributes::~CDXAttributes()`

- **符号原名**：`__ZN13CDXAttributesD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000006935f4	stp	x29, x30, [sp, #-0x10]!
00000000006935f8	mov	x29, sp
00000000006935fc	bl	__ZN13CDXAttributesD2Ev
0000000000693600	ldp	x29, x30, [sp], #0x10
0000000000693604	b	0x889280 ; symbol stub for: __ZdlPv
```


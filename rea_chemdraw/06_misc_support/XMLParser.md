# 类反汇编规范：`XMLParser`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：11

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `XMLParser::XMLParser(XMLObjectIDTranslator*)` | 26 | Medium |
| `XMLParser::~XMLParser()` | 19 | Medium |
| `XMLParser::ResetSelf()` | 47 | Complex |
| `XMLParser::~XMLParser()` | 1 | Trivial/Inline |
| `XMLParser::~XMLParser()` | 1 | Trivial/Inline |
| `XMLParser::startElement(char const*, char const**)` | 40 | Complex |
| `XMLParser::startCDXObject(unsigned short, char const**)` | 97 | Complex |
| `XMLParser::endElement(char const*)` | 61 | Complex |
| `XMLParser::charData(char const*, int)` | 57 | Complex |
| `XMLParser::notStandaloneHandler()` | 2 | Trivial/Inline |
| `XMLParser::ResetParser()` | 9 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `XMLParser::startCDXObject(unsigned short, char const**)`

- **符号原名**：`__ZN9XMLParser14startCDXObjectEtPPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：97 行

```asm
00000000004b8d94	sub	sp, sp, #0x60
00000000004b8d98	stp	x24, x23, [sp, #0x20]
00000000004b8d9c	stp	x22, x21, [sp, #0x30]
00000000004b8da0	stp	x20, x19, [sp, #0x40]
00000000004b8da4	stp	x29, x30, [sp, #0x50]
00000000004b8da8	add	x29, sp, #0x50
00000000004b8dac	mov	x21, x2
00000000004b8db0	mov	x22, x1
00000000004b8db4	mov	x19, x0
00000000004b8db8	ldr	x0, [x2]
00000000004b8dbc	cbz	x0, 0x4b8e08
00000000004b8dc0	add	x23, x21, #0x10
00000000004b8dc4	adrp	x20, 1117 ; 0x915000
00000000004b8dc8	add	x20, x20, #0x6d2 ; literal pool for: "id"
00000000004b8dcc	mov	x1, x20
00000000004b8dd0	bl	0x889b5c ; symbol stub for: _strcmp
00000000004b8dd4	cbz	w0, 0x4b8de4
00000000004b8dd8	ldr	x0, [x23], #0x10
00000000004b8ddc	cbnz	x0, 0x4b8dcc
00000000004b8de0	b	0x4b8e08
00000000004b8de4	ldur	x0, [x23, #-0x8]
00000000004b8de8	bl	0x88943c ; symbol stub for: _atoi
00000000004b8dec	mov	x1, x0
00000000004b8df0	add	x0, x19, #0x18
00000000004b8df4	mov	x2, x22
00000000004b8df8	bl	__ZN16CDXObjectFactory14AllocateObjectEit
00000000004b8dfc	mov	x20, x0
00000000004b8e00	str	x0, [sp, #0x18]
00000000004b8e04	cbnz	x0, 0x4b8e20
00000000004b8e08	add	x0, x19, #0x18
00000000004b8e0c	mov	w1, #0x0
00000000004b8e10	mov	x2, x22
00000000004b8e14	bl	__ZN16CDXObjectFactory14AllocateObjectEit
00000000004b8e18	mov	x20, x0
00000000004b8e1c	str	x0, [sp, #0x18]
00000000004b8e20	ldr	x22, [x21]
00000000004b8e24	cbz	x22, 0x4b8e9c
00000000004b8e28	add	x23, x21, #0x10
00000000004b8e2c	adrp	x21, 1117 ; 0x915000
00000000004b8e30	add	x21, x21, #0x6d2 ; literal pool for: "id"
00000000004b8e34	mov	x0, x22
00000000004b8e38	mov	x1, x21
00000000004b8e3c	bl	0x889b5c ; symbol stub for: _strcmp
00000000004b8e40	cbz	w0, 0x4b8e94
00000000004b8e44	ldr	x8, [x19]
00000000004b8e48	ldr	x8, [x8, #0xe0]
00000000004b8e4c	mov	x0, x19
00000000004b8e50	mov	x1, x22
00000000004b8e54	blr	x8
00000000004b8e58	cbz	w0, 0x4b8e94
00000000004b8e5c	mov	x22, x0
00000000004b8e60	ldur	x1, [x23, #-0x8]
00000000004b8e64	mov	x0, sp
00000000004b8e68	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004b8e6c	ldr	x8, [x20]
00000000004b8e70	ldr	x8, [x8, #0x78]
00000000004b8e74	mov	x2, sp
00000000004b8e78	mov	x0, x20
00000000004b8e7c	mov	x1, x22
00000000004b8e80	blr	x8
00000000004b8e84	ldrsb	w8, [sp, #0x17]
00000000004b8e88	tbz	w8, #0x1f, 0x4b8e94
00000000004b8e8c	ldr	x0, [sp]
00000000004b8e90	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004b8e94	ldr	x22, [x23], #0x10
00000000004b8e98	cbnz	x22, 0x4b8e34
00000000004b8e9c	ldr	x8, [x19, #0xa0]
00000000004b8ea0	cbz	x8, 0x4b8ed4
00000000004b8ea4	ldr	x9, [x19, #0x80]
00000000004b8ea8	ldr	x10, [x19, #0x98]
00000000004b8eac	add	x8, x8, x10
00000000004b8eb0	sub	x8, x8, #0x1
00000000004b8eb4	lsr	x10, x8, #6
00000000004b8eb8	and	x10, x10, #0x3fffffffffffff8
00000000004b8ebc	ldr	x9, [x9, x10]
00000000004b8ec0	and	x8, x8, #0x1ff
00000000004b8ec4	ldr	x0, [x9, x8, lsl #3]
00000000004b8ec8	mov	x1, x20
00000000004b8ecc	bl	__ZN9CDXObject8AddChildEPS_
00000000004b8ed0	b	0x4b8ed8
00000000004b8ed4	str	x20, [x19, #0x70]
00000000004b8ed8	add	x0, x19, #0x78
00000000004b8edc	add	x1, sp, #0x18
00000000004b8ee0	bl	__ZNSt3__15dequeIP9CDXObjectNS_9allocatorIS2_EEE9push_backERKS2_
00000000004b8ee4	ldp	x29, x30, [sp, #0x50]
00000000004b8ee8	ldp	x20, x19, [sp, #0x40]
00000000004b8eec	ldp	x22, x21, [sp, #0x30]
00000000004b8ef0	ldp	x24, x23, [sp, #0x20]
00000000004b8ef4	add	sp, sp, #0x60
00000000004b8ef8	ret
00000000004b8efc	mov	x19, x0
00000000004b8f00	ldrsb	w8, [sp, #0x17]
00000000004b8f04	tbz	w8, #0x1f, 0x4b8f10
00000000004b8f08	ldr	x0, [sp]
00000000004b8f0c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004b8f10	mov	x0, x19
00000000004b8f14	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `XMLParser::endElement(char const*)`

- **符号原名**：`__ZN9XMLParser10endElementEPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：61 行

```asm
00000000004b8f18	stp	x20, x19, [sp, #-0x20]!
00000000004b8f1c	stp	x29, x30, [sp, #0x10]
00000000004b8f20	add	x29, sp, #0x10
00000000004b8f24	mov	x19, x0
00000000004b8f28	ldr	x8, [x0, #0x68]
00000000004b8f2c	cbz	x8, 0x4b8fb8
00000000004b8f30	ldr	x9, [x19, #0x60]
00000000004b8f34	add	x8, x8, x9
00000000004b8f38	sub	x8, x8, #0x1
00000000004b8f3c	ldr	x9, [x19, #0x48]
00000000004b8f40	lsr	x10, x8, #6
00000000004b8f44	and	x10, x10, #0x3fffffffffffff8
00000000004b8f48	ldr	x9, [x9, x10]
00000000004b8f4c	add	x20, x19, #0x40
00000000004b8f50	and	x8, x8, #0x1ff
00000000004b8f54	ldr	x0, [x9, x8, lsl #3]
00000000004b8f58	ldr	x8, [x0]
00000000004b8f5c	ldr	x8, [x8, #0x10]
00000000004b8f60	blr	x8
00000000004b8f64	ldp	x9, x8, [x19, #0x60]
00000000004b8f68	sub	x8, x8, #0x1
00000000004b8f6c	add	x9, x8, x9
00000000004b8f70	ldr	x10, [x19, #0x48]
00000000004b8f74	lsr	x11, x9, #6
00000000004b8f78	and	x11, x11, #0x3fffffffffffff8
00000000004b8f7c	ldr	x10, [x10, x11]
00000000004b8f80	and	x9, x9, #0x1ff
00000000004b8f84	ldr	x0, [x10, x9, lsl #3]
00000000004b8f88	cbz	x0, 0x4b8fa0
00000000004b8f8c	ldr	x8, [x0]
00000000004b8f90	ldr	x8, [x8, #0x8]
00000000004b8f94	blr	x8
00000000004b8f98	ldr	x8, [x19, #0x68]
00000000004b8f9c	sub	x8, x8, #0x1
00000000004b8fa0	str	x8, [x19, #0x68]
00000000004b8fa4	mov	x0, x20
00000000004b8fa8	mov	w1, #0x1
00000000004b8fac	ldp	x29, x30, [sp, #0x10]
00000000004b8fb0	ldp	x20, x19, [sp], #0x20
00000000004b8fb4	b	__ZNSt3__15dequeIP17XMLElementHandlerNS_9allocatorIS2_EEE25__maybe_remove_back_spareB8ue170006Eb
00000000004b8fb8	ldp	x9, x8, [x19, #0x98]
00000000004b8fbc	add	x8, x8, x9
00000000004b8fc0	sub	x8, x8, #0x1
00000000004b8fc4	ldr	x9, [x19, #0x80]
00000000004b8fc8	lsr	x10, x8, #6
00000000004b8fcc	and	x10, x10, #0x3fffffffffffff8
00000000004b8fd0	ldr	x9, [x9, x10]
00000000004b8fd4	add	x20, x19, #0x78
00000000004b8fd8	and	x8, x8, #0x1ff
00000000004b8fdc	ldr	x0, [x9, x8, lsl #3]
00000000004b8fe0	ldr	x8, [x0]
00000000004b8fe4	ldr	x8, [x8, #0x10]
00000000004b8fe8	blr	x8
00000000004b8fec	ldr	x8, [x19, #0xa0]
00000000004b8ff0	sub	x8, x8, #0x1
00000000004b8ff4	str	x8, [x19, #0xa0]
00000000004b8ff8	mov	x0, x20
00000000004b8ffc	mov	w1, #0x1
00000000004b9000	ldp	x29, x30, [sp, #0x10]
00000000004b9004	ldp	x20, x19, [sp], #0x20
00000000004b9008	b	__ZNSt3__15dequeIP9CDXObjectNS_9allocatorIS2_EEE25__maybe_remove_back_spareB8ue170006Eb
```

### `XMLParser::charData(char const*, int)`

- **符号原名**：`__ZN9XMLParser8charDataEPKci`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：57 行

```asm
00000000004b900c	sub	sp, sp, #0x40
00000000004b9010	stp	x20, x19, [sp, #0x20]
00000000004b9014	stp	x29, x30, [sp, #0x30]
00000000004b9018	add	x29, sp, #0x30
00000000004b901c	ldr	x8, [x0, #0x68]
00000000004b9020	cbz	x8, 0x4b9060
00000000004b9024	ldr	x9, [x0, #0x60]
00000000004b9028	add	x8, x8, x9
00000000004b902c	sub	x8, x8, #0x1
00000000004b9030	ldr	x9, [x0, #0x48]
00000000004b9034	lsr	x10, x8, #6
00000000004b9038	and	x10, x10, #0x3fffffffffffff8
00000000004b903c	ldr	x9, [x9, x10]
00000000004b9040	and	x8, x8, #0x1ff
00000000004b9044	ldr	x0, [x9, x8, lsl #3]
00000000004b9048	ldr	x8, [x0]
00000000004b904c	ldr	x3, [x8, #0x18]
00000000004b9050	ldp	x29, x30, [sp, #0x30]
00000000004b9054	ldp	x20, x19, [sp, #0x20]
00000000004b9058	add	sp, sp, #0x40
00000000004b905c	br	x3
00000000004b9060	ldr	x8, [x0, #0xa0]
00000000004b9064	cbz	x8, 0x4b9090
00000000004b9068	ldr	x9, [x0, #0x98]
00000000004b906c	add	x8, x8, x9
00000000004b9070	sub	x8, x8, #0x1
00000000004b9074	ldr	x9, [x0, #0x80]
00000000004b9078	lsr	x10, x8, #6
00000000004b907c	and	x10, x10, #0x3fffffffffffff8
00000000004b9080	ldr	x9, [x9, x10]
00000000004b9084	and	x8, x8, #0x1ff
00000000004b9088	ldr	x19, [x9, x8, lsl #3]
00000000004b908c	b	0x4b9094
00000000004b9090	mov	x19, #0x0
00000000004b9094	sxtw	x2, w2
00000000004b9098	add	x0, sp, #0x8
00000000004b909c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006EPKcm
00000000004b90a0	ldr	x8, [x19]
00000000004b90a4	ldr	x8, [x8, #0x80]
00000000004b90a8	add	x1, sp, #0x8
00000000004b90ac	mov	x0, x19
00000000004b90b0	blr	x8
00000000004b90b4	ldrsb	w8, [sp, #0x1f]
00000000004b90b8	tbz	w8, #0x1f, 0x4b90c4
00000000004b90bc	ldr	x0, [sp, #0x8]
00000000004b90c0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004b90c4	ldp	x29, x30, [sp, #0x30]
00000000004b90c8	ldp	x20, x19, [sp, #0x20]
00000000004b90cc	add	sp, sp, #0x40
00000000004b90d0	ret
00000000004b90d4	mov	x19, x0
00000000004b90d8	ldrsb	w8, [sp, #0x1f]
00000000004b90dc	tbz	w8, #0x1f, 0x4b90e8
00000000004b90e0	ldr	x0, [sp, #0x8]
00000000004b90e4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004b90e8	mov	x0, x19
00000000004b90ec	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `XMLParser::ResetSelf()`

- **符号原名**：`__ZN9XMLParser9ResetSelfEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：47 行

```asm
00000000004b8c30	stp	x20, x19, [sp, #-0x20]!
00000000004b8c34	stp	x29, x30, [sp, #0x10]
00000000004b8c38	add	x29, sp, #0x10
00000000004b8c3c	mov	x19, x0
00000000004b8c40	ldr	x8, [x0, #0x68]
00000000004b8c44	cbz	x8, 0x4b8ca0
00000000004b8c48	add	x20, x19, #0x40
00000000004b8c4c	ldr	x9, [x19, #0x60]
00000000004b8c50	sub	x8, x8, #0x1
00000000004b8c54	add	x9, x8, x9
00000000004b8c58	ldr	x10, [x19, #0x48]
00000000004b8c5c	lsr	x11, x9, #6
00000000004b8c60	and	x11, x11, #0x3fffffffffffff8
00000000004b8c64	ldr	x10, [x10, x11]
00000000004b8c68	and	x9, x9, #0x1ff
00000000004b8c6c	ldr	x0, [x10, x9, lsl #3]
00000000004b8c70	cbz	x0, 0x4b8c88
00000000004b8c74	ldr	x8, [x0]
00000000004b8c78	ldr	x8, [x8, #0x8]
00000000004b8c7c	blr	x8
00000000004b8c80	ldr	x8, [x19, #0x68]
00000000004b8c84	sub	x8, x8, #0x1
00000000004b8c88	str	x8, [x19, #0x68]
00000000004b8c8c	mov	x0, x20
00000000004b8c90	mov	w1, #0x1
00000000004b8c94	bl	__ZNSt3__15dequeIP17XMLElementHandlerNS_9allocatorIS2_EEE25__maybe_remove_back_spareB8ue170006Eb
00000000004b8c98	ldr	x8, [x19, #0x68]
00000000004b8c9c	cbnz	x8, 0x4b8c4c
00000000004b8ca0	ldr	x8, [x19, #0xa0]
00000000004b8ca4	cbz	x8, 0x4b8cc8
00000000004b8ca8	add	x20, x19, #0x78
00000000004b8cac	sub	x8, x8, #0x1
00000000004b8cb0	str	x8, [x19, #0xa0]
00000000004b8cb4	mov	x0, x20
00000000004b8cb8	mov	w1, #0x1
00000000004b8cbc	bl	__ZNSt3__15dequeIP9CDXObjectNS_9allocatorIS2_EEE25__maybe_remove_back_spareB8ue170006Eb
00000000004b8cc0	ldr	x8, [x19, #0xa0]
00000000004b8cc4	cbnz	x8, 0x4b8cac
00000000004b8cc8	ldr	x0, [x19, #0x70]
00000000004b8ccc	cbz	x0, 0x4b8ce0
00000000004b8cd0	ldr	x8, [x0]
00000000004b8cd4	ldr	x8, [x8, #0x48]
00000000004b8cd8	blr	x8
00000000004b8cdc	str	xzr, [x19, #0x70]
00000000004b8ce0	ldp	x29, x30, [sp, #0x10]
00000000004b8ce4	ldp	x20, x19, [sp], #0x20
00000000004b8ce8	ret
```

### `XMLParser::startElement(char const*, char const**)`

- **符号原名**：`__ZN9XMLParser12startElementEPKcPS1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：40 行

```asm
00000000004b8cf4	sub	sp, sp, #0x40
00000000004b8cf8	stp	x22, x21, [sp, #0x10]
00000000004b8cfc	stp	x20, x19, [sp, #0x20]
00000000004b8d00	stp	x29, x30, [sp, #0x30]
00000000004b8d04	add	x29, sp, #0x30
00000000004b8d08	mov	x20, x2
00000000004b8d0c	mov	x19, x0
00000000004b8d10	ldr	x21, [x0, #0x38]
00000000004b8d14	str	x1, [sp, #0x8]
00000000004b8d18	add	x1, sp, #0x8
00000000004b8d1c	mov	x0, x21
00000000004b8d20	bl	__ZNSt3__16__treeINS_12__value_typeIPKciEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE4findIS3_EENS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEERKT_
00000000004b8d24	add	x8, x21, #0x8
00000000004b8d28	cmp	x8, x0
00000000004b8d2c	b.eq	0x4b8d48
00000000004b8d30	ldr	w8, [x0, #0x28]
00000000004b8d34	and	w1, w8, #0xffff
00000000004b8d38	mov	w8, #0x8fff
00000000004b8d3c	cmp	w1, w8
00000000004b8d40	ccmp	w1, #0x0, #0x4, ne
00000000004b8d44	b.ne	0x4b8d74
00000000004b8d48	mov	w0, #0x10
00000000004b8d4c	bl	0x889298 ; symbol stub for: __Znwm
00000000004b8d50	adrp	x8, 1298 ; 0x9ca000
00000000004b8d54	add	x8, x8, #0x1a8
00000000004b8d58	add	x8, x8, #0x10
00000000004b8d5c	stp	x8, x19, [x0]
00000000004b8d60	str	x0, [sp, #0x8]
00000000004b8d64	add	x0, x19, #0x40
00000000004b8d68	add	x1, sp, #0x8
00000000004b8d6c	bl	__ZNSt3__15dequeIP17XMLElementHandlerNS_9allocatorIS2_EEE9push_backERKS2_
00000000004b8d70	b	0x4b8d80
00000000004b8d74	mov	x0, x19
00000000004b8d78	mov	x2, x20
00000000004b8d7c	bl	__ZN9XMLParser14startCDXObjectEtPPKc
00000000004b8d80	ldp	x29, x30, [sp, #0x30]
00000000004b8d84	ldp	x20, x19, [sp, #0x20]
00000000004b8d88	ldp	x22, x21, [sp, #0x10]
00000000004b8d8c	add	sp, sp, #0x40
00000000004b8d90	ret
```

### `XMLParser::XMLParser(XMLObjectIDTranslator*)`

- **符号原名**：`__ZN9XMLParserC2EP21XMLObjectIDTranslator`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：26 行

```asm
00000000004b8b7c	stp	x20, x19, [sp, #-0x20]!
00000000004b8b80	stp	x29, x30, [sp, #0x10]
00000000004b8b84	add	x29, sp, #0x10
00000000004b8b88	mov	x20, x1
00000000004b8b8c	mov	x19, x0
00000000004b8b90	mov	w1, #0x1
00000000004b8b94	bl	__ZN7expatppC2Eb
00000000004b8b98	adrp	x8, 1298 ; 0x9ca000
00000000004b8b9c	add	x8, x8, #0x1f0
00000000004b8ba0	str	x8, [x0], #0x18
00000000004b8ba4	bl	__ZN16CDXObjectFactoryC1Ev
00000000004b8ba8	str	xzr, [x19, #0xa0]
00000000004b8bac	movi.2d	v0, #0000000000000000
00000000004b8bb0	stp	q0, q0, [x19, #0x80]
00000000004b8bb4	stp	q0, q0, [x19, #0x60]
00000000004b8bb8	stp	q0, q0, [x19, #0x40]
00000000004b8bbc	str	x20, [x19, #0x38]
00000000004b8bc0	mov	x0, x19
00000000004b8bc4	ldp	x29, x30, [sp, #0x10]
00000000004b8bc8	ldp	x20, x19, [sp], #0x20
00000000004b8bcc	ret
00000000004b8bd0	mov	x20, x0
00000000004b8bd4	mov	x0, x19
00000000004b8bd8	bl	__ZN7expatppD2Ev
00000000004b8bdc	mov	x0, x20
00000000004b8be0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `XMLParser::~XMLParser()`

- **符号原名**：`__ZN9XMLParserD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
00000000004b8be4	stp	x20, x19, [sp, #-0x20]!
00000000004b8be8	stp	x29, x30, [sp, #0x10]
00000000004b8bec	add	x29, sp, #0x10
00000000004b8bf0	mov	x19, x0
00000000004b8bf4	adrp	x8, 1298 ; 0x9ca000
00000000004b8bf8	add	x8, x8, #0x1f0
00000000004b8bfc	str	x8, [x0]
00000000004b8c00	bl	__ZN9XMLParser9ResetSelfEv
00000000004b8c04	add	x0, x19, #0x78
00000000004b8c08	bl	__ZNSt3__15dequeIP9CDXObjectNS_9allocatorIS2_EEED2B8ue170006Ev
00000000004b8c0c	add	x0, x19, #0x40
00000000004b8c10	bl	__ZNSt3__15dequeIP17XMLElementHandlerNS_9allocatorIS2_EEED2B8ue170006Ev
00000000004b8c14	add	x0, x19, #0x18
00000000004b8c18	bl	__ZN16CDXObjectFactoryD1Ev
00000000004b8c1c	mov	x0, x19
00000000004b8c20	ldp	x29, x30, [sp, #0x10]
00000000004b8c24	ldp	x20, x19, [sp], #0x20
00000000004b8c28	b	__ZN7expatppD2Ev
00000000004b8c2c	bl	___clang_call_terminate
```

### `XMLParser::ResetParser()`

- **符号原名**：`__ZN9XMLParser11ResetParserEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
00000000004b90f8	stp	x20, x19, [sp, #-0x20]!
00000000004b90fc	stp	x29, x30, [sp, #0x10]
00000000004b9100	add	x29, sp, #0x10
00000000004b9104	mov	x19, x0
00000000004b9108	bl	__ZN7expatpp11ResetParserEv
00000000004b910c	mov	x0, x19
00000000004b9110	ldp	x29, x30, [sp, #0x10]
00000000004b9114	ldp	x20, x19, [sp], #0x20
00000000004b9118	b	__ZN9XMLParser9ResetSelfEv
```


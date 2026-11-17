# 类反汇编规范：`StructXMLParserTranslator`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `StructXMLParserTranslator::StructXMLParserTranslator()` | 38 | Complex |
| `StructXMLParserTranslator::StructXMLParserTranslator()` | 1 | Trivial/Inline |
| `StructXMLParserTranslator::GetTranslator()` | 36 | Complex |
| `StructXMLParserTranslator::~StructXMLParserTranslator()` | 10 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `StructXMLParserTranslator::StructXMLParserTranslator()`

- **符号原名**：`__ZN25StructXMLParserTranslatorC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：38 行

```asm
00000000002b8ed0	sub	sp, sp, #0x30
00000000002b8ed4	stp	x20, x19, [sp, #0x10]
00000000002b8ed8	stp	x29, x30, [sp, #0x20]
00000000002b8edc	add	x29, sp, #0x20
00000000002b8ee0	mov	x19, x0
00000000002b8ee4	str	xzr, [x0, #0x10]
00000000002b8ee8	mov	x8, x0
00000000002b8eec	str	xzr, [x8, #0x8]!
00000000002b8ef0	str	x8, [x0]
00000000002b8ef4	adrp	x8, 865 ; 0x619000
00000000002b8ef8	add	x8, x8, #0xf5a ; literal pool for: "chemicalstructures"
00000000002b8efc	str	x8, [sp]
00000000002b8f00	mov	w8, #0x3e8
00000000002b8f04	str	w8, [sp, #0x8]
00000000002b8f08	mov	x1, sp
00000000002b8f0c	mov	x2, sp
00000000002b8f10	bl	__ZNSt3__16__treeINS_12__value_typeIPKciEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JNS_4pairIKS3_iEEEEENSD_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000002b8f14	adrp	x8, 865 ; 0x619000
00000000002b8f18	add	x8, x8, #0xfb0 ; literal pool for: "struct"
00000000002b8f1c	str	x8, [sp]
00000000002b8f20	mov	w8, #0x3e9
00000000002b8f24	str	w8, [sp, #0x8]
00000000002b8f28	mov	x1, sp
00000000002b8f2c	mov	x2, sp
00000000002b8f30	mov	x0, x19
00000000002b8f34	bl	__ZNSt3__16__treeINS_12__value_typeIPKciEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JNS_4pairIKS3_iEEEEENSD_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000002b8f38	mov	x0, x19
00000000002b8f3c	ldp	x29, x30, [sp, #0x20]
00000000002b8f40	ldp	x20, x19, [sp, #0x10]
00000000002b8f44	add	sp, sp, #0x30
00000000002b8f48	ret
00000000002b8f4c	b	0x2b8f50
00000000002b8f50	mov	x20, x0
00000000002b8f54	ldr	x1, [x19, #0x8]
00000000002b8f58	mov	x0, x19
00000000002b8f5c	bl	__ZNSt3__16__treeINS_12__value_typeIPKciEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000002b8f60	mov	x0, x20
00000000002b8f64	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `StructXMLParserTranslator::GetTranslator()`

- **符号原名**：`__ZN25StructXMLParserTranslator13GetTranslatorEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
00000000002b8f6c	stp	x20, x19, [sp, #-0x20]!
00000000002b8f70	stp	x29, x30, [sp, #0x10]
00000000002b8f74	add	x29, sp, #0x10
00000000002b8f78	adrp	x8, 1048 ; 0x6d0000
00000000002b8f7c	add	x8, x8, #0xcc8
00000000002b8f80	ldaprb	w8, [x8]
00000000002b8f84	tbz	w8, #0x0, 0x2b8f9c
00000000002b8f88	adrp	x0, 1048 ; 0x6d0000
00000000002b8f8c	add	x0, x0, #0xcb0
00000000002b8f90	ldp	x29, x30, [sp, #0x10]
00000000002b8f94	ldp	x20, x19, [sp], #0x20
00000000002b8f98	ret
00000000002b8f9c	adrp	x0, 1048 ; 0x6d0000
00000000002b8fa0	add	x0, x0, #0xcc8
00000000002b8fa4	bl	0x575a34 ; symbol stub for: ___cxa_guard_acquire
00000000002b8fa8	cbz	w0, 0x2b8f88
00000000002b8fac	adrp	x0, 1048 ; 0x6d0000
00000000002b8fb0	add	x0, x0, #0xcb0
00000000002b8fb4	bl	__ZN25StructXMLParserTranslatorC2Ev
00000000002b8fb8	adrp	x0, 0 ; 0x2b8000
00000000002b8fbc	add	x0, x0, #0xffc
00000000002b8fc0	adrp	x1, 1048 ; 0x6d0000
00000000002b8fc4	add	x1, x1, #0xcb0
00000000002b8fc8	adrp	x2, -696 ; 0x0
00000000002b8fcc	add	x2, x2, #0x0
00000000002b8fd0	bl	0x5759e0 ; symbol stub for: ___cxa_atexit
00000000002b8fd4	adrp	x0, 1048 ; 0x6d0000
00000000002b8fd8	add	x0, x0, #0xcc8
00000000002b8fdc	bl	0x575a40 ; symbol stub for: ___cxa_guard_release
00000000002b8fe0	b	0x2b8f88
00000000002b8fe4	mov	x19, x0
00000000002b8fe8	adrp	x0, 1048 ; 0x6d0000
00000000002b8fec	add	x0, x0, #0xcc8
00000000002b8ff0	bl	0x575a28 ; symbol stub for: ___cxa_guard_abort
00000000002b8ff4	mov	x0, x19
00000000002b8ff8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `StructXMLParserTranslator::~StructXMLParserTranslator()`

- **符号原名**：`__ZN25StructXMLParserTranslatorD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
00000000002b8ffc	stp	x20, x19, [sp, #-0x20]!
00000000002b9000	stp	x29, x30, [sp, #0x10]
00000000002b9004	add	x29, sp, #0x10
00000000002b9008	mov	x19, x0
00000000002b900c	ldr	x1, [x0, #0x8]
00000000002b9010	bl	__ZNSt3__16__treeINS_12__value_typeIPKciEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000002b9014	mov	x0, x19
00000000002b9018	ldp	x29, x30, [sp, #0x10]
00000000002b901c	ldp	x20, x19, [sp], #0x20
00000000002b9020	ret
```


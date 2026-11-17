# 类反汇编规范：`CDXMLObjectIDTranslator`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXMLObjectIDTranslator::CDXMLObjectIDTranslator()` | 531 | Complex |
| `CDXMLObjectIDTranslator::CDXMLObjectIDTranslator()` | 1 | Trivial/Inline |
| `CDXMLObjectIDTranslator::GetTranslator()` | 36 | Complex |
| `CDXMLObjectIDTranslator::~CDXMLObjectIDTranslator()` | 10 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXMLObjectIDTranslator::CDXMLObjectIDTranslator()`

- **符号原名**：`__ZN23CDXMLObjectIDTranslatorC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：531 行

```asm
0000000000292ee4	sub	sp, sp, #0x40
0000000000292ee8	stp	x20, x19, [sp, #0x20]
0000000000292eec	stp	x29, x30, [sp, #0x30]
0000000000292ef0	add	x29, sp, #0x30
0000000000292ef4	mov	x19, x0
0000000000292ef8	str	xzr, [x0, #0x10]
0000000000292efc	mov	x8, x0
0000000000292f00	str	xzr, [x8, #0x8]!
0000000000292f04	str	x8, [x0]
0000000000292f08	adrp	x0, 1880 ; 0x9ea000
0000000000292f0c	add	x0, x0, #0x28
0000000000292f10	str	x0, [sp, #0x18]
0000000000292f14	bl	0x889838 ; symbol stub for: _pthread_mutex_lock
0000000000292f18	adrp	x8, 1677 ; 0x91f000
0000000000292f1c	add	x8, x8, #0xa7a ; literal pool for: "CDXML"
0000000000292f20	str	x8, [sp, #0x8]
0000000000292f24	mov	w8, #0x8000
0000000000292f28	str	w8, [sp, #0x10]
0000000000292f2c	add	x1, sp, #0x8
0000000000292f30	add	x2, sp, #0x8
0000000000292f34	mov	x0, x19
0000000000292f38	bl	__ZNSt3__16__treeINS_12__value_typeIPKciEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JNS_4pairIKS3_iEEEEENSD_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000292f3c	adrp	x8, 1673 ; 0x91b000
0000000000292f40	add	x8, x8, #0x6c1 ; literal pool for: "page"
0000000000292f44	str	x8, [sp, #0x8]
0000000000292f48	mov	w8, #0x8001
0000000000292f4c	str	w8, [sp, #0x10]
0000000000292f50	add	x1, sp, #0x8
0000000000292f54	add	x2, sp, #0x8
0000000000292f58	mov	x0, x19
0000000000292f5c	bl	__ZNSt3__16__treeINS_12__value_typeIPKciEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JNS_4pairIKS3_iEEEEENSD_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000292f60	adrp	x8, 1670 ; 0x918000
0000000000292f64	add	x8, x8, #0x55a ; literal pool for: "group"
0000000000292f68	str	x8, [sp, #0x8]
0000000000292f6c	mov	w8, #0x8002
0000000000292f70	str	w8, [sp, #0x10]
0000000000292f74	add	x1, sp, #0x8
0000000000292f78	add	x2, sp, #0x8
0000000000292f7c	mov	x0, x19
0000000000292f80	bl	__ZNSt3__16__treeINS_12__value_typeIPKciEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JNS_4pairIKS3_iEEEEENSD_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000292f84	adrp	x8, 1677 ; 0x91f000
0000000000292f88	add	x8, x8, #0xa80 ; literal pool for: "fragment"
0000000000292f8c	str	x8, [sp, #0x8]
0000000000292f90	mov	w8, #0x8003
0000000000292f94	str	w8, [sp, #0x10]
0000000000292f98	add	x1, sp, #0x8
0000000000292f9c	add	x2, sp, #0x8
0000000000292fa0	mov	x0, x19
0000000000292fa4	bl	__ZNSt3__16__treeINS_12__value_typeIPKciEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JNS_4pairIKS3_iEEEEENSD_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000292fa8	adrp	x8, 1668 ; 0x916000
0000000000292fac	add	x8, x8, #0x255 ; literal pool for: "n"
0000000000292fb0	str	x8, [sp, #0x8]
0000000000292fb4	mov	w8, #0x8004
0000000000292fb8	str	w8, [sp, #0x10]
0000000000292fbc	add	x1, sp, #0x8
0000000000292fc0	add	x2, sp, #0x8
0000000000292fc4	mov	x0, x19
0000000000292fc8	bl	__ZNSt3__16__treeINS_12__value_typeIPKciEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JNS_4pairIKS3_iEEEEENSD_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000292fcc	adrp	x8, 1667 ; 0x915000
0000000000292fd0	add	x8, x8, #0x4af ; literal pool for: "b"
0000000000292fd4	str	x8, [sp, #0x8]
0000000000292fd8	mov	w8, #0x8005
0000000000292fdc	str	w8, [sp, #0x10]
0000000000292fe0	add	x1, sp, #0x8
0000000000292fe4	add	x2, sp, #0x8
0000000000292fe8	mov	x0, x19
0000000000292fec	bl	__ZNSt3__16__treeINS_12__value_typeIPKciEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JNS_4pairIKS3_iEEEEENSD_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000292ff0	adrp	x8, 1677 ; 0x91f000
0000000000292ff4	add	x8, x8, #0x9f1 ; literal pool for: "t"
0000000000292ff8	str	x8, [sp, #0x8]
0000000000292ffc	mov	w8, #0x8006
0000000000293000	str	w8, [sp, #0x10]
0000000000293004	add	x1, sp, #0x8
0000000000293008	add	x2, sp, #0x8
000000000029300c	mov	x0, x19
0000000000293010	bl	__ZNSt3__16__treeINS_12__value_typeIPKciEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JNS_4pairIKS3_iEEEEENSD_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000293014	adrp	x8, 1676 ; 0x91f000
0000000000293018	add	x8, x8, #0xa89 ; literal pool for: "graphic"
000000000029301c	str	x8, [sp, #0x8]
0000000000293020	mov	w8, #0x8007
0000000000293024	str	w8, [sp, #0x10]
0000000000293028	add	x1, sp, #0x8
000000000029302c	add	x2, sp, #0x8
0000000000293030	mov	x0, x19
0000000000293034	bl	__ZNSt3__16__treeINS_12__value_typeIPKciEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JNS_4pairIKS3_iEEEEENSD_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000293038	adrp	x8, 1676 ; 0x91f000
000000000029303c	add	x8, x8, #0xa91 ; literal pool for: "curve"
0000000000293040	str	x8, [sp, #0x8]
0000000000293044	mov	w8, #0x8008
0000000000293048	str	w8, [sp, #0x10]
000000000029304c	add	x1, sp, #0x8
0000000000293050	add	x2, sp, #0x8
0000000000293054	mov	x0, x19
0000000000293058	bl	__ZNSt3__16__treeINS_12__value_typeIPKciEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JNS_4pairIKS3_iEEEEENSD_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000029305c	adrp	x8, 1666 ; 0x915000
0000000000293060	add	x8, x8, #0x6b2 ; literal pool for: "embeddedobject"
0000000000293064	str	x8, [sp, #0x8]
0000000000293068	mov	w8, #0x8009
000000000029306c	str	w8, [sp, #0x10]
0000000000293070	add	x1, sp, #0x8
0000000000293074	add	x2, sp, #0x8
0000000000293078	mov	x0, x19
000000000029307c	bl	__ZNSt3__16__treeINS_12__value_typeIPKciEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JNS_4pairIKS3_iEEEEENSD_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000293080	adrp	x8, 1676 ; 0x91f000
0000000000293084	add	x8, x8, #0xa97 ; literal pool for: "altgroup"
0000000000293088	str	x8, [sp, #0x8]
000000000029308c	mov	w8, #0x800a
0000000000293090	str	w8, [sp, #0x10]
0000000000293094	add	x1, sp, #0x8
0000000000293098	add	x2, sp, #0x8
000000000029309c	mov	x0, x19
00000000002930a0	bl	__ZNSt3__16__treeINS_12__value_typeIPKciEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JNS_4pairIKS3_iEEEEENSD_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000002930a4	adrp	x8, 1676 ; 0x91f000
00000000002930a8	add	x8, x8, #0xaa0 ; literal pool for: "templategrid"
00000000002930ac	str	x8, [sp, #0x8]
00000000002930b0	mov	w8, #0x800b
00000000002930b4	str	w8, [sp, #0x10]
00000000002930b8	add	x1, sp, #0x8
00000000002930bc	add	x2, sp, #0x8
00000000002930c0	mov	x0, x19
00000000002930c4	bl	__ZNSt3__16__treeINS_12__value_typeIPKciEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JNS_4pairIKS3_iEEEEENSD_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000002930c8	adrp	x8, 1676 ; 0x91f000
00000000002930cc	add	x8, x8, #0xaad ; literal pool for: "regnum"
00000000002930d0	str	x8, [sp, #0x8]
00000000002930d4	mov	w8, #0x800c
00000000002930d8	str	w8, [sp, #0x10]
00000000002930dc	add	x1, sp, #0x8
00000000002930e0	add	x2, sp, #0x8
00000000002930e4	mov	x0, x19
00000000002930e8	bl	__ZNSt3__16__treeINS_12__value_typeIPKciEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JNS_4pairIKS3_iEEEEENSD_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000002930ec	adrp	x8, 1676 ; 0x91f000
00000000002930f0	add	x8, x8, #0xab4 ; literal pool for: "scheme"
00000000002930f4	str	x8, [sp, #0x8]
00000000002930f8	mov	w8, #0x800d
00000000002930fc	str	w8, [sp, #0x10]
0000000000293100	add	x1, sp, #0x8
0000000000293104	add	x2, sp, #0x8
0000000000293108	mov	x0, x19
000000000029310c	bl	__ZNSt3__16__treeINS_12__value_typeIPKciEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JNS_4pairIKS3_iEEEEENSD_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000293110	adrp	x8, 1676 ; 0x91f000
0000000000293114	add	x8, x8, #0xabb ; literal pool for: "step"
0000000000293118	str	x8, [sp, #0x8]
000000000029311c	mov	w8, #0x800e
0000000000293120	str	w8, [sp, #0x10]
0000000000293124	add	x1, sp, #0x8
0000000000293128	add	x2, sp, #0x8
000000000029312c	mov	x0, x19
0000000000293130	bl	__ZNSt3__16__treeINS_12__value_typeIPKciEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JNS_4pairIKS3_iEEEEENSD_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000293134	adrp	x8, 1676 ; 0x91f000
0000000000293138	add	x8, x8, #0xac0 ; literal pool for: "objectdefinition"
000000000029313c	str	x8, [sp, #0x8]
0000000000293140	mov	w8, #0x800f
0000000000293144	str	w8, [sp, #0x10]
0000000000293148	add	x1, sp, #0x8
000000000029314c	add	x2, sp, #0x8
0000000000293150	mov	x0, x19
0000000000293154	bl	__ZNSt3__16__treeINS_12__value_typeIPKciEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JNS_4pairIKS3_iEEEEENSD_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000293158	adrp	x8, 1676 ; 0x91f000
000000000029315c	add	x8, x8, #0xad1 ; literal pool for: "spectrum"
0000000000293160	str	x8, [sp, #0x8]
0000000000293164	mov	w8, #0x8010
0000000000293168	str	w8, [sp, #0x10]
000000000029316c	add	x1, sp, #0x8
0000000000293170	add	x2, sp, #0x8
0000000000293174	mov	x0, x19
0000000000293178	bl	__ZNSt3__16__treeINS_12__value_typeIPKciEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JNS_4pairIKS3_iEEEEENSD_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000029317c	adrp	x8, 1676 ; 0x91f000
0000000000293180	add	x8, x8, #0xada ; literal pool for: "objecttag"
0000000000293184	str	x8, [sp, #0x8]
0000000000293188	mov	w8, #0x8011
000000000029318c	str	w8, [sp, #0x10]
0000000000293190	add	x1, sp, #0x8
0000000000293194	add	x2, sp, #0x8
0000000000293198	mov	x0, x19
000000000029319c	bl	__ZNSt3__16__treeINS_12__value_typeIPKciEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JNS_4pairIKS3_iEEEEENSD_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000002931a0	adrp	x8, 1667 ; 0x916000
00000000002931a4	add	x8, x8, #0x1a0 ; literal pool for: "sequence"
00000000002931a8	str	x8, [sp, #0x8]
00000000002931ac	mov	w8, #0x8013
00000000002931b0	str	w8, [sp, #0x10]
00000000002931b4	add	x1, sp, #0x8
00000000002931b8	add	x2, sp, #0x8
00000000002931bc	mov	x0, x19
00000000002931c0	bl	__ZNSt3__16__treeINS_12__value_typeIPKciEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JNS_4pairIKS3_iEEEEENSD_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000002931c4	adrp	x8, 1667 ; 0x916000
00000000002931c8	add	x8, x8, #0x1a9 ; literal pool for: "crossreference"
00000000002931cc	str	x8, [sp, #0x8]
00000000002931d0	mov	w8, #0x8014
00000000002931d4	str	w8, [sp, #0x10]
00000000002931d8	add	x1, sp, #0x8
00000000002931dc	add	x2, sp, #0x8
00000000002931e0	mov	x0, x19
00000000002931e4	bl	__ZNSt3__16__treeINS_12__value_typeIPKciEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JNS_4pairIKS3_iEEEEENSD_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000002931e8	adrp	x8, 1676 ; 0x91f000
00000000002931ec	add	x8, x8, #0xae4 ; literal pool for: "splitter"
00000000002931f0	str	x8, [sp, #0x8]
00000000002931f4	mov	w8, #0x8015
00000000002931f8	str	w8, [sp, #0x10]
00000000002931fc	add	x1, sp, #0x8
0000000000293200	add	x2, sp, #0x8
0000000000293204	mov	x0, x19
0000000000293208	bl	__ZNSt3__16__treeINS_12__value_typeIPKciEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JNS_4pairIKS3_iEEEEENSD_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000029320c	adrp	x8, 1671 ; 0x91a000
0000000000293210	add	x8, x8, #0x998 ; literal pool for: "table"
0000000000293214	str	x8, [sp, #0x8]
0000000000293218	mov	w8, #0x8016
000000000029321c	str	w8, [sp, #0x10]
0000000000293220	add	x1, sp, #0x8
0000000000293224	add	x2, sp, #0x8
0000000000293228	mov	x0, x19
000000000029322c	bl	__ZNSt3__16__treeINS_12__value_typeIPKciEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JNS_4pairIKS3_iEEEEENSD_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000293230	adrp	x8, 1676 ; 0x91f000
0000000000293234	add	x8, x8, #0xaed ; literal pool for: "bracketedgroup"
0000000000293238	str	x8, [sp, #0x8]
000000000029323c	mov	w8, #0x8017
0000000000293240	str	w8, [sp, #0x10]
0000000000293244	add	x1, sp, #0x8
0000000000293248	add	x2, sp, #0x8
000000000029324c	mov	x0, x19
0000000000293250	bl	__ZNSt3__16__treeINS_12__value_typeIPKciEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JNS_4pairIKS3_iEEEEENSD_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000293254	adrp	x8, 1676 ; 0x91f000
0000000000293258	add	x8, x8, #0xafc ; literal pool for: "bracketattachment"
000000000029325c	str	x8, [sp, #0x8]
0000000000293260	mov	w8, #0x8018
0000000000293264	str	w8, [sp, #0x10]
0000000000293268	add	x1, sp, #0x8
000000000029326c	add	x2, sp, #0x8
0000000000293270	mov	x0, x19
0000000000293274	bl	__ZNSt3__16__treeINS_12__value_typeIPKciEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JNS_4pairIKS3_iEEEEENSD_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000293278	adrp	x8, 1676 ; 0x91f000
000000000029327c	add	x8, x8, #0xb0e ; literal pool for: "crossingbond"
0000000000293280	str	x8, [sp, #0x8]
0000000000293284	mov	w8, #0x8019
0000000000293288	str	w8, [sp, #0x10]
000000000029328c	add	x1, sp, #0x8
0000000000293290	add	x2, sp, #0x8
0000000000293294	mov	x0, x19
0000000000293298	bl	__ZNSt3__16__treeINS_12__value_typeIPKciEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JNS_4pairIKS3_iEEEEENSD_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000029329c	adrp	x8, 1676 ; 0x91f000
00000000002932a0	add	x8, x8, #0xb1b ; literal pool for: "border"
00000000002932a4	str	x8, [sp, #0x8]
00000000002932a8	mov	w8, #0x801a
00000000002932ac	str	w8, [sp, #0x10]
00000000002932b0	add	x1, sp, #0x8
00000000002932b4	add	x2, sp, #0x8
00000000002932b8	mov	x0, x19
00000000002932bc	bl	__ZNSt3__16__treeINS_12__value_typeIPKciEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JNS_4pairIKS3_iEEEEENSD_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000002932c0	adrp	x8, 1676 ; 0x91f000
00000000002932c4	add	x8, x8, #0xb22 ; literal pool for: "geometry"
00000000002932c8	str	x8, [sp, #0x8]
; ... (truncated 281 instructions)
```

### `CDXMLObjectIDTranslator::GetTranslator()`

- **符号原名**：`__ZN23CDXMLObjectIDTranslator13GetTranslatorEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
0000000000293734	stp	x20, x19, [sp, #-0x20]!
0000000000293738	stp	x29, x30, [sp, #0x10]
000000000029373c	add	x29, sp, #0x10
0000000000293740	adrp	x8, 1879 ; 0x9ea000
0000000000293744	add	x8, x8, #0x80
0000000000293748	ldaprb	w8, [x8]
000000000029374c	tbz	w8, #0x0, 0x293764
0000000000293750	adrp	x0, 1879 ; 0x9ea000
0000000000293754	add	x0, x0, #0x68
0000000000293758	ldp	x29, x30, [sp, #0x10]
000000000029375c	ldp	x20, x19, [sp], #0x20
0000000000293760	ret
0000000000293764	adrp	x0, 1879 ; 0x9ea000
0000000000293768	add	x0, x0, #0x80
000000000029376c	bl	0x889310 ; symbol stub for: ___cxa_guard_acquire
0000000000293770	cbz	w0, 0x293750
0000000000293774	adrp	x0, 1879 ; 0x9ea000
0000000000293778	add	x0, x0, #0x68
000000000029377c	bl	__ZN23CDXMLObjectIDTranslatorC2Ev
0000000000293780	adrp	x0, 0 ; 0x293000
0000000000293784	add	x0, x0, #0x7c4
0000000000293788	adrp	x1, 1879 ; 0x9ea000
000000000029378c	add	x1, x1, #0x68
0000000000293790	adrp	x2, -659 ; 0x0
0000000000293794	add	x2, x2, #0x0
0000000000293798	bl	0x8892bc ; symbol stub for: ___cxa_atexit
000000000029379c	adrp	x0, 1879 ; 0x9ea000
00000000002937a0	add	x0, x0, #0x80
00000000002937a4	bl	0x88931c ; symbol stub for: ___cxa_guard_release
00000000002937a8	b	0x293750
00000000002937ac	mov	x19, x0
00000000002937b0	adrp	x0, 1879 ; 0x9ea000
00000000002937b4	add	x0, x0, #0x80
00000000002937b8	bl	0x889304 ; symbol stub for: ___cxa_guard_abort
00000000002937bc	mov	x0, x19
00000000002937c0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXMLObjectIDTranslator::~CDXMLObjectIDTranslator()`

- **符号原名**：`__ZN23CDXMLObjectIDTranslatorD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
00000000002937c4	stp	x20, x19, [sp, #-0x20]!
00000000002937c8	stp	x29, x30, [sp, #0x10]
00000000002937cc	add	x29, sp, #0x10
00000000002937d0	mov	x19, x0
00000000002937d4	ldr	x1, [x0, #0x8]
00000000002937d8	bl	__ZNSt3__16__treeINS_12__value_typeIPKciEENS_19__map_value_compareIS3_S4_14XMLCharPtrLessIS3_ELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000002937dc	mov	x0, x19
00000000002937e0	ldp	x29, x30, [sp, #0x10]
00000000002937e4	ldp	x20, x19, [sp], #0x20
00000000002937e8	ret
```


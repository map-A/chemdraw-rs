# 类反汇编规范：`CDXObjectsByID`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXObjectsByID::~CDXObjectsByID()` | 10 | Medium |
| `CDXObjectsByID::insertObj(CDXObject*)` | 13 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXObjectsByID::insertObj(CDXObject*)`

- **符号原名**：`__ZN14CDXObjectsByID9insertObjEP9CDXObject`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
00000000006928b0	sub	sp, sp, #0x20
00000000006928b4	stp	x29, x30, [sp, #0x10]
00000000006928b8	add	x29, sp, #0x10
00000000006928bc	ldr	w8, [x1, #0x8]
00000000006928c0	cbz	w8, 0x6928d8
00000000006928c4	str	w8, [sp]
00000000006928c8	str	x1, [sp, #0x8]
00000000006928cc	mov	x1, sp
00000000006928d0	mov	x2, sp
00000000006928d4	bl	__ZNSt3__16__treeINS_12__value_typeIiP9CDXObjectEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJNS_4pairIKiS3_EEEEENSD_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000006928d8	ldp	x29, x30, [sp, #0x10]
00000000006928dc	add	sp, sp, #0x20
00000000006928e0	ret
```

### `CDXObjectsByID::~CDXObjectsByID()`

- **符号原名**：`__ZN14CDXObjectsByIDD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
0000000000691c10	stp	x20, x19, [sp, #-0x20]!
0000000000691c14	stp	x29, x30, [sp, #0x10]
0000000000691c18	add	x29, sp, #0x10
0000000000691c1c	mov	x19, x0
0000000000691c20	ldr	x1, [x0, #0x8]
0000000000691c24	bl	__ZNSt3__16__treeINS_12__value_typeIiP9CDXObjectEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
0000000000691c28	mov	x0, x19
0000000000691c2c	ldp	x29, x30, [sp, #0x10]
0000000000691c30	ldp	x20, x19, [sp], #0x20
0000000000691c34	ret
```


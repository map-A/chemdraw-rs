# 类反汇编规范：`FragmentationLine`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `FragmentationLine::FragmentationLine(CDSpline*)` | 1 | Trivial/Inline |
| `FragmentationLine::FragmentationLine(CDSpline*)` | 91 | Complex |
| `FragmentationLine::~FragmentationLine()` | 17 | Medium |
| `FragmentationLine::~FragmentationLine()` | 17 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `FragmentationLine::FragmentationLine(CDSpline*)`

- **符号原名**：`__ZN17FragmentationLineC2EP8CDSpline`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：91 行

```asm
00000000004509d8	sub	sp, sp, #0x60
00000000004509dc	stp	x24, x23, [sp, #0x20]
00000000004509e0	stp	x22, x21, [sp, #0x30]
00000000004509e4	stp	x20, x19, [sp, #0x40]
00000000004509e8	stp	x29, x30, [sp, #0x50]
00000000004509ec	add	x29, sp, #0x50
00000000004509f0	mov	x9, x1
00000000004509f4	mov	x21, x0
00000000004509f8	adrp	x8, 600 ; 0x6a8000
00000000004509fc	add	x8, x8, #0x5b8
0000000000450a00	add	x8, x8, #0x10
0000000000450a04	mov	x22, x0
0000000000450a08	str	xzr, [x22, #0x10]!
0000000000450a0c	mov	x19, x0
0000000000450a10	str	x22, [x19, #0x8]!
0000000000450a14	str	x8, [x0]
0000000000450a18	str	xzr, [x0, #0x18]
0000000000450a1c	mov	x23, x0
0000000000450a20	str	xzr, [x23, #0x28]!
0000000000450a24	mov	x20, x0
0000000000450a28	str	x23, [x20, #0x20]!
0000000000450a2c	stp	xzr, x1, [x0, #0x30]
0000000000450a30	ldr	x8, [x1, #0x70]
0000000000450a34	add	x1, x8, #0x518
0000000000450a38	add	x24, sp, #0x8
0000000000450a3c	add	x8, sp, #0x8
0000000000450a40	mov	x0, x9
0000000000450a44	bl	__ZNK8CDSpline16FindCrossedBondsERK11CdSelection
0000000000450a48	cmp	x20, x24
0000000000450a4c	b.eq	0x450a64
0000000000450a50	ldr	x1, [sp, #0x8]
0000000000450a54	add	x8, sp, #0x8
0000000000450a58	add	x2, x8, #0x8
0000000000450a5c	mov	x0, x20
0000000000450a60	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SF_
0000000000450a64	ldr	x1, [sp, #0x10]
0000000000450a68	add	x0, sp, #0x8
0000000000450a6c	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000450a70	ldr	x24, [x20]
0000000000450a74	cmp	x24, x23
0000000000450a78	b.eq	0x450aec
0000000000450a7c	ldr	x8, [x24, #0x20]
0000000000450a80	ldr	x8, [x8, #0xf0]
0000000000450a84	str	x8, [sp, #0x8]
0000000000450a88	add	x1, sp, #0x8
0000000000450a8c	add	x2, sp, #0x8
0000000000450a90	mov	x0, x19
0000000000450a94	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000450a98	ldr	x8, [x24, #0x20]
0000000000450a9c	ldr	x8, [x8, #0xf8]
0000000000450aa0	str	x8, [sp, #0x8]
0000000000450aa4	add	x1, sp, #0x8
0000000000450aa8	add	x2, sp, #0x8
0000000000450aac	mov	x0, x19
0000000000450ab0	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000450ab4	ldr	x9, [x24, #0x8]
0000000000450ab8	cbz	x9, 0x450acc
0000000000450abc	mov	x8, x9
0000000000450ac0	ldr	x9, [x9]
0000000000450ac4	cbnz	x9, 0x450abc
0000000000450ac8	b	0x450ae0
0000000000450acc	ldr	x8, [x24, #0x10]
0000000000450ad0	ldr	x9, [x8]
0000000000450ad4	cmp	x9, x24
0000000000450ad8	mov	x24, x8
0000000000450adc	b.ne	0x450acc
0000000000450ae0	mov	x24, x8
0000000000450ae4	cmp	x8, x23
0000000000450ae8	b.ne	0x450a7c
0000000000450aec	mov	x0, x21
0000000000450af0	ldp	x29, x30, [sp, #0x50]
0000000000450af4	ldp	x20, x19, [sp, #0x40]
0000000000450af8	ldp	x22, x21, [sp, #0x30]
0000000000450afc	ldp	x24, x23, [sp, #0x20]
0000000000450b00	add	sp, sp, #0x60
0000000000450b04	ret
0000000000450b08	mov	x21, x0
0000000000450b0c	ldr	x1, [sp, #0x10]
0000000000450b10	add	x0, sp, #0x8
0000000000450b14	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000450b18	b	0x450b24
0000000000450b1c	b	0x450b20
0000000000450b20	mov	x21, x0
0000000000450b24	ldr	x1, [x23]
0000000000450b28	mov	x0, x20
0000000000450b2c	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000450b30	ldr	x1, [x22]
0000000000450b34	mov	x0, x19
0000000000450b38	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000450b3c	mov	x0, x21
0000000000450b40	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FragmentationLine::~FragmentationLine()`

- **符号原名**：`__ZN17FragmentationLineD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
0000000000450e90	stp	x20, x19, [sp, #-0x20]!
0000000000450e94	stp	x29, x30, [sp, #0x10]
0000000000450e98	add	x29, sp, #0x10
0000000000450e9c	mov	x19, x0
0000000000450ea0	adrp	x8, 600 ; 0x6a8000
0000000000450ea4	add	x8, x8, #0x5b8
0000000000450ea8	add	x8, x8, #0x10
0000000000450eac	str	x8, [x0], #0x20
0000000000450eb0	ldr	x1, [x19, #0x28]
0000000000450eb4	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000450eb8	add	x0, x19, #0x8
0000000000450ebc	ldr	x1, [x19, #0x10]
0000000000450ec0	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000450ec4	mov	x0, x19
0000000000450ec8	ldp	x29, x30, [sp, #0x10]
0000000000450ecc	ldp	x20, x19, [sp], #0x20
0000000000450ed0	ret
```

### `FragmentationLine::~FragmentationLine()`

- **符号原名**：`__ZN17FragmentationLineD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
0000000000450ed4	stp	x20, x19, [sp, #-0x20]!
0000000000450ed8	stp	x29, x30, [sp, #0x10]
0000000000450edc	add	x29, sp, #0x10
0000000000450ee0	mov	x19, x0
0000000000450ee4	adrp	x8, 600 ; 0x6a8000
0000000000450ee8	add	x8, x8, #0x5b8
0000000000450eec	add	x8, x8, #0x10
0000000000450ef0	str	x8, [x0], #0x20
0000000000450ef4	ldr	x1, [x19, #0x28]
0000000000450ef8	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000450efc	add	x0, x19, #0x8
0000000000450f00	ldr	x1, [x19, #0x10]
0000000000450f04	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000450f08	mov	x0, x19
0000000000450f0c	ldp	x29, x30, [sp, #0x10]
0000000000450f10	ldp	x20, x19, [sp], #0x20
0000000000450f14	b	0x5759a4 ; symbol stub for: __ZdlPv
```


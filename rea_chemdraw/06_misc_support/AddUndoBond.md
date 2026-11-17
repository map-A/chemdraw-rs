# 类反汇编规范：`AddUndoBond`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `AddUndoBond::operator()(CDBond*)` | 42 | Complex |
| `AddUndoBond::~AddUndoBond()` | 14 | Medium |
| `AddUndoBond::~AddUndoBond()` | 14 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `AddUndoBond::operator()(CDBond*)`

- **符号原名**：`__ZN11AddUndoBondclEP6CDBond`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：42 行

```asm
00000000001b9ccc	sub	sp, sp, #0x40
00000000001b9cd0	stp	x22, x21, [sp, #0x10]
00000000001b9cd4	stp	x20, x19, [sp, #0x20]
00000000001b9cd8	stp	x29, x30, [sp, #0x30]
00000000001b9cdc	add	x29, sp, #0x30
00000000001b9ce0	mov	x20, x1
00000000001b9ce4	add	x19, x0, #0x8
00000000001b9ce8	str	x1, [sp, #0x8]
00000000001b9cec	cbz	x1, 0x1b9d0c
00000000001b9cf0	mov	x21, x0
00000000001b9cf4	add	x1, sp, #0x8
00000000001b9cf8	mov	x0, x19
00000000001b9cfc	bl	__ZNKSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000001b9d00	add	x8, x21, #0x10
00000000001b9d04	cmp	x8, x0
00000000001b9d08	b.ne	0x1b9d4c
00000000001b9d0c	mov	w0, #0x70
00000000001b9d10	bl	0x5759bc ; symbol stub for: __Znwm
00000000001b9d14	mov	x21, x0
00000000001b9d18	mov	x1, x20
00000000001b9d1c	bl	__ZN18UndoBondPropertiesC1EP6CDBond
00000000001b9d20	ldr	x8, [x20]
00000000001b9d24	ldr	x8, [x8, #0x1c8]
00000000001b9d28	mov	x0, x20
00000000001b9d2c	mov	x1, x21
00000000001b9d30	mov	w2, #0x1
00000000001b9d34	blr	x8
00000000001b9d38	str	x20, [sp, #0x8]
00000000001b9d3c	add	x1, sp, #0x8
00000000001b9d40	add	x2, sp, #0x8
00000000001b9d44	mov	x0, x19
00000000001b9d48	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000001b9d4c	ldp	x29, x30, [sp, #0x30]
00000000001b9d50	ldp	x20, x19, [sp, #0x20]
00000000001b9d54	ldp	x22, x21, [sp, #0x10]
00000000001b9d58	add	sp, sp, #0x40
00000000001b9d5c	ret
00000000001b9d60	mov	x19, x0
00000000001b9d64	mov	x0, x21
00000000001b9d68	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001b9d6c	mov	x0, x19
00000000001b9d70	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `AddUndoBond::~AddUndoBond()`

- **符号原名**：`__ZN11AddUndoBondD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
00000000001b9dbc	stp	x20, x19, [sp, #-0x20]!
00000000001b9dc0	stp	x29, x30, [sp, #0x10]
00000000001b9dc4	add	x29, sp, #0x10
00000000001b9dc8	mov	x19, x0
00000000001b9dcc	adrp	x8, 1234 ; 0x68b000
00000000001b9dd0	add	x8, x8, #0x6f8
00000000001b9dd4	add	x8, x8, #0x10
00000000001b9dd8	str	x8, [x0], #0x8
00000000001b9ddc	ldr	x1, [x19, #0x10]
00000000001b9de0	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001b9de4	mov	x0, x19
00000000001b9de8	ldp	x29, x30, [sp, #0x10]
00000000001b9dec	ldp	x20, x19, [sp], #0x20
00000000001b9df0	ret
```

### `AddUndoBond::~AddUndoBond()`

- **符号原名**：`__ZN11AddUndoBondD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
00000000001b9df4	stp	x20, x19, [sp, #-0x20]!
00000000001b9df8	stp	x29, x30, [sp, #0x10]
00000000001b9dfc	add	x29, sp, #0x10
00000000001b9e00	mov	x19, x0
00000000001b9e04	adrp	x8, 1234 ; 0x68b000
00000000001b9e08	add	x8, x8, #0x6f8
00000000001b9e0c	add	x8, x8, #0x10
00000000001b9e10	str	x8, [x0], #0x8
00000000001b9e14	ldr	x1, [x19, #0x10]
00000000001b9e18	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001b9e1c	mov	x0, x19
00000000001b9e20	ldp	x29, x30, [sp, #0x10]
00000000001b9e24	ldp	x20, x19, [sp], #0x20
00000000001b9e28	b	0x5759a4 ; symbol stub for: __ZdlPv
```


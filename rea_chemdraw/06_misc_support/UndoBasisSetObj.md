# 类反汇编规范：`UndoBasisSetObj`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoBasisSetObj::UndoBasisSetObj(CDBasisSet*)` | 31 | Medium |
| `UndoBasisSetObj::UndoBasisSetObj(CDBasisSet*)` | 1 | Trivial/Inline |
| `UndoBasisSetObj::~UndoBasisSetObj()` | 14 | Medium |
| `UndoBasisSetObj::~UndoBasisSetObj()` | 15 | Medium |
| `UndoBasisSetObj::Perform()` | 13 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoBasisSetObj::UndoBasisSetObj(CDBasisSet*)`

- **符号原名**：`__ZN15UndoBasisSetObjC2EP10CDBasisSet`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：31 行

```asm
0000000000210a14	stp	x20, x19, [sp, #-0x20]!
0000000000210a18	stp	x29, x30, [sp, #0x10]
0000000000210a1c	add	x29, sp, #0x10
0000000000210a20	mov	x20, x1
0000000000210a24	mov	x19, x0
0000000000210a28	ldr	x8, [x1]
0000000000210a2c	ldr	x8, [x8, #0x18]
0000000000210a30	mov	x0, x1
0000000000210a34	blr	x8
0000000000210a38	ldr	x8, [x0, #0x70]
0000000000210a3c	ldr	x1, [x8, #0x8]
0000000000210a40	mov	x0, x19
0000000000210a44	mov	w2, #0xcf
0000000000210a48	bl	__ZN11UndoCommandC2EP11DocumentMaci
0000000000210a4c	adrp	x8, 1156 ; 0x694000
0000000000210a50	add	x8, x8, #0x448
0000000000210a54	add	x8, x8, #0x10
0000000000210a58	str	x8, [x19]
0000000000210a5c	str	x20, [x19, #0x18]
0000000000210a60	add	x0, x19, #0x20
0000000000210a64	add	x1, x20, #0x10
0000000000210a68	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
0000000000210a6c	mov	x0, x19
0000000000210a70	ldp	x29, x30, [sp, #0x10]
0000000000210a74	ldp	x20, x19, [sp], #0x20
0000000000210a78	ret
0000000000210a7c	mov	x20, x0
0000000000210a80	mov	x0, x19
0000000000210a84	bl	__ZN11UndoCommandD2Ev
0000000000210a88	mov	x0, x20
0000000000210a8c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoBasisSetObj::~UndoBasisSetObj()`

- **符号原名**：`__ZN15UndoBasisSetObjD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
0000000000210cc8	stp	x20, x19, [sp, #-0x20]!
0000000000210ccc	stp	x29, x30, [sp, #0x10]
0000000000210cd0	add	x29, sp, #0x10
0000000000210cd4	mov	x19, x0
0000000000210cd8	adrp	x8, 1156 ; 0x694000
0000000000210cdc	add	x8, x8, #0x448
0000000000210ce0	add	x8, x8, #0x10
0000000000210ce4	str	x8, [x0], #0x20
0000000000210ce8	ldr	x1, [x19, #0x28]
0000000000210cec	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000210cf0	mov	x0, x19
0000000000210cf4	bl	__ZN11UndoCommandD2Ev
0000000000210cf8	ldp	x29, x30, [sp, #0x10]
0000000000210cfc	ldp	x20, x19, [sp], #0x20
0000000000210d00	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `UndoBasisSetObj::~UndoBasisSetObj()`

- **符号原名**：`__ZN15UndoBasisSetObjD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
0000000000210c90	stp	x20, x19, [sp, #-0x20]!
0000000000210c94	stp	x29, x30, [sp, #0x10]
0000000000210c98	add	x29, sp, #0x10
0000000000210c9c	mov	x19, x0
0000000000210ca0	adrp	x8, 1156 ; 0x694000
0000000000210ca4	add	x8, x8, #0x448
0000000000210ca8	add	x8, x8, #0x10
0000000000210cac	str	x8, [x0], #0x20
0000000000210cb0	ldr	x1, [x19, #0x28]
0000000000210cb4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000210cb8	mov	x0, x19
0000000000210cbc	ldp	x29, x30, [sp, #0x10]
0000000000210cc0	ldp	x20, x19, [sp], #0x20
0000000000210cc4	b	__ZN11UndoCommandD2Ev
```

### `UndoBasisSetObj::Perform()`

- **符号原名**：`__ZN15UndoBasisSetObj7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
0000000000210d04	stp	x20, x19, [sp, #-0x20]!
0000000000210d08	stp	x29, x30, [sp, #0x10]
0000000000210d0c	add	x29, sp, #0x10
0000000000210d10	mov	x19, x0
0000000000210d14	ldr	x0, [x0, #0x18]
0000000000210d18	add	x1, x19, #0x20
0000000000210d1c	ldr	x8, [x0]
0000000000210d20	ldr	x8, [x8, #0x80]
0000000000210d24	blr	x8
0000000000210d28	str	xzr, [x19, #0x18]
0000000000210d2c	ldp	x29, x30, [sp, #0x10]
0000000000210d30	ldp	x20, x19, [sp], #0x20
0000000000210d34	ret
```


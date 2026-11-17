# 类反汇编规范：`FragmentKeeper`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `FragmentKeeper::FragmentKeeper(CDObjectSet<CDAtom> const&)` | 38 | Complex |
| `FragmentKeeper::FragmentKeeper(CDObjectSet<CDAtom> const&)` | 1 | Trivial/Inline |
| `FragmentKeeper::~FragmentKeeper()` | 14 | Medium |
| `FragmentKeeper::~FragmentKeeper()` | 14 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `FragmentKeeper::FragmentKeeper(CDObjectSet<CDAtom> const&)`

- **符号原名**：`__ZN14FragmentKeeperC2ERK11CDObjectSetI6CDAtomE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：38 行

```asm
00000000001b7fa0	sub	sp, sp, #0x50
00000000001b7fa4	stp	x22, x21, [sp, #0x20]
00000000001b7fa8	stp	x20, x19, [sp, #0x30]
00000000001b7fac	stp	x29, x30, [sp, #0x40]
00000000001b7fb0	add	x29, sp, #0x40
00000000001b7fb4	mov	x21, x1
00000000001b7fb8	mov	x19, x0
00000000001b7fbc	adrp	x8, 1236 ; 0x68b000
00000000001b7fc0	add	x8, x8, #0x5c0
00000000001b7fc4	add	x8, x8, #0x10
00000000001b7fc8	str	x8, [x0]
00000000001b7fcc	add	x20, x0, #0x8
00000000001b7fd0	mov	x0, x20
00000000001b7fd4	bl	__ZNSt3__13setIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000001b7fd8	stp	xzr, xzr, [x19, #0x20]
00000000001b7fdc	str	xzr, [x19, #0x30]
00000000001b7fe0	ldr	x8, [x21]
00000000001b7fe4	ldr	x0, [x8, #0x20]
00000000001b7fe8	ldr	x8, [x0]
00000000001b7fec	ldr	x9, [x8, #0x1f8]
00000000001b7ff0	mov	x8, sp
00000000001b7ff4	blr	x9
00000000001b7ff8	ldr	q0, [sp]
00000000001b7ffc	str	q0, [x19, #0x20]
00000000001b8000	ldr	d0, [sp, #0x10]
00000000001b8004	str	d0, [x19, #0x30]
00000000001b8008	mov	x0, x19
00000000001b800c	ldp	x29, x30, [sp, #0x40]
00000000001b8010	ldp	x20, x19, [sp, #0x30]
00000000001b8014	ldp	x22, x21, [sp, #0x20]
00000000001b8018	add	sp, sp, #0x50
00000000001b801c	ret
00000000001b8020	mov	x21, x0
00000000001b8024	ldr	x1, [x19, #0x10]
00000000001b8028	mov	x0, x20
00000000001b802c	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001b8030	mov	x0, x21
00000000001b8034	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FragmentKeeper::~FragmentKeeper()`

- **符号原名**：`__ZN14FragmentKeeperD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
00000000001b8248	stp	x20, x19, [sp, #-0x20]!
00000000001b824c	stp	x29, x30, [sp, #0x10]
00000000001b8250	add	x29, sp, #0x10
00000000001b8254	mov	x19, x0
00000000001b8258	adrp	x8, 1235 ; 0x68b000
00000000001b825c	add	x8, x8, #0x5c0
00000000001b8260	add	x8, x8, #0x10
00000000001b8264	str	x8, [x0], #0x8
00000000001b8268	ldr	x1, [x19, #0x10]
00000000001b826c	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001b8270	mov	x0, x19
00000000001b8274	ldp	x29, x30, [sp, #0x10]
00000000001b8278	ldp	x20, x19, [sp], #0x20
00000000001b827c	ret
```

### `FragmentKeeper::~FragmentKeeper()`

- **符号原名**：`__ZN14FragmentKeeperD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
00000000001b94d8	stp	x20, x19, [sp, #-0x20]!
00000000001b94dc	stp	x29, x30, [sp, #0x10]
00000000001b94e0	add	x29, sp, #0x10
00000000001b94e4	mov	x19, x0
00000000001b94e8	adrp	x8, 1234 ; 0x68b000
00000000001b94ec	add	x8, x8, #0x5c0
00000000001b94f0	add	x8, x8, #0x10
00000000001b94f4	str	x8, [x0], #0x8
00000000001b94f8	ldr	x1, [x19, #0x10]
00000000001b94fc	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001b9500	mov	x0, x19
00000000001b9504	ldp	x29, x30, [sp, #0x10]
00000000001b9508	ldp	x20, x19, [sp], #0x20
00000000001b950c	b	0x5759a4 ; symbol stub for: __ZdlPv
```


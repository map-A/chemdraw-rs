# 类反汇编规范：`AtomMapElement`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `AtomMapElement::~AtomMapElement()` | 14 | Medium |
| `AtomMapElement::~AtomMapElement()` | 14 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `AtomMapElement::~AtomMapElement()`

- **符号原名**：`__ZN14AtomMapElementD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
00000000001b609c	stp	x20, x19, [sp, #-0x20]!
00000000001b60a0	stp	x29, x30, [sp, #0x10]
00000000001b60a4	add	x29, sp, #0x10
00000000001b60a8	mov	x19, x0
00000000001b60ac	adrp	x8, 1237 ; 0x68b000
00000000001b60b0	add	x8, x8, #0x668
00000000001b60b4	add	x8, x8, #0x10
00000000001b60b8	str	x8, [x0], #0x8
00000000001b60bc	ldr	x1, [x19, #0x10]
00000000001b60c0	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001b60c4	mov	x0, x19
00000000001b60c8	ldp	x29, x30, [sp, #0x10]
00000000001b60cc	ldp	x20, x19, [sp], #0x20
00000000001b60d0	ret
```

### `AtomMapElement::~AtomMapElement()`

- **符号原名**：`__ZN14AtomMapElementD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
00000000001b95a4	stp	x20, x19, [sp, #-0x20]!
00000000001b95a8	stp	x29, x30, [sp, #0x10]
00000000001b95ac	add	x29, sp, #0x10
00000000001b95b0	mov	x19, x0
00000000001b95b4	adrp	x8, 1234 ; 0x68b000
00000000001b95b8	add	x8, x8, #0x668
00000000001b95bc	add	x8, x8, #0x10
00000000001b95c0	str	x8, [x0], #0x8
00000000001b95c4	ldr	x1, [x19, #0x10]
00000000001b95c8	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001b95cc	mov	x0, x19
00000000001b95d0	ldp	x29, x30, [sp, #0x10]
00000000001b95d4	ldp	x20, x19, [sp], #0x20
00000000001b95d8	b	0x5759a4 ; symbol stub for: __ZdlPv
```


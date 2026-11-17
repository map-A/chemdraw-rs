# 类反汇编规范：`algHierachicalClusterInternalNode`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `algHierachicalClusterInternalNode::~algHierachicalClusterInternalNode()` | 16 | Medium |
| `algHierachicalClusterInternalNode::~algHierachicalClusterInternalNode()` | 16 | Medium |
| `algHierachicalClusterInternalNode::IsLeaf()` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `algHierachicalClusterInternalNode::~algHierachicalClusterInternalNode()`

- **符号原名**：`__ZN33algHierachicalClusterInternalNodeD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
0000000000706790	stp	x20, x19, [sp, #-0x20]!
0000000000706794	stp	x29, x30, [sp, #0x10]
0000000000706798	add	x29, sp, #0x10
000000000070679c	mov	x19, x0
00000000007067a0	adrp	x8, 720 ; 0x9d6000
00000000007067a4	add	x8, x8, #0xe18
00000000007067a8	add	x8, x8, #0x10
00000000007067ac	str	x8, [x0]
00000000007067b0	ldr	x0, [x0, #0x18]
00000000007067b4	cbz	x0, 0x7067c0
00000000007067b8	str	x0, [x19, #0x20]
00000000007067bc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007067c0	mov	x0, x19
00000000007067c4	ldp	x29, x30, [sp, #0x10]
00000000007067c8	ldp	x20, x19, [sp], #0x20
00000000007067cc	ret
```

### `algHierachicalClusterInternalNode::~algHierachicalClusterInternalNode()`

- **符号原名**：`__ZN33algHierachicalClusterInternalNodeD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000007067d0	stp	x20, x19, [sp, #-0x20]!
00000000007067d4	stp	x29, x30, [sp, #0x10]
00000000007067d8	add	x29, sp, #0x10
00000000007067dc	mov	x19, x0
00000000007067e0	adrp	x8, 720 ; 0x9d6000
00000000007067e4	add	x8, x8, #0xe18
00000000007067e8	add	x8, x8, #0x10
00000000007067ec	str	x8, [x0]
00000000007067f0	ldr	x0, [x0, #0x18]
00000000007067f4	cbz	x0, 0x706800
00000000007067f8	str	x0, [x19, #0x20]
00000000007067fc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000706800	mov	x0, x19
0000000000706804	ldp	x29, x30, [sp, #0x10]
0000000000706808	ldp	x20, x19, [sp], #0x20
000000000070680c	b	0x889280 ; symbol stub for: __ZdlPv
```


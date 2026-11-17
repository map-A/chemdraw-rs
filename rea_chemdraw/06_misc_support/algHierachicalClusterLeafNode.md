# 类反汇编规范：`algHierachicalClusterLeafNode`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `algHierachicalClusterLeafNode::~algHierachicalClusterLeafNode()` | 16 | Medium |
| `algHierachicalClusterLeafNode::~algHierachicalClusterLeafNode()` | 16 | Medium |
| `algHierachicalClusterLeafNode::IsLeaf()` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `algHierachicalClusterLeafNode::~algHierachicalClusterLeafNode()`

- **符号原名**：`__ZN29algHierachicalClusterLeafNodeD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
0000000000706584	stp	x20, x19, [sp, #-0x20]!
0000000000706588	stp	x29, x30, [sp, #0x10]
000000000070658c	add	x29, sp, #0x10
0000000000706590	mov	x19, x0
0000000000706594	adrp	x8, 720 ; 0x9d6000
0000000000706598	add	x8, x8, #0xe18
000000000070659c	add	x8, x8, #0x10
00000000007065a0	str	x8, [x0]
00000000007065a4	ldr	x0, [x0, #0x18]
00000000007065a8	cbz	x0, 0x7065b4
00000000007065ac	str	x0, [x19, #0x20]
00000000007065b0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007065b4	mov	x0, x19
00000000007065b8	ldp	x29, x30, [sp, #0x10]
00000000007065bc	ldp	x20, x19, [sp], #0x20
00000000007065c0	ret
```

### `algHierachicalClusterLeafNode::~algHierachicalClusterLeafNode()`

- **符号原名**：`__ZN29algHierachicalClusterLeafNodeD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000007065c4	stp	x20, x19, [sp, #-0x20]!
00000000007065c8	stp	x29, x30, [sp, #0x10]
00000000007065cc	add	x29, sp, #0x10
00000000007065d0	mov	x19, x0
00000000007065d4	adrp	x8, 720 ; 0x9d6000
00000000007065d8	add	x8, x8, #0xe18
00000000007065dc	add	x8, x8, #0x10
00000000007065e0	str	x8, [x0]
00000000007065e4	ldr	x0, [x0, #0x18]
00000000007065e8	cbz	x0, 0x7065f4
00000000007065ec	str	x0, [x19, #0x20]
00000000007065f0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007065f4	mov	x0, x19
00000000007065f8	ldp	x29, x30, [sp, #0x10]
00000000007065fc	ldp	x20, x19, [sp], #0x20
0000000000706600	b	0x889280 ; symbol stub for: __ZdlPv
```


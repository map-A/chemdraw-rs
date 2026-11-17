# 类反汇编规范：`algHierachicalClusterNode`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `algHierachicalClusterNode::algHierachicalClusterNode(unsigned int, unsigned int)` | 32 | Medium |
| `algHierachicalClusterNode::~algHierachicalClusterNode()` | 1 | Trivial/Inline |
| `algHierachicalClusterNode::~algHierachicalClusterNode()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `algHierachicalClusterNode::algHierachicalClusterNode(unsigned int, unsigned int)`

- **符号原名**：`__ZN25algHierachicalClusterNodeC2Ejj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
0000000000706504	sub	sp, sp, #0x40
0000000000706508	stp	x22, x21, [sp, #0x10]
000000000070650c	stp	x20, x19, [sp, #0x20]
0000000000706510	stp	x29, x30, [sp, #0x30]
0000000000706514	add	x29, sp, #0x30
0000000000706518	mov	x19, x0
000000000070651c	adrp	x8, 720 ; 0x9d6000
0000000000706520	add	x8, x8, #0xe18
0000000000706524	add	x8, x8, #0x10
0000000000706528	stp	x8, xzr, [x0]
000000000070652c	str	w1, [x0, #0x10]
0000000000706530	mov	x20, x0
0000000000706534	str	xzr, [x20, #0x18]!
0000000000706538	stp	xzr, xzr, [x0, #0x20]
000000000070653c	mov	w1, w2
0000000000706540	str	wzr, [sp, #0xc]
0000000000706544	add	x2, sp, #0xc
0000000000706548	mov	x0, x20
000000000070654c	bl	__ZNSt3__16vectorIfNS_9allocatorIfEEE6resizeEmRKf
0000000000706550	mov	x0, x19
0000000000706554	ldp	x29, x30, [sp, #0x30]
0000000000706558	ldp	x20, x19, [sp, #0x20]
000000000070655c	ldp	x22, x21, [sp, #0x10]
0000000000706560	add	sp, sp, #0x40
0000000000706564	ret
0000000000706568	mov	x21, x0
000000000070656c	ldr	x0, [x20]
0000000000706570	cbz	x0, 0x70657c
0000000000706574	str	x0, [x19, #0x20]
0000000000706578	bl	0x889280 ; symbol stub for: __ZdlPv
000000000070657c	mov	x0, x21
0000000000706580	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```


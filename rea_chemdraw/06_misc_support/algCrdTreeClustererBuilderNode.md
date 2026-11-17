# 类反汇编规范：`algCrdTreeClustererBuilderNode`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `algCrdTreeClustererBuilderNode::MergeBuilderNodes(algCrdTreeClustererBuilderNode*)` | 99 | Complex |
| `algCrdTreeClustererBuilderNode::~algCrdTreeClustererBuilderNode()` | 16 | Medium |
| `algCrdTreeClustererBuilderNode::~algCrdTreeClustererBuilderNode()` | 16 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `algCrdTreeClustererBuilderNode::MergeBuilderNodes(algCrdTreeClustererBuilderNode*)`

- **符号原名**：`__ZN30algCrdTreeClustererBuilderNode17MergeBuilderNodesEPS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：99 行

```asm
0000000000704e34	sub	sp, sp, #0x70
0000000000704e38	stp	x22, x21, [sp, #0x40]
0000000000704e3c	stp	x20, x19, [sp, #0x50]
0000000000704e40	stp	x29, x30, [sp, #0x60]
0000000000704e44	add	x29, sp, #0x60
0000000000704e48	mov	x19, x1
0000000000704e4c	mov	x20, x0
0000000000704e50	stp	xzr, xzr, [sp, #0x28]
0000000000704e54	str	xzr, [sp, #0x38]
0000000000704e58	ldp	x9, x8, [x0, #0x8]
0000000000704e5c	sub	x21, x8, x9
0000000000704e60	asr	x1, x21, #3
0000000000704e64	add	x0, sp, #0x28
0000000000704e68	bl	__ZNSt3__16vectorIdNS_9allocatorIdEEE6resizeEm
0000000000704e6c	lsr	x8, x21, #3
0000000000704e70	cmp	w8, #0x1
0000000000704e74	b.lt	0x704eb4
0000000000704e78	ldr	x8, [x20, #0x8]
0000000000704e7c	ldr	x9, [x19, #0x8]
0000000000704e80	ldr	x10, [sp, #0x28]
0000000000704e84	ubfx	x11, x21, #3, #32
0000000000704e88	add	x11, x11, #0x1
0000000000704e8c	fmov	d0, #0.50000000
0000000000704e90	sub	w12, w11, #0x2
0000000000704e94	ldr	d1, [x8, w12, uxtw #3]
0000000000704e98	ldr	d2, [x9, w12, uxtw #3]
0000000000704e9c	fadd	d1, d1, d2
0000000000704ea0	fmul	d1, d1, d0
0000000000704ea4	str	d1, [x10, w12, uxtw #3]
0000000000704ea8	sub	x11, x11, #0x1
0000000000704eac	cmp	x11, #0x1
0000000000704eb0	b.hi	0x704e90
0000000000704eb4	add	x0, sp, #0x8
0000000000704eb8	add	x1, sp, #0x28
0000000000704ebc	bl	__ZN11algCrdPointC2ERNSt3__16vectorIdNS0_9allocatorIdEEEE
0000000000704ec0	mov	w0, #0x18
0000000000704ec4	bl	0x889298 ; symbol stub for: __Znwm
0000000000704ec8	mov	x20, x0
0000000000704ecc	add	x1, sp, #0x8
0000000000704ed0	bl	__ZN18algCrdTreeLeafNodeC2EP8algPoint
0000000000704ed4	mov	w0, #0x38
0000000000704ed8	bl	0x889298 ; symbol stub for: __Znwm
0000000000704edc	mov	x19, x0
0000000000704ee0	add	x1, sp, #0x8
0000000000704ee4	bl	__ZN11algCrdPointC2EPS_
0000000000704ee8	adrp	x8, 722 ; 0x9d6000
0000000000704eec	add	x8, x8, #0xd88
0000000000704ef0	add	x8, x8, #0x10
0000000000704ef4	str	x8, [x19]
0000000000704ef8	stp	x20, xzr, [x19, #0x20]
0000000000704efc	adrp	x8, 754 ; 0x9f6000
0000000000704f00	ldr	w9, [x8, #0x180]
0000000000704f04	add	w10, w9, #0x1
0000000000704f08	str	w10, [x8, #0x180]
0000000000704f0c	str	w9, [x19, #0x30]
0000000000704f10	adrp	x8, 707 ; 0x9c7000
0000000000704f14	add	x8, x8, #0xab0
0000000000704f18	add	x8, x8, #0x10
0000000000704f1c	str	x8, [sp, #0x8]
0000000000704f20	ldr	x0, [sp, #0x10]
0000000000704f24	cbz	x0, 0x704f30
0000000000704f28	str	x0, [sp, #0x18]
0000000000704f2c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000704f30	ldr	x0, [sp, #0x28]
0000000000704f34	cbz	x0, 0x704f40
0000000000704f38	str	x0, [sp, #0x30]
0000000000704f3c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000704f40	mov	x0, x19
0000000000704f44	ldp	x29, x30, [sp, #0x60]
0000000000704f48	ldp	x20, x19, [sp, #0x50]
0000000000704f4c	ldp	x22, x21, [sp, #0x40]
0000000000704f50	add	sp, sp, #0x70
0000000000704f54	ret
0000000000704f58	mov	x8, x19
0000000000704f5c	mov	x19, x0
0000000000704f60	mov	x0, x8
0000000000704f64	b	0x704f70
0000000000704f68	mov	x19, x0
0000000000704f6c	mov	x0, x20
0000000000704f70	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000704f74	b	0x704f88
0000000000704f78	b	0x704f7c
0000000000704f7c	mov	x19, x0
0000000000704f80	b	0x704fa8
0000000000704f84	mov	x19, x0
0000000000704f88	adrp	x8, 707 ; 0x9c7000
0000000000704f8c	add	x8, x8, #0xab0
0000000000704f90	add	x8, x8, #0x10
0000000000704f94	str	x8, [sp, #0x8]
0000000000704f98	ldr	x0, [sp, #0x10]
0000000000704f9c	cbz	x0, 0x704fa8
0000000000704fa0	str	x0, [sp, #0x18]
0000000000704fa4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000704fa8	ldr	x0, [sp, #0x28]
0000000000704fac	cbz	x0, 0x704fb8
0000000000704fb0	str	x0, [sp, #0x30]
0000000000704fb4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000704fb8	mov	x0, x19
0000000000704fbc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `algCrdTreeClustererBuilderNode::~algCrdTreeClustererBuilderNode()`

- **符号原名**：`__ZN30algCrdTreeClustererBuilderNodeD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
0000000000705ef8	stp	x20, x19, [sp, #-0x20]!
0000000000705efc	stp	x29, x30, [sp, #0x10]
0000000000705f00	add	x29, sp, #0x10
0000000000705f04	mov	x19, x0
0000000000705f08	adrp	x8, 706 ; 0x9c7000
0000000000705f0c	add	x8, x8, #0xab0
0000000000705f10	add	x8, x8, #0x10
0000000000705f14	str	x8, [x0]
0000000000705f18	ldr	x0, [x0, #0x8]
0000000000705f1c	cbz	x0, 0x705f28
0000000000705f20	str	x0, [x19, #0x10]
0000000000705f24	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000705f28	mov	x0, x19
0000000000705f2c	ldp	x29, x30, [sp, #0x10]
0000000000705f30	ldp	x20, x19, [sp], #0x20
0000000000705f34	ret
```

### `algCrdTreeClustererBuilderNode::~algCrdTreeClustererBuilderNode()`

- **符号原名**：`__ZN30algCrdTreeClustererBuilderNodeD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
0000000000705f38	stp	x20, x19, [sp, #-0x20]!
0000000000705f3c	stp	x29, x30, [sp, #0x10]
0000000000705f40	add	x29, sp, #0x10
0000000000705f44	mov	x19, x0
0000000000705f48	adrp	x8, 706 ; 0x9c7000
0000000000705f4c	add	x8, x8, #0xab0
0000000000705f50	add	x8, x8, #0x10
0000000000705f54	str	x8, [x0]
0000000000705f58	ldr	x0, [x0, #0x8]
0000000000705f5c	cbz	x0, 0x705f68
0000000000705f60	str	x0, [x19, #0x10]
0000000000705f64	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000705f68	mov	x0, x19
0000000000705f6c	ldp	x29, x30, [sp, #0x10]
0000000000705f70	ldp	x20, x19, [sp], #0x20
0000000000705f74	b	0x889280 ; symbol stub for: __ZdlPv
```


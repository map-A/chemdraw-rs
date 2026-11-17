# 类反汇编规范：`StringResourceProviderInterface`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `StringResourceProviderInterface::~StringResourceProviderInterface()` | 1 | Trivial/Inline |
| `StringResourceProviderInterface::~StringResourceProviderInterface()` | 1 | Trivial/Inline |
| `StringResourceProviderInterface::~StringResourceProviderInterface()` | 1 | Trivial/Inline |
| `StringResourceProviderInterface::SetSharedProvider(StringResourceProviderInterface&)` | 3 | Trivial/Inline |
| `StringResourceProviderInterface::GetSharedProvider()` | 40 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `StringResourceProviderInterface::GetSharedProvider()`

- **符号原名**：`__ZN31StringResourceProviderInterface17GetSharedProviderEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
0000000000483d38	stp	x20, x19, [sp, #-0x20]!
0000000000483d3c	stp	x29, x30, [sp, #0x10]
0000000000483d40	add	x29, sp, #0x10
0000000000483d44	adrp	x19, 652 ; 0x70f000
0000000000483d48	ldr	x0, [x19, #0x6a8]
0000000000483d4c	cbnz	x0, 0x483d6c
0000000000483d50	adrp	x8, 591 ; 0x6d2000
0000000000483d54	add	x8, x8, #0x8f0
0000000000483d58	ldaprb	w8, [x8]
0000000000483d5c	tbz	w8, #0x0, 0x483d78
0000000000483d60	adrp	x0, 591 ; 0x6d2000
0000000000483d64	add	x0, x0, #0x8b8
0000000000483d68	str	x0, [x19, #0x6a8]
0000000000483d6c	ldp	x29, x30, [sp, #0x10]
0000000000483d70	ldp	x20, x19, [sp], #0x20
0000000000483d74	ret
0000000000483d78	adrp	x0, 591 ; 0x6d2000
0000000000483d7c	add	x0, x0, #0x8f0
0000000000483d80	bl	0x575a34 ; symbol stub for: ___cxa_guard_acquire
0000000000483d84	cbz	w0, 0x483d60
0000000000483d88	adrp	x0, 591 ; 0x6d2000
0000000000483d8c	add	x0, x0, #0x8b8
0000000000483d90	bl	__ZN17StringRegistryMacC1Ev
0000000000483d94	adrp	x0, -730 ; 0x1a9000
0000000000483d98	add	x0, x0, #0x814
0000000000483d9c	adrp	x1, 591 ; 0x6d2000
0000000000483da0	add	x1, x1, #0x8b8
0000000000483da4	adrp	x2, -1155 ; 0x0
0000000000483da8	add	x2, x2, #0x0
0000000000483dac	bl	0x5759e0 ; symbol stub for: ___cxa_atexit
0000000000483db0	adrp	x0, 591 ; 0x6d2000
0000000000483db4	add	x0, x0, #0x8f0
0000000000483db8	bl	0x575a40 ; symbol stub for: ___cxa_guard_release
0000000000483dbc	b	0x483d60
0000000000483dc0	mov	x19, x0
0000000000483dc4	adrp	x0, 591 ; 0x6d2000
0000000000483dc8	add	x0, x0, #0x8f0
0000000000483dcc	bl	0x575a28 ; symbol stub for: ___cxa_guard_abort
0000000000483dd0	mov	x0, x19
0000000000483dd4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```


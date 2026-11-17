# 类反汇编规范：`csCompactTime`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `csCompactTime::Load(long const&)` | 4 | Trivial/Inline |
| `csCompactTime::Load(unsigned int)` | 16 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `csCompactTime::Load(unsigned int)`

- **符号原名**：`__ZN13csCompactTime4LoadEj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
000000000048cd44	stp	x20, x19, [sp, #-0x20]!
000000000048cd48	stp	x29, x30, [sp, #0x10]
000000000048cd4c	add	x29, sp, #0x10
000000000048cd50	mov	x19, x0
000000000048cd54	str	w1, [x0]
000000000048cd58	mov	w8, w1
000000000048cd5c	str	x8, [x0, #0x8]
000000000048cd60	mov	x0, #0x0
000000000048cd64	bl	0x889c4c ; symbol stub for: _time
000000000048cd68	and	x8, x0, #0xffffffff00000000
000000000048cd6c	ldr	x9, [x19, #0x8]
000000000048cd70	orr	x8, x9, x8
000000000048cd74	str	x8, [x19, #0x8]
000000000048cd78	ldp	x29, x30, [sp, #0x10]
000000000048cd7c	ldp	x20, x19, [sp], #0x20
000000000048cd80	ret
```


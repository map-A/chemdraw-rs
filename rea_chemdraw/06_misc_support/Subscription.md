# 类反汇编规范：`Subscription`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `Subscription::Subscription(unsigned long long, BroadcasterBase*)` | 2 | Trivial/Inline |
| `Subscription::Subscription(unsigned long long, BroadcasterBase*)` | 2 | Trivial/Inline |
| `Subscription::Subscription(Subscription const&)` | 2 | Trivial/Inline |
| `Subscription::operator=(Subscription const&)` | 27 | Medium |
| `Subscription::Subscription(Subscription const&)` | 2 | Trivial/Inline |
| `Subscription::Unsubscribe()` | 15 | Medium |
| `Subscription::~Subscription()` | 17 | Medium |
| `Subscription::~Subscription()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `Subscription::operator=(Subscription const&)`

- **符号原名**：`__ZN12SubscriptionaSERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
000000000033ea1c	stp	x20, x19, [sp, #-0x20]!
000000000033ea20	stp	x29, x30, [sp, #0x10]
000000000033ea24	add	x29, sp, #0x10
000000000033ea28	mov	x19, x0
000000000033ea2c	cmp	x1, x0
000000000033ea30	b.eq	0x33ea78
000000000033ea34	mov	x20, x1
000000000033ea38	ldr	x0, [x19, #0x8]
000000000033ea3c	cbz	x0, 0x33ea54
000000000033ea40	ldr	x8, [x0]
000000000033ea44	ldr	x8, [x8, #0x10]
000000000033ea48	mov	x1, x19
000000000033ea4c	blr	x8
000000000033ea50	str	xzr, [x19, #0x8]
000000000033ea54	ldr	x0, [x20, #0x8]
000000000033ea58	stp	xzr, x0, [x19]
000000000033ea5c	cbz	x0, 0x33ea78
000000000033ea60	ldr	x8, [x0]
000000000033ea64	ldr	x8, [x8, #0x18]
000000000033ea68	mov	x1, x20
000000000033ea6c	mov	x2, x19
000000000033ea70	blr	x8
000000000033ea74	str	x0, [x19]
000000000033ea78	mov	x0, x19
000000000033ea7c	ldp	x29, x30, [sp, #0x10]
000000000033ea80	ldp	x20, x19, [sp], #0x20
000000000033ea84	ret
```

### `Subscription::~Subscription()`

- **符号原名**：`__ZN12SubscriptionD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
000000000033eacc	stp	x20, x19, [sp, #-0x20]!
000000000033ead0	stp	x29, x30, [sp, #0x10]
000000000033ead4	add	x29, sp, #0x10
000000000033ead8	mov	x19, x0
000000000033eadc	ldr	x0, [x0, #0x8]
000000000033eae0	cbz	x0, 0x33eaf8
000000000033eae4	ldr	x8, [x0]
000000000033eae8	ldr	x8, [x8, #0x10]
000000000033eaec	mov	x1, x19
000000000033eaf0	blr	x8
000000000033eaf4	str	xzr, [x19, #0x8]
000000000033eaf8	str	xzr, [x19]
000000000033eafc	mov	x0, x19
000000000033eb00	ldp	x29, x30, [sp, #0x10]
000000000033eb04	ldp	x20, x19, [sp], #0x20
000000000033eb08	ret
000000000033eb0c	bl	___clang_call_terminate
```

### `Subscription::Unsubscribe()`

- **符号原名**：`__ZN12Subscription11UnsubscribeEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
000000000033ea90	stp	x20, x19, [sp, #-0x20]!
000000000033ea94	stp	x29, x30, [sp, #0x10]
000000000033ea98	add	x29, sp, #0x10
000000000033ea9c	mov	x19, x0
000000000033eaa0	ldr	x0, [x0, #0x8]
000000000033eaa4	cbz	x0, 0x33eabc
000000000033eaa8	ldr	x8, [x0]
000000000033eaac	ldr	x8, [x8, #0x10]
000000000033eab0	mov	x1, x19
000000000033eab4	blr	x8
000000000033eab8	str	xzr, [x19, #0x8]
000000000033eabc	str	xzr, [x19]
000000000033eac0	ldp	x29, x30, [sp, #0x10]
000000000033eac4	ldp	x20, x19, [sp], #0x20
000000000033eac8	ret
```


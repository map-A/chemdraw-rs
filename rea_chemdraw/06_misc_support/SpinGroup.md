# 类反汇编规范：`SpinGroup`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SpinGroup::SpinGroup()` | 46 | Complex |
| `SpinGroup::SpinGroup()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SpinGroup::SpinGroup()`

- **符号原名**：`__ZN9SpinGroupC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：46 行

```asm
000000000025d9c8	sub	sp, sp, #0x40
000000000025d9cc	stp	x22, x21, [sp, #0x10]
000000000025d9d0	stp	x20, x19, [sp, #0x20]
000000000025d9d4	stp	x29, x30, [sp, #0x30]
000000000025d9d8	add	x29, sp, #0x30
000000000025d9dc	mov	x19, x0
000000000025d9e0	str	wzr, [sp, #0xc]
000000000025d9e4	add	x2, sp, #0xc
000000000025d9e8	mov	w1, #0xc8
000000000025d9ec	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2EmRKi
000000000025d9f0	add	x20, x0, #0x18
000000000025d9f4	str	wzr, [sp, #0x8]
000000000025d9f8	add	x2, sp, #0x8
000000000025d9fc	mov	x0, x20
000000000025da00	mov	w1, #0xc8
000000000025da04	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2EmRKi
000000000025da08	add	x0, x19, #0x30
000000000025da0c	str	wzr, [sp, #0x4]
000000000025da10	add	x2, sp, #0x4
000000000025da14	mov	w1, #0xc8
000000000025da18	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2EmRKi
000000000025da1c	str	wzr, [x19, #0x48]
000000000025da20	adrp	x8, 822 ; 0x593000
000000000025da24	ldr	q0, [x8, #0x8b0]
000000000025da28	str	q0, [x19, #0x50]
000000000025da2c	mov	x8, #0x3ff0000000000000
000000000025da30	str	x8, [x19, #0x60]
000000000025da34	mov	x0, x19
000000000025da38	ldp	x29, x30, [sp, #0x30]
000000000025da3c	ldp	x20, x19, [sp, #0x20]
000000000025da40	ldp	x22, x21, [sp, #0x10]
000000000025da44	add	sp, sp, #0x40
000000000025da48	ret
000000000025da4c	mov	x21, x0
000000000025da50	ldr	x0, [x20]
000000000025da54	cbz	x0, 0x25da68
000000000025da58	str	x0, [x19, #0x20]
000000000025da5c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000025da60	b	0x25da68
000000000025da64	mov	x21, x0
000000000025da68	ldr	x0, [x19]
000000000025da6c	cbz	x0, 0x25da78
000000000025da70	str	x0, [x19, #0x8]
000000000025da74	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000025da78	mov	x0, x21
000000000025da7c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```


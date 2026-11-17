# 类反汇编规范：`PenStateRestore`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `PenStateRestore::PenStateRestore(CwPortBase*)` | 32 | Medium |
| `PenStateRestore::PenStateRestore(CwPortBase*)` | 1 | Trivial/Inline |
| `PenStateRestore::~PenStateRestore()` | 25 | Medium |
| `PenStateRestore::~PenStateRestore()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `PenStateRestore::PenStateRestore(CwPortBase*)`

- **符号原名**：`__ZN15PenStateRestoreC2EP10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
000000000013a054	sub	sp, sp, #0x30
000000000013a058	stp	x20, x19, [sp, #0x10]
000000000013a05c	stp	x29, x30, [sp, #0x20]
000000000013a060	add	x29, sp, #0x20
000000000013a064	mov	x19, x0
000000000013a068	str	x1, [x0]
000000000013a06c	str	wzr, [x0, #0x8]
000000000013a070	strb	wzr, [x0, #0xc]
000000000013a074	add	x20, x0, #0x10
000000000013a078	mov	x0, x20
000000000013a07c	bl	__ZN7CDColorC1Ev
000000000013a080	ldr	x0, [x19]
000000000013a084	cbz	x0, 0x13a0c0
000000000013a088	ldr	x8, [x0]
000000000013a08c	ldr	x8, [x8, #0x150]
000000000013a090	blr	x8
000000000013a094	str	w0, [x19, #0x8]
000000000013a098	ldr	x0, [x19]
000000000013a09c	ldr	x8, [x0]
000000000013a0a0	ldr	x8, [x8, #0x140]
000000000013a0a4	blr	x8
000000000013a0a8	strb	w0, [x19, #0xc]
000000000013a0ac	ldr	x0, [x19]
000000000013a0b0	mov	x8, sp
000000000013a0b4	bl	__ZNK10CwPortBase12GetForeColorEv
000000000013a0b8	ldr	q0, [sp]
000000000013a0bc	str	q0, [x20]
000000000013a0c0	mov	x0, x19
000000000013a0c4	ldp	x29, x30, [sp, #0x20]
000000000013a0c8	ldp	x20, x19, [sp, #0x10]
000000000013a0cc	add	sp, sp, #0x30
000000000013a0d0	ret
```

### `PenStateRestore::~PenStateRestore()`

- **符号原名**：`__ZN15PenStateRestoreD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
000000000013a0d8	stp	x20, x19, [sp, #-0x20]!
000000000013a0dc	stp	x29, x30, [sp, #0x10]
000000000013a0e0	add	x29, sp, #0x10
000000000013a0e4	mov	x19, x0
000000000013a0e8	ldr	x0, [x0]
000000000013a0ec	cbz	x0, 0x13a128
000000000013a0f0	add	x1, x19, #0x8
000000000013a0f4	ldr	x8, [x0]
000000000013a0f8	ldr	x8, [x8, #0x148]
000000000013a0fc	blr	x8
000000000013a100	ldr	x0, [x19]
000000000013a104	ldrb	w1, [x19, #0xc]
000000000013a108	ldr	x8, [x0]
000000000013a10c	ldr	x8, [x8, #0x138]
000000000013a110	blr	x8
000000000013a114	mov	x1, x19
000000000013a118	ldr	x0, [x1], #0x10
000000000013a11c	ldr	x8, [x0]
000000000013a120	ldr	x8, [x8, #0x30]
000000000013a124	blr	x8
000000000013a128	mov	x0, x19
000000000013a12c	ldp	x29, x30, [sp, #0x10]
000000000013a130	ldp	x20, x19, [sp], #0x20
000000000013a134	ret
000000000013a138	bl	___clang_call_terminate
```


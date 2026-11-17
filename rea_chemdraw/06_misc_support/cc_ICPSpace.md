# 类反汇编规范：`cc_ICPSpace`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `cc_ICPSpace::~cc_ICPSpace()` | 1 | Trivial/Inline |
| `cc_ICPSpace::~cc_ICPSpace()` | 5 | Medium |
| `cc_ICPSpace::~cc_ICPSpace()` | 20 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `cc_ICPSpace::~cc_ICPSpace()`

- **符号原名**：`__ZN11cc_ICPSpaceD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
00000000003a4f28	stp	x20, x19, [sp, #-0x20]!
00000000003a4f2c	stp	x29, x30, [sp, #0x10]
00000000003a4f30	add	x29, sp, #0x10
00000000003a4f34	mov	x19, x0
00000000003a4f38	adrp	x8, 1571 ; 0x9c7000
00000000003a4f3c	add	x8, x8, #0xa18
00000000003a4f40	add	x8, x8, #0x10
00000000003a4f44	str	x8, [x0]
00000000003a4f48	ldr	x20, [x0, #0x8]
00000000003a4f4c	cbz	x20, 0x3a4f68
00000000003a4f50	ldr	x0, [x20]
00000000003a4f54	cbz	x0, 0x3a4f60
00000000003a4f58	str	x0, [x20, #0x8]
00000000003a4f5c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a4f60	mov	x0, x20
00000000003a4f64	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a4f68	mov	x0, x19
00000000003a4f6c	ldp	x29, x30, [sp, #0x10]
00000000003a4f70	ldp	x20, x19, [sp], #0x20
00000000003a4f74	ret
```

### `cc_ICPSpace::~cc_ICPSpace()`

- **符号原名**：`__ZN11cc_ICPSpaceD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000003a4f14	stp	x29, x30, [sp, #-0x10]!
00000000003a4f18	mov	x29, sp
00000000003a4f1c	bl	__ZN11cc_ICPSpaceD2Ev
00000000003a4f20	ldp	x29, x30, [sp], #0x10
00000000003a4f24	b	0x889280 ; symbol stub for: __ZdlPv
```


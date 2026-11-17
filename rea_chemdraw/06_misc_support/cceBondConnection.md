# 类反汇编规范：`cceBondConnection`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `cceBondConnection::~cceBondConnection()` | 1 | Trivial/Inline |
| `cceBondConnection::~cceBondConnection()` | 5 | Medium |
| `cceBondConnection::Dump(unsigned long, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, bool) const` | 1 | Trivial/Inline |
| `cceBondConnection::~cceBondConnection()` | 28 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `cceBondConnection::~cceBondConnection()`

- **符号原名**：`__ZN17cceBondConnectionD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
00000000006da5a0	stp	x20, x19, [sp, #-0x20]!
00000000006da5a4	stp	x29, x30, [sp, #0x10]
00000000006da5a8	add	x29, sp, #0x10
00000000006da5ac	mov	x19, x0
00000000006da5b0	adrp	x8, 764 ; 0x9d6000
00000000006da5b4	add	x8, x8, #0x6d0
00000000006da5b8	add	x8, x8, #0x10
00000000006da5bc	str	x8, [x0]
00000000006da5c0	ldrsb	w8, [x0, #0x6f]
00000000006da5c4	tbz	w8, #0x1f, 0x6da5d0
00000000006da5c8	ldr	x0, [x19, #0x58]
00000000006da5cc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006da5d0	ldrsb	w8, [x19, #0x57]
00000000006da5d4	tbz	w8, #0x1f, 0x6da5e0
00000000006da5d8	ldr	x0, [x19, #0x40]
00000000006da5dc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006da5e0	adrp	x8, 740 ; 0x9be000
00000000006da5e4	add	x8, x8, #0x38
00000000006da5e8	add	x8, x8, #0x10
00000000006da5ec	str	x8, [x19]
00000000006da5f0	ldrsb	w8, [x19, #0x1f]
00000000006da5f4	tbz	w8, #0x1f, 0x6da600
00000000006da5f8	ldr	x0, [x19, #0x8]
00000000006da5fc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006da600	mov	x0, x19
00000000006da604	ldp	x29, x30, [sp, #0x10]
00000000006da608	ldp	x20, x19, [sp], #0x20
00000000006da60c	ret
```

### `cceBondConnection::~cceBondConnection()`

- **符号原名**：`__ZN17cceBondConnectionD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000006da574	stp	x29, x30, [sp, #-0x10]!
00000000006da578	mov	x29, sp
00000000006da57c	bl	__ZN17cceBondConnectionD2Ev
00000000006da580	ldp	x29, x30, [sp], #0x10
00000000006da584	b	0x889280 ; symbol stub for: __ZdlPv
```


# 类反汇编规范：`SNFunctionalGroupMatch`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNFunctionalGroupMatch::~SNFunctionalGroupMatch()` | 13 | Medium |
| `SNFunctionalGroupMatch::~SNFunctionalGroupMatch()` | 13 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNFunctionalGroupMatch::~SNFunctionalGroupMatch()`

- **符号原名**：`__ZN22SNFunctionalGroupMatchD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
00000000001d15e8	stp	x20, x19, [sp, #-0x20]!
00000000001d15ec	stp	x29, x30, [sp, #0x10]
00000000001d15f0	add	x29, sp, #0x10
00000000001d15f4	mov	x19, x0
00000000001d15f8	adrp	x8, 2033 ; 0x9c2000
00000000001d15fc	add	x8, x8, #0x938
00000000001d1600	add	x8, x8, #0x10
00000000001d1604	str	x8, [x0], #0x10
00000000001d1608	bl	__ZN5ccSetD1Ev
00000000001d160c	mov	x0, x19
00000000001d1610	ldp	x29, x30, [sp, #0x10]
00000000001d1614	ldp	x20, x19, [sp], #0x20
00000000001d1618	ret
```

### `SNFunctionalGroupMatch::~SNFunctionalGroupMatch()`

- **符号原名**：`__ZN22SNFunctionalGroupMatchD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
00000000001d161c	stp	x20, x19, [sp, #-0x20]!
00000000001d1620	stp	x29, x30, [sp, #0x10]
00000000001d1624	add	x29, sp, #0x10
00000000001d1628	mov	x19, x0
00000000001d162c	adrp	x8, 2033 ; 0x9c2000
00000000001d1630	add	x8, x8, #0x938
00000000001d1634	add	x8, x8, #0x10
00000000001d1638	str	x8, [x0], #0x10
00000000001d163c	bl	__ZN5ccSetD1Ev
00000000001d1640	mov	x0, x19
00000000001d1644	ldp	x29, x30, [sp, #0x10]
00000000001d1648	ldp	x20, x19, [sp], #0x20
00000000001d164c	b	0x889280 ; symbol stub for: __ZdlPv
```


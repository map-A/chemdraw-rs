# 类反汇编规范：`EnableHandler`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `EnableHandler::EnableHandler(EnableStatus (*)(EnableVisitor*), SelectionResult (*)(EnableVisitor*, unsigned int, EnableStatus))` | 17 | Medium |
| `EnableHandler::EnableHandler(EnableStatus (*)(EnableVisitor*), SelectionResult (*)(EnableVisitor*, unsigned int, EnableStatus))` | 17 | Medium |
| `EnableHandler::~EnableHandler()` | 1 | Trivial/Inline |
| `EnableHandler::~EnableHandler()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `EnableHandler::EnableHandler(EnableStatus (*)(EnableVisitor*), SelectionResult (*)(EnableVisitor*, unsigned int, EnableStatus))`

- **符号原名**：`__ZN13EnableHandlerC2EPF12EnableStatusP13EnableVisitorEPF15SelectionResultS2_jS0_E`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000000e0dbc	stp	x20, x19, [sp, #-0x20]!
00000000000e0dc0	stp	x29, x30, [sp, #0x10]
00000000000e0dc4	add	x29, sp, #0x10
00000000000e0dc8	mov	x19, x1
00000000000e0dcc	mov	x20, x0
00000000000e0dd0	adrp	x8, 1442 ; 0x682000
00000000000e0dd4	add	x8, x8, #0x4f8
00000000000e0dd8	add	x8, x8, #0x10
00000000000e0ddc	stp	x8, x1, [x0]
00000000000e0de0	str	x2, [x0, #0x10]
00000000000e0de4	bl	__ZN12CommandStash8InstanceEv
00000000000e0de8	mov	x1, x19
00000000000e0dec	bl	__ZN12CommandStash3AddEPF12EnableStatusP13EnableVisitorE
00000000000e0df0	mov	x0, x20
00000000000e0df4	ldp	x29, x30, [sp, #0x10]
00000000000e0df8	ldp	x20, x19, [sp], #0x20
00000000000e0dfc	ret
```

### `EnableHandler::EnableHandler(EnableStatus (*)(EnableVisitor*), SelectionResult (*)(EnableVisitor*, unsigned int, EnableStatus))`

- **符号原名**：`__ZN13EnableHandlerC1EPF12EnableStatusP13EnableVisitorEPF15SelectionResultS2_jS0_E`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000000e0e00	stp	x20, x19, [sp, #-0x20]!
00000000000e0e04	stp	x29, x30, [sp, #0x10]
00000000000e0e08	add	x29, sp, #0x10
00000000000e0e0c	mov	x19, x1
00000000000e0e10	mov	x20, x0
00000000000e0e14	adrp	x8, 1442 ; 0x682000
00000000000e0e18	add	x8, x8, #0x4f8
00000000000e0e1c	add	x8, x8, #0x10
00000000000e0e20	stp	x8, x1, [x0]
00000000000e0e24	str	x2, [x0, #0x10]
00000000000e0e28	bl	__ZN12CommandStash8InstanceEv
00000000000e0e2c	mov	x1, x19
00000000000e0e30	bl	__ZN12CommandStash3AddEPF12EnableStatusP13EnableVisitorE
00000000000e0e34	mov	x0, x20
00000000000e0e38	ldp	x29, x30, [sp, #0x10]
00000000000e0e3c	ldp	x20, x19, [sp], #0x20
00000000000e0e40	ret
```


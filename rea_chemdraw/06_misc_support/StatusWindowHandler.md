# 类反汇编规范：`StatusWindowHandler`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `StatusWindowHandler::~StatusWindowHandler()` | 1 | Trivial/Inline |
| `StatusWindowHandler::~StatusWindowHandler()` | 5 | Medium |
| `StatusWindowHandler::~StatusWindowHandler()` | 17 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `StatusWindowHandler::~StatusWindowHandler()`

- **符号原名**：`__ZN19StatusWindowHandlerD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
000000000005a2f8	stp	x20, x19, [sp, #-0x20]!
000000000005a2fc	stp	x29, x30, [sp, #0x10]
000000000005a300	add	x29, sp, #0x10
000000000005a304	mov	x19, x0
000000000005a308	adrp	x8, 1572 ; 0x67e000
000000000005a30c	add	x8, x8, #0x8b0
000000000005a310	add	x8, x8, #0x10
000000000005a314	str	x8, [x0]
000000000005a318	ldrb	w8, [x0, #0x8]
000000000005a31c	cbz	w8, 0x5a328
000000000005a320	ldrsh	w0, [x19, #0xa]
000000000005a324	bl	__Z14CloseStatusBars
000000000005a328	mov	x0, x19
000000000005a32c	ldp	x29, x30, [sp, #0x10]
000000000005a330	ldp	x20, x19, [sp], #0x20
000000000005a334	ret
000000000005a338	bl	___clang_call_terminate
```

### `StatusWindowHandler::~StatusWindowHandler()`

- **符号原名**：`__ZN19StatusWindowHandlerD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000005a2e4	stp	x29, x30, [sp, #-0x10]!
000000000005a2e8	mov	x29, sp
000000000005a2ec	bl	__ZN19StatusWindowHandlerD2Ev
000000000005a2f0	ldp	x29, x30, [sp], #0x10
000000000005a2f4	b	0x5759a4 ; symbol stub for: __ZdlPv
```


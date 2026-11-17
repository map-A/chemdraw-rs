# 类反汇编规范：`UndoSelectTitle`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoSelectTitle::Perform()` | 6 | Medium |
| `UndoSelectTitle::~UndoSelectTitle()` | 1 | Trivial/Inline |
| `UndoSelectTitle::~UndoSelectTitle()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoSelectTitle::Perform()`

- **符号原名**：`__ZN15UndoSelectTitle7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
00000000000b94b0	ldr	x8, [x0, #0x18]
00000000000b94b4	cbz	x8, 0xb94c4
00000000000b94b8	ldr	x0, [x8, #0x70]
00000000000b94bc	mov	w1, #0x0
00000000000b94c0	b	__ZN4Page10EndEditingEb
00000000000b94c4	ret
```

### `UndoSelectTitle::~UndoSelectTitle()`

- **符号原名**：`__ZN15UndoSelectTitleD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000000bb4d8	stp	x29, x30, [sp, #-0x10]!
00000000000bb4dc	mov	x29, sp
00000000000bb4e0	bl	__ZN11UndoCommandD2Ev
00000000000bb4e4	ldp	x29, x30, [sp], #0x10
00000000000bb4e8	b	0x5759a4 ; symbol stub for: __ZdlPv
```


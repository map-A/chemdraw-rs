# 类反汇编规范：`UndoSetHighlighted`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoSetHighlighted::~UndoSetHighlighted()` | 1 | Trivial/Inline |
| `UndoSetHighlighted::~UndoSetHighlighted()` | 5 | Medium |
| `UndoSetHighlighted::Perform()` | 4 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoSetHighlighted::~UndoSetHighlighted()`

- **符号原名**：`__ZN18UndoSetHighlightedD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000002057d4	stp	x29, x30, [sp, #-0x10]!
00000000002057d8	mov	x29, sp
00000000002057dc	bl	__ZN11UndoCommandD2Ev
00000000002057e0	ldp	x29, x30, [sp], #0x10
00000000002057e4	b	0x5759a4 ; symbol stub for: __ZdlPv
```


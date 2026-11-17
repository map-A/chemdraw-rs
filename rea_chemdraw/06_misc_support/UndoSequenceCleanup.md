# 类反汇编规范：`UndoSequenceCleanup`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoSequenceCleanup::~UndoSequenceCleanup()` | 1 | Trivial/Inline |
| `UndoSequenceCleanup::~UndoSequenceCleanup()` | 5 | Medium |
| `UndoSequenceCleanup::Perform()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoSequenceCleanup::~UndoSequenceCleanup()`

- **符号原名**：`__ZN19UndoSequenceCleanupD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004986cc	stp	x29, x30, [sp, #-0x10]!
00000000004986d0	mov	x29, sp
00000000004986d4	bl	__ZN11UndoCommandD2Ev
00000000004986d8	ldp	x29, x30, [sp], #0x10
00000000004986dc	b	0x5759a4 ; symbol stub for: __ZdlPv
```


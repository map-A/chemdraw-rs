# 类反汇编规范：`UndoRemoveOneAttachment`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoRemoveOneAttachment::~UndoRemoveOneAttachment()` | 1 | Trivial/Inline |
| `UndoRemoveOneAttachment::~UndoRemoveOneAttachment()` | 5 | Medium |
| `UndoRemoveOneAttachment::Perform()` | 3 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoRemoveOneAttachment::~UndoRemoveOneAttachment()`

- **符号原名**：`__ZN23UndoRemoveOneAttachmentD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000448a2c	stp	x29, x30, [sp, #-0x10]!
0000000000448a30	mov	x29, sp
0000000000448a34	bl	__ZN11UndoCommandD2Ev
0000000000448a38	ldp	x29, x30, [sp], #0x10
0000000000448a3c	b	0x5759a4 ; symbol stub for: __ZdlPv
```


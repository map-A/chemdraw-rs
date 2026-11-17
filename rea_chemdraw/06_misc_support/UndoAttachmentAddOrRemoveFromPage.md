# 类反汇编规范：`UndoAttachmentAddOrRemoveFromPage`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoAttachmentAddOrRemoveFromPage::~UndoAttachmentAddOrRemoveFromPage()` | 1 | Trivial/Inline |
| `UndoAttachmentAddOrRemoveFromPage::~UndoAttachmentAddOrRemoveFromPage()` | 5 | Medium |
| `UndoAttachmentAddOrRemoveFromPage::Perform()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoAttachmentAddOrRemoveFromPage::~UndoAttachmentAddOrRemoveFromPage()`

- **符号原名**：`__ZN33UndoAttachmentAddOrRemoveFromPageD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000448a00	stp	x29, x30, [sp, #-0x10]!
0000000000448a04	mov	x29, sp
0000000000448a08	bl	__ZN11UndoCommandD2Ev
0000000000448a0c	ldp	x29, x30, [sp], #0x10
0000000000448a10	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `UndoAttachmentAddOrRemoveFromPage::Perform()`

- **符号原名**：`__ZN33UndoAttachmentAddOrRemoveFromPage7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000448a14	ldrb	w8, [x0, #0x20]
0000000000448a18	ldr	x0, [x0, #0x18]
0000000000448a1c	cbz	w8, 0x448a24
0000000000448a20	b	__ZN16CMultiCenterNode14RemoveFromPageEv
0000000000448a24	b	__ZN16CMultiCenterNode9AddToPageEv
```


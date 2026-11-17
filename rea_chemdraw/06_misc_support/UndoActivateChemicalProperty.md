# 类反汇编规范：`UndoActivateChemicalProperty`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoActivateChemicalProperty::~UndoActivateChemicalProperty()` | 1 | Trivial/Inline |
| `UndoActivateChemicalProperty::~UndoActivateChemicalProperty()` | 5 | Medium |
| `UndoActivateChemicalProperty::Perform()` | 6 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoActivateChemicalProperty::Perform()`

- **符号原名**：`__ZN28UndoActivateChemicalProperty7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
00000000001ea740	ldr	x0, [x0, #0x18]
00000000001ea744	cbz	x0, 0x1ea750
00000000001ea748	ldrb	w8, [x0, #0xa1]
00000000001ea74c	cbz	w8, 0x1ea754
00000000001ea750	ret
00000000001ea754	b	__ZN18CDChemicalProperty10DeactivateEv
```

### `UndoActivateChemicalProperty::~UndoActivateChemicalProperty()`

- **符号原名**：`__ZN28UndoActivateChemicalPropertyD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000001ea72c	stp	x29, x30, [sp, #-0x10]!
00000000001ea730	mov	x29, sp
00000000001ea734	bl	__ZN11UndoCommandD2Ev
00000000001ea738	ldp	x29, x30, [sp], #0x10
00000000001ea73c	b	0x5759a4 ; symbol stub for: __ZdlPv
```


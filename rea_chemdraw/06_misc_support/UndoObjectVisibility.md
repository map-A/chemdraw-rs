# 类反汇编规范：`UndoObjectVisibility`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoObjectVisibility::Perform()` | 6 | Medium |
| `UndoObjectVisibility::~UndoObjectVisibility()` | 1 | Trivial/Inline |
| `UndoObjectVisibility::~UndoObjectVisibility()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoObjectVisibility::Perform()`

- **符号原名**：`__ZN20UndoObjectVisibility7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
000000000020064c	ldr	x8, [x0, #0x18]
0000000000200650	ldrb	w1, [x0, #0x20]
0000000000200654	ldr	x9, [x8]
0000000000200658	ldr	x2, [x9, #0x28]
000000000020065c	mov	x0, x8
0000000000200660	br	x2
```

### `UndoObjectVisibility::~UndoObjectVisibility()`

- **符号原名**：`__ZN20UndoObjectVisibilityD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000205620	stp	x29, x30, [sp, #-0x10]!
0000000000205624	mov	x29, sp
0000000000205628	bl	__ZN11UndoCommandD2Ev
000000000020562c	ldp	x29, x30, [sp], #0x10
0000000000205630	b	0x5759a4 ; symbol stub for: __ZdlPv
```


# 类反汇编规范：`UndoGroupObject`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoGroupObject::Perform()` | 5 | Medium |
| `UndoGroupObject::~UndoGroupObject()` | 1 | Trivial/Inline |
| `UndoGroupObject::~UndoGroupObject()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoGroupObject::Perform()`

- **符号原名**：`__ZN15UndoGroupObject7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000200120	ldp	x8, x1, [x0, #0x18]
0000000000200124	ldr	x9, [x8]
0000000000200128	ldr	x2, [x9, #0x48]
000000000020012c	mov	x0, x8
0000000000200130	br	x2
```

### `UndoGroupObject::~UndoGroupObject()`

- **符号原名**：`__ZN15UndoGroupObjectD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000205608	stp	x29, x30, [sp, #-0x10]!
000000000020560c	mov	x29, sp
0000000000205610	bl	__ZN11UndoCommandD2Ev
0000000000205614	ldp	x29, x30, [sp], #0x10
0000000000205618	b	0x5759a4 ; symbol stub for: __ZdlPv
```


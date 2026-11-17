# 类反汇编规范：`UndoMagnify`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoMagnify::Perform()` | 8 | Medium |
| `UndoMagnify::~UndoMagnify()` | 1 | Trivial/Inline |
| `UndoMagnify::~UndoMagnify()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoMagnify::Perform()`

- **符号原名**：`__ZN11UndoMagnify7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
00000000004bbc10	ldr	x8, [x0, #0x18]
00000000004bbc14	add	x1, x0, #0x28
00000000004bbc18	ldr	d0, [x0, #0x20]
00000000004bbc1c	ldr	x9, [x8]
00000000004bbc20	ldr	x3, [x9, #0x1c0]
00000000004bbc24	mov	x0, x8
00000000004bbc28	mov	w2, #0x1
00000000004bbc2c	br	x3
```

### `UndoMagnify::~UndoMagnify()`

- **符号原名**：`__ZN11UndoMagnifyD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004bbc34	stp	x29, x30, [sp, #-0x10]!
00000000004bbc38	mov	x29, sp
00000000004bbc3c	bl	__ZN11UndoCommandD2Ev
00000000004bbc40	ldp	x29, x30, [sp], #0x10
00000000004bbc44	b	0x5759a4 ; symbol stub for: __ZdlPv
```


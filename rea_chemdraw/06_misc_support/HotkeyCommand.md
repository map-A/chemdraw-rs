# 类反汇编规范：`HotkeyCommand`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `HotkeyCommand::Clone() const` | 21 | Medium |
| `HotkeyCommand::XMLObjectName() const` | 4 | Trivial/Inline |
| `HotkeyCommand::~HotkeyCommand()` | 1 | Trivial/Inline |
| `HotkeyCommand::~HotkeyCommand()` | 5 | Medium |
| `HotkeyCommand::GetTag() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `HotkeyCommand::Clone() const`

- **符号原名**：`__ZNK13HotkeyCommand5CloneEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
000000000037f2b4	stp	x20, x19, [sp, #-0x20]!
000000000037f2b8	stp	x29, x30, [sp, #0x10]
000000000037f2bc	add	x29, sp, #0x10
000000000037f2c0	mov	x20, x0
000000000037f2c4	mov	w0, #0x30
000000000037f2c8	bl	0x5759bc ; symbol stub for: __Znwm
000000000037f2cc	mov	x19, x0
000000000037f2d0	mov	x1, x20
000000000037f2d4	bl	0x5748f4 ; symbol stub for: __ZN9CDXObjectC2ERKS_
000000000037f2d8	adrp	x8, 801 ; 0x6a0000
000000000037f2dc	add	x8, x8, #0x5f0
000000000037f2e0	str	x8, [x19]
000000000037f2e4	mov	x0, x19
000000000037f2e8	ldp	x29, x30, [sp, #0x10]
000000000037f2ec	ldp	x20, x19, [sp], #0x20
000000000037f2f0	ret
000000000037f2f4	mov	x20, x0
000000000037f2f8	mov	x0, x19
000000000037f2fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037f300	mov	x0, x20
000000000037f304	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HotkeyCommand::~HotkeyCommand()`

- **符号原名**：`__ZN13HotkeyCommandD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000038b0cc	stp	x29, x30, [sp, #-0x10]!
000000000038b0d0	mov	x29, sp
000000000038b0d4	bl	0x57490c ; symbol stub for: __ZN9CDXObjectD2Ev
000000000038b0d8	ldp	x29, x30, [sp], #0x10
000000000038b0dc	b	0x5759a4 ; symbol stub for: __ZdlPv
```


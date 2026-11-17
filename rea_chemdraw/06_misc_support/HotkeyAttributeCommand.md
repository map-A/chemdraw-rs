# 类反汇编规范：`HotkeyAttributeCommand`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `HotkeyAttributeCommand::Clone() const` | 21 | Medium |
| `HotkeyAttributeCommand::XMLObjectName() const` | 4 | Trivial/Inline |
| `HotkeyAttributeCommand::~HotkeyAttributeCommand()` | 1 | Trivial/Inline |
| `HotkeyAttributeCommand::~HotkeyAttributeCommand()` | 5 | Medium |
| `HotkeyAttributeCommand::GetTag() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `HotkeyAttributeCommand::Clone() const`

- **符号原名**：`__ZNK22HotkeyAttributeCommand5CloneEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
000000000037f4ac	stp	x20, x19, [sp, #-0x20]!
000000000037f4b0	stp	x29, x30, [sp, #0x10]
000000000037f4b4	add	x29, sp, #0x10
000000000037f4b8	mov	x20, x0
000000000037f4bc	mov	w0, #0x30
000000000037f4c0	bl	0x5759bc ; symbol stub for: __Znwm
000000000037f4c4	mov	x19, x0
000000000037f4c8	mov	x1, x20
000000000037f4cc	bl	0x5748f4 ; symbol stub for: __ZN9CDXObjectC2ERKS_
000000000037f4d0	adrp	x8, 801 ; 0x6a0000
000000000037f4d4	add	x8, x8, #0xa70
000000000037f4d8	str	x8, [x19]
000000000037f4dc	mov	x0, x19
000000000037f4e0	ldp	x29, x30, [sp, #0x10]
000000000037f4e4	ldp	x20, x19, [sp], #0x20
000000000037f4e8	ret
000000000037f4ec	mov	x20, x0
000000000037f4f0	mov	x0, x19
000000000037f4f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037f4f8	mov	x0, x20
000000000037f4fc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HotkeyAttributeCommand::~HotkeyAttributeCommand()`

- **符号原名**：`__ZN22HotkeyAttributeCommandD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000038b1ec	stp	x29, x30, [sp, #-0x10]!
000000000038b1f0	mov	x29, sp
000000000038b1f4	bl	0x57490c ; symbol stub for: __ZN9CDXObjectD2Ev
000000000038b1f8	ldp	x29, x30, [sp], #0x10
000000000038b1fc	b	0x5759a4 ; symbol stub for: __ZdlPv
```


# 类反汇编规范：`HotkeyCommands`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `HotkeyCommands::Clone() const` | 21 | Medium |
| `HotkeyCommands::XMLObjectName() const` | 4 | Trivial/Inline |
| `HotkeyCommands::~HotkeyCommands()` | 1 | Trivial/Inline |
| `HotkeyCommands::~HotkeyCommands()` | 5 | Medium |
| `HotkeyCommands::GetTag() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `HotkeyCommands::Clone() const`

- **符号原名**：`__ZNK14HotkeyCommands5CloneEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
000000000037f260	stp	x20, x19, [sp, #-0x20]!
000000000037f264	stp	x29, x30, [sp, #0x10]
000000000037f268	add	x29, sp, #0x10
000000000037f26c	mov	x20, x0
000000000037f270	mov	w0, #0x30
000000000037f274	bl	0x5759bc ; symbol stub for: __Znwm
000000000037f278	mov	x19, x0
000000000037f27c	mov	x1, x20
000000000037f280	bl	0x5748f4 ; symbol stub for: __ZN9CDXObjectC2ERKS_
000000000037f284	adrp	x8, 801 ; 0x6a0000
000000000037f288	add	x8, x8, #0x530
000000000037f28c	str	x8, [x19]
000000000037f290	mov	x0, x19
000000000037f294	ldp	x29, x30, [sp, #0x10]
000000000037f298	ldp	x20, x19, [sp], #0x20
000000000037f29c	ret
000000000037f2a0	mov	x20, x0
000000000037f2a4	mov	x0, x19
000000000037f2a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037f2ac	mov	x0, x20
000000000037f2b0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HotkeyCommands::~HotkeyCommands()`

- **符号原名**：`__ZN14HotkeyCommandsD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000038b09c	stp	x29, x30, [sp, #-0x10]!
000000000038b0a0	mov	x29, sp
000000000038b0a4	bl	0x57490c ; symbol stub for: __ZN9CDXObjectD2Ev
000000000038b0a8	ldp	x29, x30, [sp], #0x10
000000000038b0ac	b	0x5759a4 ; symbol stub for: __ZdlPv
```


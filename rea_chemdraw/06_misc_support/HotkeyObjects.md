# 类反汇编规范：`HotkeyObjects`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `HotkeyObjects::Clone() const` | 21 | Medium |
| `HotkeyObjects::XMLObjectName() const` | 4 | Trivial/Inline |
| `HotkeyObjects::~HotkeyObjects()` | 1 | Trivial/Inline |
| `HotkeyObjects::~HotkeyObjects()` | 5 | Medium |
| `HotkeyObjects::GetTag() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `HotkeyObjects::Clone() const`

- **符号原名**：`__ZNK13HotkeyObjects5CloneEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
000000000037f1b8	stp	x20, x19, [sp, #-0x20]!
000000000037f1bc	stp	x29, x30, [sp, #0x10]
000000000037f1c0	add	x29, sp, #0x10
000000000037f1c4	mov	x20, x0
000000000037f1c8	mov	w0, #0x30
000000000037f1cc	bl	0x5759bc ; symbol stub for: __Znwm
000000000037f1d0	mov	x19, x0
000000000037f1d4	mov	x1, x20
000000000037f1d8	bl	0x5748f4 ; symbol stub for: __ZN9CDXObjectC2ERKS_
000000000037f1dc	adrp	x8, 801 ; 0x6a0000
000000000037f1e0	add	x8, x8, #0x3b0
000000000037f1e4	str	x8, [x19]
000000000037f1e8	mov	x0, x19
000000000037f1ec	ldp	x29, x30, [sp, #0x10]
000000000037f1f0	ldp	x20, x19, [sp], #0x20
000000000037f1f4	ret
000000000037f1f8	mov	x20, x0
000000000037f1fc	mov	x0, x19
000000000037f200	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037f204	mov	x0, x20
000000000037f208	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HotkeyObjects::~HotkeyObjects()`

- **符号原名**：`__ZN13HotkeyObjectsD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000038b03c	stp	x29, x30, [sp, #-0x10]!
000000000038b040	mov	x29, sp
000000000038b044	bl	0x57490c ; symbol stub for: __ZN9CDXObjectD2Ev
000000000038b048	ldp	x29, x30, [sp], #0x10
000000000038b04c	b	0x5759a4 ; symbol stub for: __ZdlPv
```


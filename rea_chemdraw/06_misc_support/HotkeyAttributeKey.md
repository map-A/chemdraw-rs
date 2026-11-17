# 类反汇编规范：`HotkeyAttributeKey`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `HotkeyAttributeKey::Clone() const` | 21 | Medium |
| `HotkeyAttributeKey::XMLObjectName() const` | 4 | Trivial/Inline |
| `HotkeyAttributeKey::~HotkeyAttributeKey()` | 1 | Trivial/Inline |
| `HotkeyAttributeKey::~HotkeyAttributeKey()` | 5 | Medium |
| `HotkeyAttributeKey::GetTag() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `HotkeyAttributeKey::Clone() const`

- **符号原名**：`__ZNK18HotkeyAttributeKey5CloneEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
000000000037f458	stp	x20, x19, [sp, #-0x20]!
000000000037f45c	stp	x29, x30, [sp, #0x10]
000000000037f460	add	x29, sp, #0x10
000000000037f464	mov	x20, x0
000000000037f468	mov	w0, #0x30
000000000037f46c	bl	0x5759bc ; symbol stub for: __Znwm
000000000037f470	mov	x19, x0
000000000037f474	mov	x1, x20
000000000037f478	bl	0x5748f4 ; symbol stub for: __ZN9CDXObjectC2ERKS_
000000000037f47c	adrp	x8, 801 ; 0x6a0000
000000000037f480	add	x8, x8, #0x9b0
000000000037f484	str	x8, [x19]
000000000037f488	mov	x0, x19
000000000037f48c	ldp	x29, x30, [sp, #0x10]
000000000037f490	ldp	x20, x19, [sp], #0x20
000000000037f494	ret
000000000037f498	mov	x20, x0
000000000037f49c	mov	x0, x19
000000000037f4a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037f4a4	mov	x0, x20
000000000037f4a8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HotkeyAttributeKey::~HotkeyAttributeKey()`

- **符号原名**：`__ZN18HotkeyAttributeKeyD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000038b1bc	stp	x29, x30, [sp, #-0x10]!
000000000038b1c0	mov	x29, sp
000000000038b1c4	bl	0x57490c ; symbol stub for: __ZN9CDXObjectD2Ev
000000000038b1c8	ldp	x29, x30, [sp], #0x10
000000000038b1cc	b	0x5759a4 ; symbol stub for: __ZdlPv
```


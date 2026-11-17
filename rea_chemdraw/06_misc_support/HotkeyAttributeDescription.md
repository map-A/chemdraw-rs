# 类反汇编规范：`HotkeyAttributeDescription`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `HotkeyAttributeDescription::Clone() const` | 21 | Medium |
| `HotkeyAttributeDescription::XMLObjectName() const` | 4 | Trivial/Inline |
| `HotkeyAttributeDescription::~HotkeyAttributeDescription()` | 1 | Trivial/Inline |
| `HotkeyAttributeDescription::~HotkeyAttributeDescription()` | 5 | Medium |
| `HotkeyAttributeDescription::GetTag() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `HotkeyAttributeDescription::Clone() const`

- **符号原名**：`__ZNK26HotkeyAttributeDescription5CloneEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
000000000037f554	stp	x20, x19, [sp, #-0x20]!
000000000037f558	stp	x29, x30, [sp, #0x10]
000000000037f55c	add	x29, sp, #0x10
000000000037f560	mov	x20, x0
000000000037f564	mov	w0, #0x30
000000000037f568	bl	0x5759bc ; symbol stub for: __Znwm
000000000037f56c	mov	x19, x0
000000000037f570	mov	x1, x20
000000000037f574	bl	0x5748f4 ; symbol stub for: __ZN9CDXObjectC2ERKS_
000000000037f578	adrp	x8, 801 ; 0x6a0000
000000000037f57c	add	x8, x8, #0xbf0
000000000037f580	str	x8, [x19]
000000000037f584	mov	x0, x19
000000000037f588	ldp	x29, x30, [sp, #0x10]
000000000037f58c	ldp	x20, x19, [sp], #0x20
000000000037f590	ret
000000000037f594	mov	x20, x0
000000000037f598	mov	x0, x19
000000000037f59c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037f5a0	mov	x0, x20
000000000037f5a4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HotkeyAttributeDescription::~HotkeyAttributeDescription()`

- **符号原名**：`__ZN26HotkeyAttributeDescriptionD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000038b24c	stp	x29, x30, [sp, #-0x10]!
000000000038b250	mov	x29, sp
000000000038b254	bl	0x57490c ; symbol stub for: __ZN9CDXObjectD2Ev
000000000038b258	ldp	x29, x30, [sp], #0x10
000000000038b25c	b	0x5759a4 ; symbol stub for: __ZdlPv
```


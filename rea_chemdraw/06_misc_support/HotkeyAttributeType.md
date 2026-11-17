# 类反汇编规范：`HotkeyAttributeType`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `HotkeyAttributeType::Clone() const` | 21 | Medium |
| `HotkeyAttributeType::XMLObjectName() const` | 4 | Trivial/Inline |
| `HotkeyAttributeType::~HotkeyAttributeType()` | 1 | Trivial/Inline |
| `HotkeyAttributeType::~HotkeyAttributeType()` | 5 | Medium |
| `HotkeyAttributeType::GetTag() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `HotkeyAttributeType::Clone() const`

- **符号原名**：`__ZNK19HotkeyAttributeType5CloneEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
000000000037f404	stp	x20, x19, [sp, #-0x20]!
000000000037f408	stp	x29, x30, [sp, #0x10]
000000000037f40c	add	x29, sp, #0x10
000000000037f410	mov	x20, x0
000000000037f414	mov	w0, #0x30
000000000037f418	bl	0x5759bc ; symbol stub for: __Znwm
000000000037f41c	mov	x19, x0
000000000037f420	mov	x1, x20
000000000037f424	bl	0x5748f4 ; symbol stub for: __ZN9CDXObjectC2ERKS_
000000000037f428	adrp	x8, 801 ; 0x6a0000
000000000037f42c	add	x8, x8, #0x8f0
000000000037f430	str	x8, [x19]
000000000037f434	mov	x0, x19
000000000037f438	ldp	x29, x30, [sp, #0x10]
000000000037f43c	ldp	x20, x19, [sp], #0x20
000000000037f440	ret
000000000037f444	mov	x20, x0
000000000037f448	mov	x0, x19
000000000037f44c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037f450	mov	x0, x20
000000000037f454	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HotkeyAttributeType::~HotkeyAttributeType()`

- **符号原名**：`__ZN19HotkeyAttributeTypeD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000038b18c	stp	x29, x30, [sp, #-0x10]!
000000000038b190	mov	x29, sp
000000000038b194	bl	0x57490c ; symbol stub for: __ZN9CDXObjectD2Ev
000000000038b198	ldp	x29, x30, [sp], #0x10
000000000038b19c	b	0x5759a4 ; symbol stub for: __ZdlPv
```


# 类反汇编规范：`HotkeyAttributeId`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `HotkeyAttributeId::Clone() const` | 21 | Medium |
| `HotkeyAttributeId::XMLObjectName() const` | 4 | Trivial/Inline |
| `HotkeyAttributeId::~HotkeyAttributeId()` | 1 | Trivial/Inline |
| `HotkeyAttributeId::~HotkeyAttributeId()` | 5 | Medium |
| `HotkeyAttributeId::GetTag() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `HotkeyAttributeId::Clone() const`

- **符号原名**：`__ZNK17HotkeyAttributeId5CloneEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
000000000037f3b0	stp	x20, x19, [sp, #-0x20]!
000000000037f3b4	stp	x29, x30, [sp, #0x10]
000000000037f3b8	add	x29, sp, #0x10
000000000037f3bc	mov	x20, x0
000000000037f3c0	mov	w0, #0x30
000000000037f3c4	bl	0x5759bc ; symbol stub for: __Znwm
000000000037f3c8	mov	x19, x0
000000000037f3cc	mov	x1, x20
000000000037f3d0	bl	0x5748f4 ; symbol stub for: __ZN9CDXObjectC2ERKS_
000000000037f3d4	adrp	x8, 801 ; 0x6a0000
000000000037f3d8	add	x8, x8, #0x830
000000000037f3dc	str	x8, [x19]
000000000037f3e0	mov	x0, x19
000000000037f3e4	ldp	x29, x30, [sp, #0x10]
000000000037f3e8	ldp	x20, x19, [sp], #0x20
000000000037f3ec	ret
000000000037f3f0	mov	x20, x0
000000000037f3f4	mov	x0, x19
000000000037f3f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037f3fc	mov	x0, x20
000000000037f400	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HotkeyAttributeId::~HotkeyAttributeId()`

- **符号原名**：`__ZN17HotkeyAttributeIdD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000038b15c	stp	x29, x30, [sp, #-0x10]!
000000000038b160	mov	x29, sp
000000000038b164	bl	0x57490c ; symbol stub for: __ZN9CDXObjectD2Ev
000000000038b168	ldp	x29, x30, [sp], #0x10
000000000038b16c	b	0x5759a4 ; symbol stub for: __ZdlPv
```


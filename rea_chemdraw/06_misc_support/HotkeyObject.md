# 类反汇编规范：`HotkeyObject`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `HotkeyObject::Clone() const` | 21 | Medium |
| `HotkeyObject::XMLObjectName() const` | 4 | Trivial/Inline |
| `HotkeyObject::~HotkeyObject()` | 1 | Trivial/Inline |
| `HotkeyObject::~HotkeyObject()` | 5 | Medium |
| `HotkeyObject::GetTag() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `HotkeyObject::Clone() const`

- **符号原名**：`__ZNK12HotkeyObject5CloneEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
000000000037f20c	stp	x20, x19, [sp, #-0x20]!
000000000037f210	stp	x29, x30, [sp, #0x10]
000000000037f214	add	x29, sp, #0x10
000000000037f218	mov	x20, x0
000000000037f21c	mov	w0, #0x30
000000000037f220	bl	0x5759bc ; symbol stub for: __Znwm
000000000037f224	mov	x19, x0
000000000037f228	mov	x1, x20
000000000037f22c	bl	0x5748f4 ; symbol stub for: __ZN9CDXObjectC2ERKS_
000000000037f230	adrp	x8, 801 ; 0x6a0000
000000000037f234	add	x8, x8, #0x470
000000000037f238	str	x8, [x19]
000000000037f23c	mov	x0, x19
000000000037f240	ldp	x29, x30, [sp, #0x10]
000000000037f244	ldp	x20, x19, [sp], #0x20
000000000037f248	ret
000000000037f24c	mov	x20, x0
000000000037f250	mov	x0, x19
000000000037f254	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037f258	mov	x0, x20
000000000037f25c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HotkeyObject::~HotkeyObject()`

- **符号原名**：`__ZN12HotkeyObjectD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000038b06c	stp	x29, x30, [sp, #-0x10]!
000000000038b070	mov	x29, sp
000000000038b074	bl	0x57490c ; symbol stub for: __ZN9CDXObjectD2Ev
000000000038b078	ldp	x29, x30, [sp], #0x10
000000000038b07c	b	0x5759a4 ; symbol stub for: __ZdlPv
```


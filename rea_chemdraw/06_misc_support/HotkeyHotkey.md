# 类反汇编规范：`HotkeyHotkey`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `HotkeyHotkey::Clone() const` | 21 | Medium |
| `HotkeyHotkey::XMLObjectName() const` | 4 | Trivial/Inline |
| `HotkeyHotkey::~HotkeyHotkey()` | 1 | Trivial/Inline |
| `HotkeyHotkey::~HotkeyHotkey()` | 5 | Medium |
| `HotkeyHotkey::GetTag() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `HotkeyHotkey::Clone() const`

- **符号原名**：`__ZNK12HotkeyHotkey5CloneEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
000000000037f35c	stp	x20, x19, [sp, #-0x20]!
000000000037f360	stp	x29, x30, [sp, #0x10]
000000000037f364	add	x29, sp, #0x10
000000000037f368	mov	x20, x0
000000000037f36c	mov	w0, #0x30
000000000037f370	bl	0x5759bc ; symbol stub for: __Znwm
000000000037f374	mov	x19, x0
000000000037f378	mov	x1, x20
000000000037f37c	bl	0x5748f4 ; symbol stub for: __ZN9CDXObjectC2ERKS_
000000000037f380	adrp	x8, 801 ; 0x6a0000
000000000037f384	add	x8, x8, #0x770
000000000037f388	str	x8, [x19]
000000000037f38c	mov	x0, x19
000000000037f390	ldp	x29, x30, [sp, #0x10]
000000000037f394	ldp	x20, x19, [sp], #0x20
000000000037f398	ret
000000000037f39c	mov	x20, x0
000000000037f3a0	mov	x0, x19
000000000037f3a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037f3a8	mov	x0, x20
000000000037f3ac	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HotkeyHotkey::~HotkeyHotkey()`

- **符号原名**：`__ZN12HotkeyHotkeyD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000038b12c	stp	x29, x30, [sp, #-0x10]!
000000000038b130	mov	x29, sp
000000000038b134	bl	0x57490c ; symbol stub for: __ZN9CDXObjectD2Ev
000000000038b138	ldp	x29, x30, [sp], #0x10
000000000038b13c	b	0x5759a4 ; symbol stub for: __ZdlPv
```


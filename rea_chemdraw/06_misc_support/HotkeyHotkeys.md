# 类反汇编规范：`HotkeyHotkeys`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `HotkeyHotkeys::Clone() const` | 21 | Medium |
| `HotkeyHotkeys::XMLObjectName() const` | 4 | Trivial/Inline |
| `HotkeyHotkeys::~HotkeyHotkeys()` | 1 | Trivial/Inline |
| `HotkeyHotkeys::~HotkeyHotkeys()` | 5 | Medium |
| `HotkeyHotkeys::GetTag() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `HotkeyHotkeys::Clone() const`

- **符号原名**：`__ZNK13HotkeyHotkeys5CloneEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
000000000037f308	stp	x20, x19, [sp, #-0x20]!
000000000037f30c	stp	x29, x30, [sp, #0x10]
000000000037f310	add	x29, sp, #0x10
000000000037f314	mov	x20, x0
000000000037f318	mov	w0, #0x30
000000000037f31c	bl	0x5759bc ; symbol stub for: __Znwm
000000000037f320	mov	x19, x0
000000000037f324	mov	x1, x20
000000000037f328	bl	0x5748f4 ; symbol stub for: __ZN9CDXObjectC2ERKS_
000000000037f32c	adrp	x8, 801 ; 0x6a0000
000000000037f330	add	x8, x8, #0x6b0
000000000037f334	str	x8, [x19]
000000000037f338	mov	x0, x19
000000000037f33c	ldp	x29, x30, [sp, #0x10]
000000000037f340	ldp	x20, x19, [sp], #0x20
000000000037f344	ret
000000000037f348	mov	x20, x0
000000000037f34c	mov	x0, x19
000000000037f350	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037f354	mov	x0, x20
000000000037f358	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HotkeyHotkeys::~HotkeyHotkeys()`

- **符号原名**：`__ZN13HotkeyHotkeysD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000038b0fc	stp	x29, x30, [sp, #-0x10]!
000000000038b100	mov	x29, sp
000000000038b104	bl	0x57490c ; symbol stub for: __ZN9CDXObjectD2Ev
000000000038b108	ldp	x29, x30, [sp], #0x10
000000000038b10c	b	0x5759a4 ; symbol stub for: __ZdlPv
```


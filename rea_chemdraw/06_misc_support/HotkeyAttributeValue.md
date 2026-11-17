# 类反汇编规范：`HotkeyAttributeValue`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `HotkeyAttributeValue::Clone() const` | 21 | Medium |
| `HotkeyAttributeValue::XMLObjectName() const` | 4 | Trivial/Inline |
| `HotkeyAttributeValue::~HotkeyAttributeValue()` | 1 | Trivial/Inline |
| `HotkeyAttributeValue::~HotkeyAttributeValue()` | 5 | Medium |
| `HotkeyAttributeValue::GetTag() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `HotkeyAttributeValue::Clone() const`

- **符号原名**：`__ZNK20HotkeyAttributeValue5CloneEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
000000000037f500	stp	x20, x19, [sp, #-0x20]!
000000000037f504	stp	x29, x30, [sp, #0x10]
000000000037f508	add	x29, sp, #0x10
000000000037f50c	mov	x20, x0
000000000037f510	mov	w0, #0x30
000000000037f514	bl	0x5759bc ; symbol stub for: __Znwm
000000000037f518	mov	x19, x0
000000000037f51c	mov	x1, x20
000000000037f520	bl	0x5748f4 ; symbol stub for: __ZN9CDXObjectC2ERKS_
000000000037f524	adrp	x8, 801 ; 0x6a0000
000000000037f528	add	x8, x8, #0xb30
000000000037f52c	str	x8, [x19]
000000000037f530	mov	x0, x19
000000000037f534	ldp	x29, x30, [sp, #0x10]
000000000037f538	ldp	x20, x19, [sp], #0x20
000000000037f53c	ret
000000000037f540	mov	x20, x0
000000000037f544	mov	x0, x19
000000000037f548	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037f54c	mov	x0, x20
000000000037f550	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HotkeyAttributeValue::~HotkeyAttributeValue()`

- **符号原名**：`__ZN20HotkeyAttributeValueD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000038b21c	stp	x29, x30, [sp, #-0x10]!
000000000038b220	mov	x29, sp
000000000038b224	bl	0x57490c ; symbol stub for: __ZN9CDXObjectD2Ev
000000000038b228	ldp	x29, x30, [sp], #0x10
000000000038b22c	b	0x5759a4 ; symbol stub for: __ZdlPv
```


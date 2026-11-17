# 类反汇编规范：`Keyfile_normal`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `Keyfile_normal::Keyfile_normal()` | 19 | Medium |
| `Keyfile_normal::~Keyfile_normal()` | 1 | Trivial/Inline |
| `Keyfile_normal::~Keyfile_normal()` | 5 | Medium |
| `Keyfile_normal::GetFileType_mdbf() const` | 2 | Trivial/Inline |
| `Keyfile_normal::GetExt_mdbf() const` | 3 | Trivial/Inline |
| `Keyfile_normal::GetExt_mdbf_old() const` | 3 | Trivial/Inline |
| `Keyfile_normal::IsDirectAccessFile() const` | 2 | Trivial/Inline |
| `Keyfile_normal::ABC()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `Keyfile_normal::Keyfile_normal()`

- **符号原名**：`__ZN14Keyfile_normalC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
000000000002cee0	stp	x20, x19, [sp, #-0x20]!
000000000002cee4	stp	x29, x30, [sp, #0x10]
000000000002cee8	add	x29, sp, #0x10
000000000002ceec	mov	x19, x0
000000000002cef0	bl	__ZN7KeyfileC2Ev
000000000002cef4	adrp	x8, 2425 ; 0x9a5000
000000000002cef8	add	x8, x8, #0xa90
000000000002cefc	add	x8, x8, #0x10
000000000002cf00	str	x8, [x0]
000000000002cf04	bl	__ZN7Keyfile8InitTypeEv
000000000002cf08	mov	x0, x19
000000000002cf0c	ldp	x29, x30, [sp, #0x10]
000000000002cf10	ldp	x20, x19, [sp], #0x20
000000000002cf14	ret
000000000002cf18	mov	x20, x0
000000000002cf1c	mov	x0, x19
000000000002cf20	bl	__ZN7KeyfileD2Ev
000000000002cf24	mov	x0, x20
000000000002cf28	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Keyfile_normal::~Keyfile_normal()`

- **符号原名**：`__ZN14Keyfile_normalD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000002cf30	stp	x29, x30, [sp, #-0x10]!
000000000002cf34	mov	x29, sp
000000000002cf38	bl	__ZN7KeyfileD2Ev
000000000002cf3c	ldp	x29, x30, [sp], #0x10
000000000002cf40	b	0x889280 ; symbol stub for: __ZdlPv
```


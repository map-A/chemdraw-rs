# 类反汇编规范：`Keyfile_fullExact`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `Keyfile_fullExact::Keyfile_fullExact()` | 19 | Medium |
| `Keyfile_fullExact::Keyfile_fullExact()` | 1 | Trivial/Inline |
| `Keyfile_fullExact::~Keyfile_fullExact()` | 1 | Trivial/Inline |
| `Keyfile_fullExact::~Keyfile_fullExact()` | 5 | Medium |
| `Keyfile_fullExact::GetFileType_mdbf() const` | 2 | Trivial/Inline |
| `Keyfile_fullExact::GetExt_mdbf() const` | 3 | Trivial/Inline |
| `Keyfile_fullExact::IsDirectAccessFile() const` | 2 | Trivial/Inline |
| `Keyfile_fullExact::ABC()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `Keyfile_fullExact::Keyfile_fullExact()`

- **符号原名**：`__ZN17Keyfile_fullExactC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
00000000005ee950	stp	x20, x19, [sp, #-0x20]!
00000000005ee954	stp	x29, x30, [sp, #0x10]
00000000005ee958	add	x29, sp, #0x10
00000000005ee95c	mov	x19, x0
00000000005ee960	bl	__ZN7KeyfileC2Ev
00000000005ee964	adrp	x8, 991 ; 0x9cd000
00000000005ee968	add	x8, x8, #0x3b0
00000000005ee96c	add	x8, x8, #0x10
00000000005ee970	str	x8, [x0]
00000000005ee974	bl	__ZN7Keyfile8InitTypeEv
00000000005ee978	mov	x0, x19
00000000005ee97c	ldp	x29, x30, [sp, #0x10]
00000000005ee980	ldp	x20, x19, [sp], #0x20
00000000005ee984	ret
00000000005ee988	mov	x20, x0
00000000005ee98c	mov	x0, x19
00000000005ee990	bl	__ZN7KeyfileD2Ev
00000000005ee994	mov	x0, x20
00000000005ee998	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Keyfile_fullExact::~Keyfile_fullExact()`

- **符号原名**：`__ZN17Keyfile_fullExactD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000005eeca8	stp	x29, x30, [sp, #-0x10]!
00000000005eecac	mov	x29, sp
00000000005eecb0	bl	__ZN7KeyfileD2Ev
00000000005eecb4	ldp	x29, x30, [sp], #0x10
00000000005eecb8	b	0x889280 ; symbol stub for: __ZdlPv
```


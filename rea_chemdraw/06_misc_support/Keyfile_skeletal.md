# 类反汇编规范：`Keyfile_skeletal`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `Keyfile_skeletal::Keyfile_skeletal()` | 19 | Medium |
| `Keyfile_skeletal::Keyfile_skeletal()` | 1 | Trivial/Inline |
| `Keyfile_skeletal::~Keyfile_skeletal()` | 1 | Trivial/Inline |
| `Keyfile_skeletal::~Keyfile_skeletal()` | 5 | Medium |
| `Keyfile_skeletal::GetFileType_mdbf() const` | 2 | Trivial/Inline |
| `Keyfile_skeletal::GetExt_mdbf() const` | 3 | Trivial/Inline |
| `Keyfile_skeletal::IsDirectAccessFile() const` | 2 | Trivial/Inline |
| `Keyfile_skeletal::ABC()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `Keyfile_skeletal::Keyfile_skeletal()`

- **符号原名**：`__ZN16Keyfile_skeletalC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
00000000005ee9a0	stp	x20, x19, [sp, #-0x20]!
00000000005ee9a4	stp	x29, x30, [sp, #0x10]
00000000005ee9a8	add	x29, sp, #0x10
00000000005ee9ac	mov	x19, x0
00000000005ee9b0	bl	__ZN7KeyfileC2Ev
00000000005ee9b4	adrp	x8, 991 ; 0x9cd000
00000000005ee9b8	add	x8, x8, #0x428
00000000005ee9bc	add	x8, x8, #0x10
00000000005ee9c0	str	x8, [x0]
00000000005ee9c4	bl	__ZN7Keyfile8InitTypeEv
00000000005ee9c8	mov	x0, x19
00000000005ee9cc	ldp	x29, x30, [sp, #0x10]
00000000005ee9d0	ldp	x20, x19, [sp], #0x20
00000000005ee9d4	ret
00000000005ee9d8	mov	x20, x0
00000000005ee9dc	mov	x0, x19
00000000005ee9e0	bl	__ZN7KeyfileD2Ev
00000000005ee9e4	mov	x0, x20
00000000005ee9e8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Keyfile_skeletal::~Keyfile_skeletal()`

- **符号原名**：`__ZN16Keyfile_skeletalD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000005eece0	stp	x29, x30, [sp, #-0x10]!
00000000005eece4	mov	x29, sp
00000000005eece8	bl	__ZN7KeyfileD2Ev
00000000005eecec	ldp	x29, x30, [sp], #0x10
00000000005eecf0	b	0x889280 ; symbol stub for: __ZdlPv
```


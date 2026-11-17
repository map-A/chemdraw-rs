# 类反汇编规范：`Keyfile_3d`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `Keyfile_3d::Keyfile_3d()` | 19 | Medium |
| `Keyfile_3d::Keyfile_3d()` | 1 | Trivial/Inline |
| `Keyfile_3d::~Keyfile_3d()` | 1 | Trivial/Inline |
| `Keyfile_3d::~Keyfile_3d()` | 5 | Medium |
| `Keyfile_3d::GetFileType_mdbf() const` | 2 | Trivial/Inline |
| `Keyfile_3d::GetExt_mdbf() const` | 3 | Trivial/Inline |
| `Keyfile_3d::IsDirectAccessFile() const` | 2 | Trivial/Inline |
| `Keyfile_3d::ABC()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `Keyfile_3d::Keyfile_3d()`

- **符号原名**：`__ZN10Keyfile_3dC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
00000000005ee8b0	stp	x20, x19, [sp, #-0x20]!
00000000005ee8b4	stp	x29, x30, [sp, #0x10]
00000000005ee8b8	add	x29, sp, #0x10
00000000005ee8bc	mov	x19, x0
00000000005ee8c0	bl	__ZN7KeyfileC2Ev
00000000005ee8c4	adrp	x8, 991 ; 0x9cd000
00000000005ee8c8	add	x8, x8, #0x2c0
00000000005ee8cc	add	x8, x8, #0x10
00000000005ee8d0	str	x8, [x0]
00000000005ee8d4	bl	__ZN7Keyfile8InitTypeEv
00000000005ee8d8	mov	x0, x19
00000000005ee8dc	ldp	x29, x30, [sp, #0x10]
00000000005ee8e0	ldp	x20, x19, [sp], #0x20
00000000005ee8e4	ret
00000000005ee8e8	mov	x20, x0
00000000005ee8ec	mov	x0, x19
00000000005ee8f0	bl	__ZN7KeyfileD2Ev
00000000005ee8f4	mov	x0, x20
00000000005ee8f8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Keyfile_3d::~Keyfile_3d()`

- **符号原名**：`__ZN10Keyfile_3dD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000005eec38	stp	x29, x30, [sp, #-0x10]!
00000000005eec3c	mov	x29, sp
00000000005eec40	bl	__ZN7KeyfileD2Ev
00000000005eec44	ldp	x29, x30, [sp], #0x10
00000000005eec48	b	0x889280 ; symbol stub for: __ZdlPv
```


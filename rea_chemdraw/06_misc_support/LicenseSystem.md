# 类反汇编规范：`LicenseSystem`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `LicenseSystem::CheckLicenseAsync()` | 21 | Medium |
| `LicenseSystem::IsTrial() const` | 2 | Trivial/Inline |
| `LicenseSystem::IsAvailable() const` | 2 | Trivial/Inline |
| `LicenseSystem::GetTrialStateDescription() const` | 3 | Trivial/Inline |
| `LicenseSystem::~LicenseSystem()` | 1 | Trivial/Inline |
| `LicenseSystem::~LicenseSystem()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `LicenseSystem::CheckLicenseAsync()`

- **符号原名**：`__ZN13LicenseSystem17CheckLicenseAsyncEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
0000000000459c6c	sub	sp, sp, #0x30
0000000000459c70	stp	x20, x19, [sp, #0x10]
0000000000459c74	stp	x29, x30, [sp, #0x20]
0000000000459c78	add	x29, sp, #0x20
0000000000459c7c	mov	x19, x8
0000000000459c80	add	x0, sp, #0x8
0000000000459c84	bl	0x88916c ; symbol stub for: __ZNSt3__17promiseIvEC1Ev
0000000000459c88	add	x0, sp, #0x8
0000000000459c8c	mov	x8, x19
0000000000459c90	bl	0x889160 ; symbol stub for: __ZNSt3__17promiseIvE10get_futureEv
0000000000459c94	add	x0, sp, #0x8
0000000000459c98	bl	0x889178 ; symbol stub for: __ZNSt3__17promiseIvED1Ev
0000000000459c9c	ldp	x29, x30, [sp, #0x20]
0000000000459ca0	ldp	x20, x19, [sp, #0x10]
0000000000459ca4	add	sp, sp, #0x30
0000000000459ca8	ret
0000000000459cac	mov	x19, x0
0000000000459cb0	add	x0, sp, #0x8
0000000000459cb4	bl	0x889178 ; symbol stub for: __ZNSt3__17promiseIvED1Ev
0000000000459cb8	mov	x0, x19
0000000000459cbc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```


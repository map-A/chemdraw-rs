# 类反汇编规范：`MstSecurity_MasterKey`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MstSecurity_MasterKey::~MstSecurity_MasterKey()` | 1 | Trivial/Inline |
| `MstSecurity_MasterKey::~MstSecurity_MasterKey()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MstSecurity_MasterKey::~MstSecurity_MasterKey()`

- **符号原名**：`__ZN21MstSecurity_MasterKeyD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000002d2d8	stp	x29, x30, [sp, #-0x10]!
000000000002d2dc	mov	x29, sp
000000000002d2e0	bl	__ZN11MstSecurityD2Ev
000000000002d2e4	ldp	x29, x30, [sp], #0x10
000000000002d2e8	b	0x889280 ; symbol stub for: __ZdlPv
```


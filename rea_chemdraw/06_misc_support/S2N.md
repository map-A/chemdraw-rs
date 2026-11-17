# 类反汇编规范：`S2N`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `S2N::CheckTimeout(csTimeout_Base const*)` | 14 | Medium |
| `S2N::CheckTimeout(ccMolecule const&)` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `S2N::CheckTimeout(csTimeout_Base const*)`

- **符号原名**：`__ZN3S2N12CheckTimeoutEPK14csTimeout_Base`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
000000000055be78	stp	x29, x30, [sp, #-0x10]!
000000000055be7c	mov	x29, sp
000000000055be80	cbz	x0, 0x55bea8
000000000055be84	ldr	w1, [x0, #0x10]
000000000055be88	cbz	w1, 0x55bea8
000000000055be8c	ldr	x8, [x0]
000000000055be90	ldr	x8, [x8, #0x20]
000000000055be94	blr	x8
000000000055be98	cbz	w0, 0x55bea8
000000000055be9c	mov	w0, #0x4d8
000000000055bea0	ldp	x29, x30, [sp], #0x10
000000000055bea4	b	__Z16ThrowSNExceptioni
000000000055bea8	ldp	x29, x30, [sp], #0x10
000000000055beac	ret
```


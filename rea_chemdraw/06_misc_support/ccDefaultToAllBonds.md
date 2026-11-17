# 类反汇编规范：`ccDefaultToAllBonds`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccDefaultToAllBonds::ccDefaultToAllBonds(ccMolecule const&, ccSet const*&)` | 29 | Medium |
| `ccDefaultToAllBonds::ccDefaultToAllBonds(ccMolecule const&, ccSet const*&)` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccDefaultToAllBonds::ccDefaultToAllBonds(ccMolecule const&, ccSet const*&)`

- **符号原名**：`__ZN19ccDefaultToAllBondsC2ERK10ccMoleculeRPK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：29 行

```asm
00000000006bc2b0	stp	x22, x21, [sp, #-0x30]!
00000000006bc2b4	stp	x20, x19, [sp, #0x10]
00000000006bc2b8	stp	x29, x30, [sp, #0x20]
00000000006bc2bc	add	x29, sp, #0x20
00000000006bc2c0	mov	x20, x2
00000000006bc2c4	mov	x21, x1
00000000006bc2c8	mov	x19, x0
00000000006bc2cc	mov	w1, #-0x1
00000000006bc2d0	bl	__ZN5ccSetC1Ei
00000000006bc2d4	ldr	x8, [x20]
00000000006bc2d8	cbnz	x8, 0x6bc2fc
00000000006bc2dc	ldr	x8, [x21]
00000000006bc2e0	ldr	x8, [x8, #0x138]
00000000006bc2e4	mov	x0, x21
00000000006bc2e8	blr	x8
00000000006bc2ec	mov	x1, x0
00000000006bc2f0	mov	x0, x19
00000000006bc2f4	bl	__ZN5ccSet4FillEi
00000000006bc2f8	str	x19, [x20]
00000000006bc2fc	mov	x0, x19
00000000006bc300	ldp	x29, x30, [sp, #0x20]
00000000006bc304	ldp	x20, x19, [sp, #0x10]
00000000006bc308	ldp	x22, x21, [sp], #0x30
00000000006bc30c	ret
00000000006bc310	mov	x20, x0
00000000006bc314	mov	x0, x19
00000000006bc318	bl	__ZN5ccSetD1Ev
00000000006bc31c	mov	x0, x20
00000000006bc320	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```


# 类反汇编规范：`ccDefaultToAllAtoms`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccDefaultToAllAtoms::ccDefaultToAllAtoms(ccMolecule const&, ccSet const*&)` | 1 | Trivial/Inline |
| `ccDefaultToAllAtoms::ccDefaultToAllAtoms(ccMolecule const&, ccSet const*&)` | 29 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccDefaultToAllAtoms::ccDefaultToAllAtoms(ccMolecule const&, ccSet const*&)`

- **符号原名**：`__ZN19ccDefaultToAllAtomsC2ERK10ccMoleculeRPK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：29 行

```asm
00000000006bc23c	stp	x22, x21, [sp, #-0x30]!
00000000006bc240	stp	x20, x19, [sp, #0x10]
00000000006bc244	stp	x29, x30, [sp, #0x20]
00000000006bc248	add	x29, sp, #0x20
00000000006bc24c	mov	x20, x2
00000000006bc250	mov	x21, x1
00000000006bc254	mov	x19, x0
00000000006bc258	mov	w1, #-0x1
00000000006bc25c	bl	__ZN5ccSetC1Ei
00000000006bc260	ldr	x8, [x20]
00000000006bc264	cbnz	x8, 0x6bc288
00000000006bc268	ldr	x8, [x21]
00000000006bc26c	ldr	x8, [x8, #0x130]
00000000006bc270	mov	x0, x21
00000000006bc274	blr	x8
00000000006bc278	mov	x1, x0
00000000006bc27c	mov	x0, x19
00000000006bc280	bl	__ZN5ccSet4FillEi
00000000006bc284	str	x19, [x20]
00000000006bc288	mov	x0, x19
00000000006bc28c	ldp	x29, x30, [sp, #0x20]
00000000006bc290	ldp	x20, x19, [sp, #0x10]
00000000006bc294	ldp	x22, x21, [sp], #0x30
00000000006bc298	ret
00000000006bc29c	mov	x20, x0
00000000006bc2a0	mov	x0, x19
00000000006bc2a4	bl	__ZN5ccSetD1Ev
00000000006bc2a8	mov	x0, x20
00000000006bc2ac	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```


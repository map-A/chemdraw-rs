# 类反汇编规范：`ccDefaultAtomsAndBonds`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccDefaultAtomsAndBonds::ccDefaultAtomsAndBonds(ccMolecule const&, ccSet const*&, ccSet const*&)` | 74 | Complex |
| `ccDefaultAtomsAndBonds::ccDefaultAtomsAndBonds(ccMolecule const&, ccSet const*&, ccSet const*&)` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccDefaultAtomsAndBonds::ccDefaultAtomsAndBonds(ccMolecule const&, ccSet const*&, ccSet const*&)`

- **符号原名**：`__ZN22ccDefaultAtomsAndBondsC2ERK10ccMoleculeRPK5ccSetS6_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：74 行

```asm
00000000006bc328	sub	sp, sp, #0xa0
00000000006bc32c	stp	x24, x23, [sp, #0x60]
00000000006bc330	stp	x22, x21, [sp, #0x70]
00000000006bc334	stp	x20, x19, [sp, #0x80]
00000000006bc338	stp	x29, x30, [sp, #0x90]
00000000006bc33c	add	x29, sp, #0x90
00000000006bc340	mov	x21, x3
00000000006bc344	mov	x22, x2
00000000006bc348	mov	x23, x1
00000000006bc34c	mov	x19, x0
00000000006bc350	mov	w1, #-0x1
00000000006bc354	bl	__ZN5ccSetC1Ei
00000000006bc358	add	x20, x0, #0x58
00000000006bc35c	mov	x0, x20
00000000006bc360	mov	w1, #-0x1
00000000006bc364	bl	__ZN5ccSetC1Ei
00000000006bc368	ldr	x8, [x22]
00000000006bc36c	cbz	x8, 0x6bc3b4
00000000006bc370	ldr	x8, [x21]
00000000006bc374	cbnz	x8, 0x6bc3fc
00000000006bc378	mov	x0, x23
00000000006bc37c	mov	w1, #0x20
00000000006bc380	mov	w2, #0x10
00000000006bc384	mov	w3, #0x0
00000000006bc388	mov	x4, #0x0
00000000006bc38c	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000006bc390	ldr	x1, [x22]
00000000006bc394	add	x8, sp, #0x8
00000000006bc398	bl	__ZNK5ccAdj12JoiningBondsERK5ccSet
00000000006bc39c	add	x1, sp, #0x8
00000000006bc3a0	mov	x0, x20
00000000006bc3a4	bl	__ZN5ccSetaSERKS_
00000000006bc3a8	add	x0, sp, #0x8
00000000006bc3ac	bl	__ZN5ccSetD1Ev
00000000006bc3b0	b	0x6bc3f8
00000000006bc3b4	ldr	x8, [x23]
00000000006bc3b8	ldr	x8, [x8, #0x130]
00000000006bc3bc	mov	x0, x23
00000000006bc3c0	blr	x8
00000000006bc3c4	mov	x1, x0
00000000006bc3c8	mov	x0, x19
00000000006bc3cc	bl	__ZN5ccSet4FillEi
00000000006bc3d0	str	x19, [x22]
00000000006bc3d4	ldr	x8, [x21]
00000000006bc3d8	cbnz	x8, 0x6bc3fc
00000000006bc3dc	ldr	x8, [x23]
00000000006bc3e0	ldr	x8, [x8, #0x138]
00000000006bc3e4	mov	x0, x23
00000000006bc3e8	blr	x8
00000000006bc3ec	mov	x1, x0
00000000006bc3f0	mov	x0, x20
00000000006bc3f4	bl	__ZN5ccSet4FillEi
00000000006bc3f8	str	x20, [x21]
00000000006bc3fc	mov	x0, x19
00000000006bc400	ldp	x29, x30, [sp, #0x90]
00000000006bc404	ldp	x20, x19, [sp, #0x80]
00000000006bc408	ldp	x22, x21, [sp, #0x70]
00000000006bc40c	ldp	x24, x23, [sp, #0x60]
00000000006bc410	add	sp, sp, #0xa0
00000000006bc414	ret
00000000006bc418	mov	x21, x0
00000000006bc41c	add	x0, sp, #0x8
00000000006bc420	bl	__ZN5ccSetD1Ev
00000000006bc424	b	0x6bc438
00000000006bc428	b	0x6bc434
00000000006bc42c	mov	x21, x0
00000000006bc430	b	0x6bc440
00000000006bc434	mov	x21, x0
00000000006bc438	mov	x0, x20
00000000006bc43c	bl	__ZN5ccSetD1Ev
00000000006bc440	mov	x0, x19
00000000006bc444	bl	__ZN5ccSetD1Ev
00000000006bc448	mov	x0, x21
00000000006bc44c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```


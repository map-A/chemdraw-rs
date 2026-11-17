# 类反汇编规范：`PE_Diazo`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `PE_Diazo::PE_Diazo(char const*)` | 108 | Complex |
| `PE_Diazo::PE_Diazo(char const*)` | 1 | Trivial/Inline |
| `PE_Diazo::~PE_Diazo()` | 1 | Trivial/Inline |
| `PE_Diazo::~PE_Diazo()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `PE_Diazo::PE_Diazo(char const*)`

- **符号原名**：`__ZN8PE_DiazoC2EPKc`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：108 行

```asm
00000000004a4424	stp	x20, x19, [sp, #-0x20]!
00000000004a4428	stp	x29, x30, [sp, #0x10]
00000000004a442c	add	x29, sp, #0x10
00000000004a4430	mov	x19, x0
00000000004a4434	mov	w2, #0x1
00000000004a4438	bl	__ZN14ParseExceptionC2EPKcb
00000000004a443c	adrp	x8, 519 ; 0x6ab000
00000000004a4440	add	x8, x8, #0xec0
00000000004a4444	add	x8, x8, #0x10
00000000004a4448	str	x8, [x0], #0x28
00000000004a444c	mov	w1, #0x2
00000000004a4450	bl	__ZNSt3__16vectorI10OneValenceNS_9allocatorIS1_EEE7reserveEm
00000000004a4454	mov	x0, x19
00000000004a4458	mov	w1, #0x2
00000000004a445c	mov	w2, #0x1
00000000004a4460	mov	w3, #0x0
00000000004a4464	mov	w4, #0x0
00000000004a4468	bl	__ZN14ParseException10AddValenceEiiii
00000000004a446c	mov	x20, x0
00000000004a4470	mov	w1, #0x7
00000000004a4474	mov	w2, #0x0
00000000004a4478	mov	w3, #0x0
00000000004a447c	mov	w4, #0x0
00000000004a4480	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a4484	mov	x0, x20
00000000004a4488	mov	w1, #0x7
00000000004a448c	mov	w2, #0x0
00000000004a4490	mov	w3, #0x0
00000000004a4494	mov	w4, #0x0
00000000004a4498	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a449c	mov	x0, x20
00000000004a44a0	mov	w1, #0x0
00000000004a44a4	mov	w2, #0x1
00000000004a44a8	mov	w3, #0x3
00000000004a44ac	mov	w4, #0x0
00000000004a44b0	bl	__ZN10OneValence7AddBondEiiia
00000000004a44b4	mov	x0, x19
00000000004a44b8	mov	w1, #0x2
00000000004a44bc	mov	w2, #0x2
00000000004a44c0	mov	w3, #0x0
00000000004a44c4	mov	w4, #0x0
00000000004a44c8	bl	__ZN14ParseException10AddValenceEiiii
00000000004a44cc	mov	x20, x0
00000000004a44d0	mov	w1, #0x7
00000000004a44d4	mov	w2, #0x0
00000000004a44d8	mov	w3, #0x0
00000000004a44dc	mov	w4, #0x1
00000000004a44e0	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a44e4	mov	x0, x20
00000000004a44e8	mov	w1, #0x7
00000000004a44ec	mov	w2, #0x0
00000000004a44f0	mov	w3, #0x0
00000000004a44f4	mov	w4, #-0x1
00000000004a44f8	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a44fc	mov	x0, x20
00000000004a4500	mov	w1, #0x0
00000000004a4504	mov	w2, #-0x1
00000000004a4508	mov	w3, #0x2
00000000004a450c	mov	w4, #0x0
00000000004a4510	bl	__ZN10OneValence7AddBondEiiia
00000000004a4514	mov	x0, x20
00000000004a4518	mov	w1, #0x0
00000000004a451c	mov	w2, #0x1
00000000004a4520	mov	w3, #0x2
00000000004a4524	mov	w4, #0x0
00000000004a4528	bl	__ZN10OneValence7AddBondEiiia
00000000004a452c	mov	x0, x19
00000000004a4530	mov	w1, #0x2
00000000004a4534	mov	w2, #0x2
00000000004a4538	mov	w3, #0x1
00000000004a453c	mov	w4, #0x0
00000000004a4540	bl	__ZN14ParseException10AddValenceEiiii
00000000004a4544	mov	x20, x0
00000000004a4548	mov	w1, #0x7
00000000004a454c	mov	w2, #0x0
00000000004a4550	mov	w3, #0x0
00000000004a4554	mov	w4, #0x1
00000000004a4558	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a455c	mov	x0, x20
00000000004a4560	mov	w1, #0x7
00000000004a4564	mov	w2, #0x0
00000000004a4568	mov	w3, #0x0
00000000004a456c	mov	w4, #0x0
00000000004a4570	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a4574	mov	x0, x20
00000000004a4578	mov	w1, #0x0
00000000004a457c	mov	w2, #-0x1
00000000004a4580	mov	w3, #0x1
00000000004a4584	mov	w4, #0x1
00000000004a4588	bl	__ZN10OneValence7AddBondEiiia
00000000004a458c	mov	x0, x20
00000000004a4590	mov	w1, #0x0
00000000004a4594	mov	w2, #0x1
00000000004a4598	mov	w3, #0x3
00000000004a459c	mov	w4, #0x0
00000000004a45a0	bl	__ZN10OneValence7AddBondEiiia
00000000004a45a4	mov	x0, x19
00000000004a45a8	ldp	x29, x30, [sp, #0x10]
00000000004a45ac	ldp	x20, x19, [sp], #0x20
00000000004a45b0	ret
00000000004a45b4	b	0x4a45c0
00000000004a45b8	b	0x4a45c0
00000000004a45bc	b	0x4a45c0
00000000004a45c0	mov	x20, x0
00000000004a45c4	mov	x0, x19
00000000004a45c8	bl	__ZN14ParseExceptionD2Ev
00000000004a45cc	mov	x0, x20
00000000004a45d0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PE_Diazo::~PE_Diazo()`

- **符号原名**：`__ZN8PE_DiazoD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004a6be4	stp	x29, x30, [sp, #-0x10]!
00000000004a6be8	mov	x29, sp
00000000004a6bec	bl	__ZN14ParseExceptionD2Ev
00000000004a6bf0	ldp	x29, x30, [sp], #0x10
00000000004a6bf4	b	0x5759a4 ; symbol stub for: __ZdlPv
```


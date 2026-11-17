# 类反汇编规范：`PE_Perfluoroethyl`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `PE_Perfluoroethyl::PE_Perfluoroethyl()` | 114 | Complex |
| `PE_Perfluoroethyl::PE_Perfluoroethyl()` | 1 | Trivial/Inline |
| `PE_Perfluoroethyl::~PE_Perfluoroethyl()` | 1 | Trivial/Inline |
| `PE_Perfluoroethyl::~PE_Perfluoroethyl()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `PE_Perfluoroethyl::PE_Perfluoroethyl()`

- **符号原名**：`__ZN17PE_PerfluoroethylC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：114 行

```asm
00000000004a48d4	stp	x20, x19, [sp, #-0x20]!
00000000004a48d8	stp	x29, x30, [sp, #0x10]
00000000004a48dc	add	x29, sp, #0x10
00000000004a48e0	mov	x19, x0
00000000004a48e4	adrp	x1, 401 ; 0x635000
00000000004a48e8	add	x1, x1, #0x67d ; literal pool for: "C2F5"
00000000004a48ec	mov	w2, #0x1
00000000004a48f0	bl	__ZN14ParseExceptionC2EPKcb
00000000004a48f4	adrp	x8, 520 ; 0x6ac000
00000000004a48f8	add	x8, x8, #0x120
00000000004a48fc	add	x8, x8, #0x10
00000000004a4900	str	x8, [x0], #0x28
00000000004a4904	mov	w1, #0x1
00000000004a4908	bl	__ZNSt3__16vectorI10OneValenceNS_9allocatorIS1_EEE7reserveEm
00000000004a490c	mov	x0, x19
00000000004a4910	mov	w1, #0x7
00000000004a4914	mov	w2, #0x7
00000000004a4918	mov	w3, #0x0
00000000004a491c	mov	w4, #0x0
00000000004a4920	bl	__ZN14ParseException10AddValenceEiiii
00000000004a4924	mov	x20, x0
00000000004a4928	mov	w1, #0x6
00000000004a492c	mov	w2, #0x0
00000000004a4930	mov	w3, #0x0
00000000004a4934	mov	w4, #0x0
00000000004a4938	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a493c	mov	x0, x20
00000000004a4940	mov	w1, #0x6
00000000004a4944	mov	w2, #0x0
00000000004a4948	mov	w3, #0x0
00000000004a494c	mov	w4, #0x0
00000000004a4950	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a4954	mov	x0, x20
00000000004a4958	mov	w1, #0x9
00000000004a495c	mov	w2, #0x0
00000000004a4960	mov	w3, #0x0
00000000004a4964	mov	w4, #0x0
00000000004a4968	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a496c	mov	x0, x20
00000000004a4970	mov	w1, #0x9
00000000004a4974	mov	w2, #0x0
00000000004a4978	mov	w3, #0x0
00000000004a497c	mov	w4, #0x0
00000000004a4980	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a4984	mov	x0, x20
00000000004a4988	mov	w1, #0x9
00000000004a498c	mov	w2, #0x0
00000000004a4990	mov	w3, #0x0
00000000004a4994	mov	w4, #0x0
00000000004a4998	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a499c	mov	x0, x20
00000000004a49a0	mov	w1, #0x9
00000000004a49a4	mov	w2, #0x0
00000000004a49a8	mov	w3, #0x0
00000000004a49ac	mov	w4, #0x0
00000000004a49b0	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a49b4	mov	x0, x20
00000000004a49b8	mov	w1, #0x9
00000000004a49bc	mov	w2, #0x0
00000000004a49c0	mov	w3, #0x0
00000000004a49c4	mov	w4, #0x0
00000000004a49c8	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a49cc	mov	x0, x20
00000000004a49d0	mov	w1, #0x0
00000000004a49d4	mov	w2, #-0x1
00000000004a49d8	mov	w3, #0x1
00000000004a49dc	mov	w4, #0x1
00000000004a49e0	bl	__ZN10OneValence7AddBondEiiia
00000000004a49e4	mov	x0, x20
00000000004a49e8	mov	w1, #0x0
00000000004a49ec	mov	w2, #0x1
00000000004a49f0	mov	w3, #0x1
00000000004a49f4	mov	w4, #0x1
00000000004a49f8	bl	__ZN10OneValence7AddBondEiiia
00000000004a49fc	mov	x0, x20
00000000004a4a00	mov	w1, #0x0
00000000004a4a04	mov	w2, #0x2
00000000004a4a08	mov	w3, #0x1
00000000004a4a0c	mov	w4, #0x1
00000000004a4a10	bl	__ZN10OneValence7AddBondEiiia
00000000004a4a14	mov	x0, x20
00000000004a4a18	mov	w1, #0x0
00000000004a4a1c	mov	w2, #0x3
00000000004a4a20	mov	w3, #0x1
00000000004a4a24	mov	w4, #0x1
00000000004a4a28	bl	__ZN10OneValence7AddBondEiiia
00000000004a4a2c	mov	x0, x20
00000000004a4a30	mov	w1, #0x1
00000000004a4a34	mov	w2, #0x4
00000000004a4a38	mov	w3, #0x1
00000000004a4a3c	mov	w4, #0x1
00000000004a4a40	bl	__ZN10OneValence7AddBondEiiia
00000000004a4a44	mov	x0, x20
00000000004a4a48	mov	w1, #0x1
00000000004a4a4c	mov	w2, #0x5
00000000004a4a50	mov	w3, #0x1
00000000004a4a54	mov	w4, #0x1
00000000004a4a58	bl	__ZN10OneValence7AddBondEiiia
00000000004a4a5c	mov	x0, x20
00000000004a4a60	mov	w1, #0x1
00000000004a4a64	mov	w2, #0x6
00000000004a4a68	mov	w3, #0x1
00000000004a4a6c	mov	w4, #0x1
00000000004a4a70	bl	__ZN10OneValence7AddBondEiiia
00000000004a4a74	mov	x0, x19
00000000004a4a78	ldp	x29, x30, [sp, #0x10]
00000000004a4a7c	ldp	x20, x19, [sp], #0x20
00000000004a4a80	ret
00000000004a4a84	b	0x4a4a88
00000000004a4a88	mov	x20, x0
00000000004a4a8c	mov	x0, x19
00000000004a4a90	bl	__ZN14ParseExceptionD2Ev
00000000004a4a94	mov	x0, x20
00000000004a4a98	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PE_Perfluoroethyl::~PE_Perfluoroethyl()`

- **符号原名**：`__ZN17PE_PerfluoroethylD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004a6c34	stp	x29, x30, [sp, #-0x10]!
00000000004a6c38	mov	x29, sp
00000000004a6c3c	bl	__ZN14ParseExceptionD2Ev
00000000004a6c40	ldp	x29, x30, [sp], #0x10
00000000004a6c44	b	0x5759a4 ; symbol stub for: __ZdlPv
```


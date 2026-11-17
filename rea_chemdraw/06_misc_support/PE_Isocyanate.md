# 类反汇编规范：`PE_Isocyanate`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `PE_Isocyanate::PE_Isocyanate()` | 66 | Complex |
| `PE_Isocyanate::PE_Isocyanate()` | 1 | Trivial/Inline |
| `PE_Isocyanate::~PE_Isocyanate()` | 1 | Trivial/Inline |
| `PE_Isocyanate::~PE_Isocyanate()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `PE_Isocyanate::PE_Isocyanate()`

- **符号原名**：`__ZN13PE_IsocyanateC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：66 行

```asm
00000000004a46e4	stp	x20, x19, [sp, #-0x20]!
00000000004a46e8	stp	x29, x30, [sp, #0x10]
00000000004a46ec	add	x29, sp, #0x10
00000000004a46f0	mov	x19, x0
00000000004a46f4	adrp	x1, 401 ; 0x635000
00000000004a46f8	add	x1, x1, #0x675 ; literal pool for: "NCO"
00000000004a46fc	mov	w2, #0x1
00000000004a4700	bl	__ZN14ParseExceptionC2EPKcb
00000000004a4704	adrp	x8, 519 ; 0x6ab000
00000000004a4708	add	x8, x8, #0xff0
00000000004a470c	add	x8, x8, #0x10
00000000004a4710	str	x8, [x0], #0x28
00000000004a4714	mov	w1, #0x1
00000000004a4718	bl	__ZNSt3__16vectorI10OneValenceNS_9allocatorIS1_EEE7reserveEm
00000000004a471c	mov	x0, x19
00000000004a4720	mov	w1, #0x3
00000000004a4724	mov	w2, #0x3
00000000004a4728	mov	w3, #0x0
00000000004a472c	mov	w4, #0x0
00000000004a4730	bl	__ZN14ParseException10AddValenceEiiii
00000000004a4734	mov	x20, x0
00000000004a4738	mov	w1, #0x7
00000000004a473c	mov	w2, #0x0
00000000004a4740	mov	w3, #0x0
00000000004a4744	mov	w4, #0x0
00000000004a4748	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a474c	mov	x0, x20
00000000004a4750	mov	w1, #0x6
00000000004a4754	mov	w2, #0x0
00000000004a4758	mov	w3, #0x0
00000000004a475c	mov	w4, #0x0
00000000004a4760	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a4764	mov	x0, x20
00000000004a4768	mov	w1, #0x8
00000000004a476c	mov	w2, #0x0
00000000004a4770	mov	w3, #0x0
00000000004a4774	mov	w4, #0x0
00000000004a4778	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a477c	mov	x0, x20
00000000004a4780	mov	w1, #0x0
00000000004a4784	mov	w2, #-0x1
00000000004a4788	mov	w3, #0x1
00000000004a478c	mov	w4, #0x1
00000000004a4790	bl	__ZN10OneValence7AddBondEiiia
00000000004a4794	mov	x0, x20
00000000004a4798	mov	w1, #0x0
00000000004a479c	mov	w2, #0x1
00000000004a47a0	mov	w3, #0x2
00000000004a47a4	mov	w4, #0x0
00000000004a47a8	bl	__ZN10OneValence7AddBondEiiia
00000000004a47ac	mov	x0, x20
00000000004a47b0	mov	w1, #0x1
00000000004a47b4	mov	w2, #0x2
00000000004a47b8	mov	w3, #0x2
00000000004a47bc	mov	w4, #0x0
00000000004a47c0	bl	__ZN10OneValence7AddBondEiiia
00000000004a47c4	mov	x0, x19
00000000004a47c8	ldp	x29, x30, [sp, #0x10]
00000000004a47cc	ldp	x20, x19, [sp], #0x20
00000000004a47d0	ret
00000000004a47d4	b	0x4a47d8
00000000004a47d8	mov	x20, x0
00000000004a47dc	mov	x0, x19
00000000004a47e0	bl	__ZN14ParseExceptionD2Ev
00000000004a47e4	mov	x0, x20
00000000004a47e8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PE_Isocyanate::~PE_Isocyanate()`

- **符号原名**：`__ZN13PE_IsocyanateD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004a6c0c	stp	x29, x30, [sp, #-0x10]!
00000000004a6c10	mov	x29, sp
00000000004a6c14	bl	__ZN14ParseExceptionD2Ev
00000000004a6c18	ldp	x29, x30, [sp], #0x10
00000000004a6c1c	b	0x5759a4 ; symbol stub for: __ZdlPv
```


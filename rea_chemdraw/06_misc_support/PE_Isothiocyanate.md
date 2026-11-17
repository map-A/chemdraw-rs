# 类反汇编规范：`PE_Isothiocyanate`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `PE_Isothiocyanate::PE_Isothiocyanate()` | 66 | Complex |
| `PE_Isothiocyanate::PE_Isothiocyanate()` | 1 | Trivial/Inline |
| `PE_Isothiocyanate::~PE_Isothiocyanate()` | 1 | Trivial/Inline |
| `PE_Isothiocyanate::~PE_Isothiocyanate()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `PE_Isothiocyanate::PE_Isothiocyanate()`

- **符号原名**：`__ZN17PE_IsothiocyanateC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：66 行

```asm
00000000004a388c	stp	x20, x19, [sp, #-0x20]!
00000000004a3890	stp	x29, x30, [sp, #0x10]
00000000004a3894	add	x29, sp, #0x10
00000000004a3898	mov	x19, x0
00000000004a389c	adrp	x1, 402 ; 0x635000
00000000004a38a0	add	x1, x1, #0x647 ; literal pool for: "NCS"
00000000004a38a4	mov	w2, #0x1
00000000004a38a8	bl	__ZN14ParseExceptionC2EPKcb
00000000004a38ac	adrp	x8, 520 ; 0x6ab000
00000000004a38b0	add	x8, x8, #0x8d0
00000000004a38b4	add	x8, x8, #0x10
00000000004a38b8	str	x8, [x0], #0x28
00000000004a38bc	mov	w1, #0x1
00000000004a38c0	bl	__ZNSt3__16vectorI10OneValenceNS_9allocatorIS1_EEE7reserveEm
00000000004a38c4	mov	x0, x19
00000000004a38c8	mov	w1, #0x3
00000000004a38cc	mov	w2, #0x3
00000000004a38d0	mov	w3, #0x0
00000000004a38d4	mov	w4, #0x0
00000000004a38d8	bl	__ZN14ParseException10AddValenceEiiii
00000000004a38dc	mov	x20, x0
00000000004a38e0	mov	w1, #0x7
00000000004a38e4	mov	w2, #0x0
00000000004a38e8	mov	w3, #0x0
00000000004a38ec	mov	w4, #0x0
00000000004a38f0	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a38f4	mov	x0, x20
00000000004a38f8	mov	w1, #0x6
00000000004a38fc	mov	w2, #0x0
00000000004a3900	mov	w3, #0x0
00000000004a3904	mov	w4, #0x0
00000000004a3908	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a390c	mov	x0, x20
00000000004a3910	mov	w1, #0x10
00000000004a3914	mov	w2, #0x0
00000000004a3918	mov	w3, #0x0
00000000004a391c	mov	w4, #0x0
00000000004a3920	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a3924	mov	x0, x20
00000000004a3928	mov	w1, #0x0
00000000004a392c	mov	w2, #-0x1
00000000004a3930	mov	w3, #0x1
00000000004a3934	mov	w4, #0x1
00000000004a3938	bl	__ZN10OneValence7AddBondEiiia
00000000004a393c	mov	x0, x20
00000000004a3940	mov	w1, #0x0
00000000004a3944	mov	w2, #0x1
00000000004a3948	mov	w3, #0x2
00000000004a394c	mov	w4, #0x0
00000000004a3950	bl	__ZN10OneValence7AddBondEiiia
00000000004a3954	mov	x0, x20
00000000004a3958	mov	w1, #0x1
00000000004a395c	mov	w2, #0x2
00000000004a3960	mov	w3, #0x2
00000000004a3964	mov	w4, #0x0
00000000004a3968	bl	__ZN10OneValence7AddBondEiiia
00000000004a396c	mov	x0, x19
00000000004a3970	ldp	x29, x30, [sp, #0x10]
00000000004a3974	ldp	x20, x19, [sp], #0x20
00000000004a3978	ret
00000000004a397c	b	0x4a3980
00000000004a3980	mov	x20, x0
00000000004a3984	mov	x0, x19
00000000004a3988	bl	__ZN14ParseExceptionD2Ev
00000000004a398c	mov	x0, x20
00000000004a3990	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PE_Isothiocyanate::~PE_Isothiocyanate()`

- **符号原名**：`__ZN17PE_IsothiocyanateD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004a6b1c	stp	x29, x30, [sp, #-0x10]!
00000000004a6b20	mov	x29, sp
00000000004a6b24	bl	__ZN14ParseExceptionD2Ev
00000000004a6b28	ldp	x29, x30, [sp], #0x10
00000000004a6b2c	b	0x5759a4 ; symbol stub for: __ZdlPv
```


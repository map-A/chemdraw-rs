# 类反汇编规范：`PE_Hexafluorophosphate`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `PE_Hexafluorophosphate::PE_Hexafluorophosphate()` | 108 | Complex |
| `PE_Hexafluorophosphate::PE_Hexafluorophosphate()` | 1 | Trivial/Inline |
| `PE_Hexafluorophosphate::~PE_Hexafluorophosphate()` | 1 | Trivial/Inline |
| `PE_Hexafluorophosphate::~PE_Hexafluorophosphate()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `PE_Hexafluorophosphate::PE_Hexafluorophosphate()`

- **符号原名**：`__ZN22PE_HexafluorophosphateC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：108 行

```asm
00000000004a399c	stp	x20, x19, [sp, #-0x20]!
00000000004a39a0	stp	x29, x30, [sp, #0x10]
00000000004a39a4	add	x29, sp, #0x10
00000000004a39a8	mov	x19, x0
00000000004a39ac	adrp	x1, 402 ; 0x635000
00000000004a39b0	add	x1, x1, #0x64b ; literal pool for: "PF6-"
00000000004a39b4	mov	w2, #0x1
00000000004a39b8	bl	__ZN14ParseExceptionC2EPKcb
00000000004a39bc	adrp	x8, 520 ; 0x6ab000
00000000004a39c0	add	x8, x8, #0x968
00000000004a39c4	add	x8, x8, #0x10
00000000004a39c8	str	x8, [x0], #0x28
00000000004a39cc	mov	w1, #0x1
00000000004a39d0	bl	__ZNSt3__16vectorI10OneValenceNS_9allocatorIS1_EEE7reserveEm
00000000004a39d4	mov	x0, x19
00000000004a39d8	mov	w1, #0x7
00000000004a39dc	mov	w2, #0x6
00000000004a39e0	mov	w3, #0x0
00000000004a39e4	mov	w4, #0x0
00000000004a39e8	bl	__ZN14ParseException10AddValenceEiiii
00000000004a39ec	mov	x20, x0
00000000004a39f0	mov	w1, #0xf
00000000004a39f4	mov	w2, #0x0
00000000004a39f8	mov	w3, #0x0
00000000004a39fc	mov	w4, #-0x1
00000000004a3a00	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a3a04	mov	x0, x20
00000000004a3a08	mov	w1, #0x9
00000000004a3a0c	mov	w2, #0x0
00000000004a3a10	mov	w3, #0x0
00000000004a3a14	mov	w4, #0x0
00000000004a3a18	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a3a1c	mov	x0, x20
00000000004a3a20	mov	w1, #0x9
00000000004a3a24	mov	w2, #0x0
00000000004a3a28	mov	w3, #0x0
00000000004a3a2c	mov	w4, #0x0
00000000004a3a30	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a3a34	mov	x0, x20
00000000004a3a38	mov	w1, #0x9
00000000004a3a3c	mov	w2, #0x0
00000000004a3a40	mov	w3, #0x0
00000000004a3a44	mov	w4, #0x0
00000000004a3a48	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a3a4c	mov	x0, x20
00000000004a3a50	mov	w1, #0x9
00000000004a3a54	mov	w2, #0x0
00000000004a3a58	mov	w3, #0x0
00000000004a3a5c	mov	w4, #0x0
00000000004a3a60	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a3a64	mov	x0, x20
00000000004a3a68	mov	w1, #0x9
00000000004a3a6c	mov	w2, #0x0
00000000004a3a70	mov	w3, #0x0
00000000004a3a74	mov	w4, #0x0
00000000004a3a78	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a3a7c	mov	x0, x20
00000000004a3a80	mov	w1, #0x9
00000000004a3a84	mov	w2, #0x0
00000000004a3a88	mov	w3, #0x0
00000000004a3a8c	mov	w4, #0x0
00000000004a3a90	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a3a94	mov	x0, x20
00000000004a3a98	mov	w1, #0x0
00000000004a3a9c	mov	w2, #0x1
00000000004a3aa0	mov	w3, #0x1
00000000004a3aa4	mov	w4, #0x1
00000000004a3aa8	bl	__ZN10OneValence7AddBondEiiia
00000000004a3aac	mov	x0, x20
00000000004a3ab0	mov	w1, #0x0
00000000004a3ab4	mov	w2, #0x2
00000000004a3ab8	mov	w3, #0x1
00000000004a3abc	mov	w4, #0x1
00000000004a3ac0	bl	__ZN10OneValence7AddBondEiiia
00000000004a3ac4	mov	x0, x20
00000000004a3ac8	mov	w1, #0x0
00000000004a3acc	mov	w2, #0x3
00000000004a3ad0	mov	w3, #0x1
00000000004a3ad4	mov	w4, #0x1
00000000004a3ad8	bl	__ZN10OneValence7AddBondEiiia
00000000004a3adc	mov	x0, x20
00000000004a3ae0	mov	w1, #0x0
00000000004a3ae4	mov	w2, #0x4
00000000004a3ae8	mov	w3, #0x1
00000000004a3aec	mov	w4, #0x1
00000000004a3af0	bl	__ZN10OneValence7AddBondEiiia
00000000004a3af4	mov	x0, x20
00000000004a3af8	mov	w1, #0x0
00000000004a3afc	mov	w2, #0x5
00000000004a3b00	mov	w3, #0x1
00000000004a3b04	mov	w4, #0x1
00000000004a3b08	bl	__ZN10OneValence7AddBondEiiia
00000000004a3b0c	mov	x0, x20
00000000004a3b10	mov	w1, #0x0
00000000004a3b14	mov	w2, #0x6
00000000004a3b18	mov	w3, #0x1
00000000004a3b1c	mov	w4, #0x1
00000000004a3b20	bl	__ZN10OneValence7AddBondEiiia
00000000004a3b24	mov	x0, x19
00000000004a3b28	ldp	x29, x30, [sp, #0x10]
00000000004a3b2c	ldp	x20, x19, [sp], #0x20
00000000004a3b30	ret
00000000004a3b34	b	0x4a3b38
00000000004a3b38	mov	x20, x0
00000000004a3b3c	mov	x0, x19
00000000004a3b40	bl	__ZN14ParseExceptionD2Ev
00000000004a3b44	mov	x0, x20
00000000004a3b48	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PE_Hexafluorophosphate::~PE_Hexafluorophosphate()`

- **符号原名**：`__ZN22PE_HexafluorophosphateD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004a6b30	stp	x29, x30, [sp, #-0x10]!
00000000004a6b34	mov	x29, sp
00000000004a6b38	bl	__ZN14ParseExceptionD2Ev
00000000004a6b3c	ldp	x29, x30, [sp], #0x10
00000000004a6b40	b	0x5759a4 ; symbol stub for: __ZdlPv
```


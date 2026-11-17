# 类反汇编规范：`PE_Selenocyanate`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `PE_Selenocyanate::PE_Selenocyanate()` | 66 | Complex |
| `PE_Selenocyanate::PE_Selenocyanate()` | 1 | Trivial/Inline |
| `PE_Selenocyanate::~PE_Selenocyanate()` | 1 | Trivial/Inline |
| `PE_Selenocyanate::~PE_Selenocyanate()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `PE_Selenocyanate::PE_Selenocyanate()`

- **符号原名**：`__ZN16PE_SelenocyanateC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：66 行

```asm
00000000004a413c	stp	x20, x19, [sp, #-0x20]!
00000000004a4140	stp	x29, x30, [sp, #0x10]
00000000004a4144	add	x29, sp, #0x10
00000000004a4148	mov	x19, x0
00000000004a414c	adrp	x1, 401 ; 0x635000
00000000004a4150	add	x1, x1, #0x66a ; literal pool for: "SeCN"
00000000004a4154	mov	w2, #0x1
00000000004a4158	bl	__ZN14ParseExceptionC2EPKcb
00000000004a415c	adrp	x8, 519 ; 0x6ab000
00000000004a4160	add	x8, x8, #0xd90
00000000004a4164	add	x8, x8, #0x10
00000000004a4168	str	x8, [x0], #0x28
00000000004a416c	mov	w1, #0x1
00000000004a4170	bl	__ZNSt3__16vectorI10OneValenceNS_9allocatorIS1_EEE7reserveEm
00000000004a4174	mov	x0, x19
00000000004a4178	mov	w1, #0x3
00000000004a417c	mov	w2, #0x3
00000000004a4180	mov	w3, #0x0
00000000004a4184	mov	w4, #0x0
00000000004a4188	bl	__ZN14ParseException10AddValenceEiiii
00000000004a418c	mov	x20, x0
00000000004a4190	mov	w1, #0x22
00000000004a4194	mov	w2, #0x0
00000000004a4198	mov	w3, #0x0
00000000004a419c	mov	w4, #0x0
00000000004a41a0	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a41a4	mov	x0, x20
00000000004a41a8	mov	w1, #0x6
00000000004a41ac	mov	w2, #0x0
00000000004a41b0	mov	w3, #0x0
00000000004a41b4	mov	w4, #0x0
00000000004a41b8	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a41bc	mov	x0, x20
00000000004a41c0	mov	w1, #0x7
00000000004a41c4	mov	w2, #0x0
00000000004a41c8	mov	w3, #0x0
00000000004a41cc	mov	w4, #0x0
00000000004a41d0	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a41d4	mov	x0, x20
00000000004a41d8	mov	w1, #0x0
00000000004a41dc	mov	w2, #-0x1
00000000004a41e0	mov	w3, #0x1
00000000004a41e4	mov	w4, #0x1
00000000004a41e8	bl	__ZN10OneValence7AddBondEiiia
00000000004a41ec	mov	x0, x20
00000000004a41f0	mov	w1, #0x0
00000000004a41f4	mov	w2, #0x1
00000000004a41f8	mov	w3, #0x1
00000000004a41fc	mov	w4, #0x1
00000000004a4200	bl	__ZN10OneValence7AddBondEiiia
00000000004a4204	mov	x0, x20
00000000004a4208	mov	w1, #0x1
00000000004a420c	mov	w2, #0x2
00000000004a4210	mov	w3, #0x3
00000000004a4214	mov	w4, #0x0
00000000004a4218	bl	__ZN10OneValence7AddBondEiiia
00000000004a421c	mov	x0, x19
00000000004a4220	ldp	x29, x30, [sp, #0x10]
00000000004a4224	ldp	x20, x19, [sp], #0x20
00000000004a4228	ret
00000000004a422c	b	0x4a4230
00000000004a4230	mov	x20, x0
00000000004a4234	mov	x0, x19
00000000004a4238	bl	__ZN14ParseExceptionD2Ev
00000000004a423c	mov	x0, x20
00000000004a4240	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PE_Selenocyanate::~PE_Selenocyanate()`

- **符号原名**：`__ZN16PE_SelenocyanateD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004a6bbc	stp	x29, x30, [sp, #-0x10]!
00000000004a6bc0	mov	x29, sp
00000000004a6bc4	bl	__ZN14ParseExceptionD2Ev
00000000004a6bc8	ldp	x29, x30, [sp], #0x10
00000000004a6bcc	b	0x5759a4 ; symbol stub for: __ZdlPv
```


# 类反汇编规范：`PE_Thiocyanate`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `PE_Thiocyanate::PE_Thiocyanate()` | 66 | Complex |
| `PE_Thiocyanate::PE_Thiocyanate()` | 1 | Trivial/Inline |
| `PE_Thiocyanate::~PE_Thiocyanate()` | 1 | Trivial/Inline |
| `PE_Thiocyanate::~PE_Thiocyanate()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `PE_Thiocyanate::PE_Thiocyanate()`

- **符号原名**：`__ZN14PE_ThiocyanateC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：66 行

```asm
00000000004a402c	stp	x20, x19, [sp, #-0x20]!
00000000004a4030	stp	x29, x30, [sp, #0x10]
00000000004a4034	add	x29, sp, #0x10
00000000004a4038	mov	x19, x0
00000000004a403c	adrp	x1, 401 ; 0x635000
00000000004a4040	add	x1, x1, #0x666 ; literal pool for: "SCN"
00000000004a4044	mov	w2, #0x1
00000000004a4048	bl	__ZN14ParseExceptionC2EPKcb
00000000004a404c	adrp	x8, 519 ; 0x6ab000
00000000004a4050	add	x8, x8, #0xcf8
00000000004a4054	add	x8, x8, #0x10
00000000004a4058	str	x8, [x0], #0x28
00000000004a405c	mov	w1, #0x1
00000000004a4060	bl	__ZNSt3__16vectorI10OneValenceNS_9allocatorIS1_EEE7reserveEm
00000000004a4064	mov	x0, x19
00000000004a4068	mov	w1, #0x3
00000000004a406c	mov	w2, #0x3
00000000004a4070	mov	w3, #0x0
00000000004a4074	mov	w4, #0x0
00000000004a4078	bl	__ZN14ParseException10AddValenceEiiii
00000000004a407c	mov	x20, x0
00000000004a4080	mov	w1, #0x10
00000000004a4084	mov	w2, #0x0
00000000004a4088	mov	w3, #0x0
00000000004a408c	mov	w4, #0x0
00000000004a4090	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a4094	mov	x0, x20
00000000004a4098	mov	w1, #0x6
00000000004a409c	mov	w2, #0x0
00000000004a40a0	mov	w3, #0x0
00000000004a40a4	mov	w4, #0x0
00000000004a40a8	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a40ac	mov	x0, x20
00000000004a40b0	mov	w1, #0x7
00000000004a40b4	mov	w2, #0x0
00000000004a40b8	mov	w3, #0x0
00000000004a40bc	mov	w4, #0x0
00000000004a40c0	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a40c4	mov	x0, x20
00000000004a40c8	mov	w1, #0x0
00000000004a40cc	mov	w2, #-0x1
00000000004a40d0	mov	w3, #0x1
00000000004a40d4	mov	w4, #0x1
00000000004a40d8	bl	__ZN10OneValence7AddBondEiiia
00000000004a40dc	mov	x0, x20
00000000004a40e0	mov	w1, #0x0
00000000004a40e4	mov	w2, #0x1
00000000004a40e8	mov	w3, #0x1
00000000004a40ec	mov	w4, #0x1
00000000004a40f0	bl	__ZN10OneValence7AddBondEiiia
00000000004a40f4	mov	x0, x20
00000000004a40f8	mov	w1, #0x1
00000000004a40fc	mov	w2, #0x2
00000000004a4100	mov	w3, #0x3
00000000004a4104	mov	w4, #0x0
00000000004a4108	bl	__ZN10OneValence7AddBondEiiia
00000000004a410c	mov	x0, x19
00000000004a4110	ldp	x29, x30, [sp, #0x10]
00000000004a4114	ldp	x20, x19, [sp], #0x20
00000000004a4118	ret
00000000004a411c	b	0x4a4120
00000000004a4120	mov	x20, x0
00000000004a4124	mov	x0, x19
00000000004a4128	bl	__ZN14ParseExceptionD2Ev
00000000004a412c	mov	x0, x20
00000000004a4130	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PE_Thiocyanate::~PE_Thiocyanate()`

- **符号原名**：`__ZN14PE_ThiocyanateD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004a6ba8	stp	x29, x30, [sp, #-0x10]!
00000000004a6bac	mov	x29, sp
00000000004a6bb0	bl	__ZN14ParseExceptionD2Ev
00000000004a6bb4	ldp	x29, x30, [sp], #0x10
00000000004a6bb8	b	0x5759a4 ; symbol stub for: __ZdlPv
```


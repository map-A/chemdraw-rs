# 类反汇编规范：`PE_Nitrate`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `PE_Nitrate::PE_Nitrate()` | 78 | Complex |
| `PE_Nitrate::PE_Nitrate()` | 1 | Trivial/Inline |
| `PE_Nitrate::~PE_Nitrate()` | 1 | Trivial/Inline |
| `PE_Nitrate::~PE_Nitrate()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `PE_Nitrate::PE_Nitrate()`

- **符号原名**：`__ZN10PE_NitrateC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：78 行

```asm
00000000004a3324	stp	x20, x19, [sp, #-0x20]!
00000000004a3328	stp	x29, x30, [sp, #0x10]
00000000004a332c	add	x29, sp, #0x10
00000000004a3330	mov	x19, x0
00000000004a3334	adrp	x1, 402 ; 0x635000
00000000004a3338	add	x1, x1, #0x636 ; literal pool for: "NO3"
00000000004a333c	mov	w2, #0x1
00000000004a3340	bl	__ZN14ParseExceptionC2EPKcb
00000000004a3344	adrp	x8, 520 ; 0x6ab000
00000000004a3348	add	x8, x8, #0x5d8
00000000004a334c	add	x8, x8, #0x10
00000000004a3350	str	x8, [x0], #0x28
00000000004a3354	mov	w1, #0x1
00000000004a3358	bl	__ZNSt3__16vectorI10OneValenceNS_9allocatorIS1_EEE7reserveEm
00000000004a335c	mov	x0, x19
00000000004a3360	mov	w1, #0x4
00000000004a3364	mov	w2, #0x4
00000000004a3368	mov	w3, #0x0
00000000004a336c	mov	w4, #0x0
00000000004a3370	bl	__ZN14ParseException10AddValenceEiiii
00000000004a3374	mov	x20, x0
00000000004a3378	mov	w1, #0x8
00000000004a337c	mov	w2, #0x0
00000000004a3380	mov	w3, #0x0
00000000004a3384	mov	w4, #0x0
00000000004a3388	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a338c	mov	x0, x20
00000000004a3390	mov	w1, #0x7
00000000004a3394	mov	w2, #0x0
00000000004a3398	mov	w3, #0x0
00000000004a339c	mov	w4, #0x1
00000000004a33a0	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a33a4	mov	x0, x20
00000000004a33a8	mov	w1, #0x8
00000000004a33ac	mov	w2, #0x0
00000000004a33b0	mov	w3, #0x0
00000000004a33b4	mov	w4, #0x0
00000000004a33b8	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a33bc	mov	x0, x20
00000000004a33c0	mov	w1, #0x8
00000000004a33c4	mov	w2, #0x0
00000000004a33c8	mov	w3, #0x0
00000000004a33cc	mov	w4, #-0x1
00000000004a33d0	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a33d4	mov	x0, x20
00000000004a33d8	mov	w1, #0x0
00000000004a33dc	mov	w2, #-0x1
00000000004a33e0	mov	w3, #0x1
00000000004a33e4	mov	w4, #0x1
00000000004a33e8	bl	__ZN10OneValence7AddBondEiiia
00000000004a33ec	mov	x0, x20
00000000004a33f0	mov	w1, #0x0
00000000004a33f4	mov	w2, #0x1
00000000004a33f8	mov	w3, #0x1
00000000004a33fc	mov	w4, #0x1
00000000004a3400	bl	__ZN10OneValence7AddBondEiiia
00000000004a3404	mov	x0, x20
00000000004a3408	mov	w1, #0x1
00000000004a340c	mov	w2, #0x2
00000000004a3410	mov	w3, #0x2
00000000004a3414	mov	w4, #0x1
00000000004a3418	bl	__ZN10OneValence7AddBondEiiia
00000000004a341c	mov	x0, x20
00000000004a3420	mov	w1, #0x1
00000000004a3424	mov	w2, #0x3
00000000004a3428	mov	w3, #0x1
00000000004a342c	mov	w4, #0x1
00000000004a3430	bl	__ZN10OneValence7AddBondEiiia
00000000004a3434	mov	x0, x19
00000000004a3438	ldp	x29, x30, [sp, #0x10]
00000000004a343c	ldp	x20, x19, [sp], #0x20
00000000004a3440	ret
00000000004a3444	b	0x4a3448
00000000004a3448	mov	x20, x0
00000000004a344c	mov	x0, x19
00000000004a3450	bl	__ZN14ParseExceptionD2Ev
00000000004a3454	mov	x0, x20
00000000004a3458	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PE_Nitrate::~PE_Nitrate()`

- **符号原名**：`__ZN10PE_NitrateD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004a6ab8	stp	x29, x30, [sp, #-0x10]!
00000000004a6abc	mov	x29, sp
00000000004a6ac0	bl	__ZN14ParseExceptionD2Ev
00000000004a6ac4	ldp	x29, x30, [sp], #0x10
00000000004a6ac8	b	0x5759a4 ; symbol stub for: __ZdlPv
```


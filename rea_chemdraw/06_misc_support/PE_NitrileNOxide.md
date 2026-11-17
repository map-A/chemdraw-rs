# 类反汇编规范：`PE_NitrileNOxide`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `PE_NitrileNOxide::PE_NitrileNOxide()` | 66 | Complex |
| `PE_NitrileNOxide::PE_NitrileNOxide()` | 1 | Trivial/Inline |
| `PE_NitrileNOxide::~PE_NitrileNOxide()` | 1 | Trivial/Inline |
| `PE_NitrileNOxide::~PE_NitrileNOxide()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `PE_NitrileNOxide::PE_NitrileNOxide()`

- **符号原名**：`__ZN16PE_NitrileNOxideC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：66 行

```asm
00000000004a366c	stp	x20, x19, [sp, #-0x20]!
00000000004a3670	stp	x29, x30, [sp, #0x10]
00000000004a3674	add	x29, sp, #0x10
00000000004a3678	mov	x19, x0
00000000004a367c	adrp	x1, 402 ; 0x635000
00000000004a3680	add	x1, x1, #0x63f ; literal pool for: "CNO"
00000000004a3684	mov	w2, #0x1
00000000004a3688	bl	__ZN14ParseExceptionC2EPKcb
00000000004a368c	adrp	x8, 520 ; 0x6ab000
00000000004a3690	add	x8, x8, #0x7a0
00000000004a3694	add	x8, x8, #0x10
00000000004a3698	str	x8, [x0], #0x28
00000000004a369c	mov	w1, #0x1
00000000004a36a0	bl	__ZNSt3__16vectorI10OneValenceNS_9allocatorIS1_EEE7reserveEm
00000000004a36a4	mov	x0, x19
00000000004a36a8	mov	w1, #0x3
00000000004a36ac	mov	w2, #0x3
00000000004a36b0	mov	w3, #0x0
00000000004a36b4	mov	w4, #0x0
00000000004a36b8	bl	__ZN14ParseException10AddValenceEiiii
00000000004a36bc	mov	x20, x0
00000000004a36c0	mov	w1, #0x6
00000000004a36c4	mov	w2, #0x0
00000000004a36c8	mov	w3, #0x0
00000000004a36cc	mov	w4, #0x0
00000000004a36d0	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a36d4	mov	x0, x20
00000000004a36d8	mov	w1, #0x7
00000000004a36dc	mov	w2, #0x0
00000000004a36e0	mov	w3, #0x0
00000000004a36e4	mov	w4, #0x1
00000000004a36e8	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a36ec	mov	x0, x20
00000000004a36f0	mov	w1, #0x8
00000000004a36f4	mov	w2, #0x0
00000000004a36f8	mov	w3, #0x0
00000000004a36fc	mov	w4, #-0x1
00000000004a3700	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a3704	mov	x0, x20
00000000004a3708	mov	w1, #0x0
00000000004a370c	mov	w2, #-0x1
00000000004a3710	mov	w3, #0x1
00000000004a3714	mov	w4, #0x1
00000000004a3718	bl	__ZN10OneValence7AddBondEiiia
00000000004a371c	mov	x0, x20
00000000004a3720	mov	w1, #0x0
00000000004a3724	mov	w2, #0x1
00000000004a3728	mov	w3, #0x3
00000000004a372c	mov	w4, #0x0
00000000004a3730	bl	__ZN10OneValence7AddBondEiiia
00000000004a3734	mov	x0, x20
00000000004a3738	mov	w1, #0x1
00000000004a373c	mov	w2, #0x2
00000000004a3740	mov	w3, #0x1
00000000004a3744	mov	w4, #0x1
00000000004a3748	bl	__ZN10OneValence7AddBondEiiia
00000000004a374c	mov	x0, x19
00000000004a3750	ldp	x29, x30, [sp, #0x10]
00000000004a3754	ldp	x20, x19, [sp], #0x20
00000000004a3758	ret
00000000004a375c	b	0x4a3760
00000000004a3760	mov	x20, x0
00000000004a3764	mov	x0, x19
00000000004a3768	bl	__ZN14ParseExceptionD2Ev
00000000004a376c	mov	x0, x20
00000000004a3770	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PE_NitrileNOxide::~PE_NitrileNOxide()`

- **符号原名**：`__ZN16PE_NitrileNOxideD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004a6af4	stp	x29, x30, [sp, #-0x10]!
00000000004a6af8	mov	x29, sp
00000000004a6afc	bl	__ZN14ParseExceptionD2Ev
00000000004a6b00	ldp	x29, x30, [sp], #0x10
00000000004a6b04	b	0x5759a4 ; symbol stub for: __ZdlPv
```


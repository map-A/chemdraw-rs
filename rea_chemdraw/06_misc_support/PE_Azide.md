# 类反汇编规范：`PE_Azide`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `PE_Azide::PE_Azide(char const*)` | 64 | Complex |
| `PE_Azide::PE_Azide(char const*)` | 1 | Trivial/Inline |
| `PE_Azide::~PE_Azide()` | 1 | Trivial/Inline |
| `PE_Azide::~PE_Azide()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `PE_Azide::PE_Azide(char const*)`

- **符号原名**：`__ZN8PE_AzideC2EPKc`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：64 行

```asm
00000000004a45dc	stp	x20, x19, [sp, #-0x20]!
00000000004a45e0	stp	x29, x30, [sp, #0x10]
00000000004a45e4	add	x29, sp, #0x10
00000000004a45e8	mov	x19, x0
00000000004a45ec	mov	w2, #0x1
00000000004a45f0	bl	__ZN14ParseExceptionC2EPKcb
00000000004a45f4	adrp	x8, 519 ; 0x6ab000
00000000004a45f8	add	x8, x8, #0xf58
00000000004a45fc	add	x8, x8, #0x10
00000000004a4600	str	x8, [x0], #0x28
00000000004a4604	mov	w1, #0x1
00000000004a4608	bl	__ZNSt3__16vectorI10OneValenceNS_9allocatorIS1_EEE7reserveEm
00000000004a460c	mov	x0, x19
00000000004a4610	mov	w1, #0x3
00000000004a4614	mov	w2, #0x3
00000000004a4618	mov	w3, #0x0
00000000004a461c	mov	w4, #0x0
00000000004a4620	bl	__ZN14ParseException10AddValenceEiiii
00000000004a4624	mov	x20, x0
00000000004a4628	mov	w1, #0x7
00000000004a462c	mov	w2, #0x0
00000000004a4630	mov	w3, #0x0
00000000004a4634	mov	w4, #0x0
00000000004a4638	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a463c	mov	x0, x20
00000000004a4640	mov	w1, #0x7
00000000004a4644	mov	w2, #0x0
00000000004a4648	mov	w3, #0x0
00000000004a464c	mov	w4, #0x1
00000000004a4650	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a4654	mov	x0, x20
00000000004a4658	mov	w1, #0x7
00000000004a465c	mov	w2, #0x0
00000000004a4660	mov	w3, #0x0
00000000004a4664	mov	w4, #-0x1
00000000004a4668	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a466c	mov	x0, x20
00000000004a4670	mov	w1, #0x0
00000000004a4674	mov	w2, #-0x1
00000000004a4678	mov	w3, #0x1
00000000004a467c	mov	w4, #0x1
00000000004a4680	bl	__ZN10OneValence7AddBondEiiia
00000000004a4684	mov	x0, x20
00000000004a4688	mov	w1, #0x0
00000000004a468c	mov	w2, #0x1
00000000004a4690	mov	w3, #0x2
00000000004a4694	mov	w4, #0x0
00000000004a4698	bl	__ZN10OneValence7AddBondEiiia
00000000004a469c	mov	x0, x20
00000000004a46a0	mov	w1, #0x1
00000000004a46a4	mov	w2, #0x2
00000000004a46a8	mov	w3, #0x2
00000000004a46ac	mov	w4, #0x0
00000000004a46b0	bl	__ZN10OneValence7AddBondEiiia
00000000004a46b4	mov	x0, x19
00000000004a46b8	ldp	x29, x30, [sp, #0x10]
00000000004a46bc	ldp	x20, x19, [sp], #0x20
00000000004a46c0	ret
00000000004a46c4	b	0x4a46c8
00000000004a46c8	mov	x20, x0
00000000004a46cc	mov	x0, x19
00000000004a46d0	bl	__ZN14ParseExceptionD2Ev
00000000004a46d4	mov	x0, x20
00000000004a46d8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PE_Azide::~PE_Azide()`

- **符号原名**：`__ZN8PE_AzideD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004a6bf8	stp	x29, x30, [sp, #-0x10]!
00000000004a6bfc	mov	x29, sp
00000000004a6c00	bl	__ZN14ParseExceptionD2Ev
00000000004a6c04	ldp	x29, x30, [sp], #0x10
00000000004a6c08	b	0x5759a4 ; symbol stub for: __ZdlPv
```


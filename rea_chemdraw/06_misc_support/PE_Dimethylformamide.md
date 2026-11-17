# 类反汇编规范：`PE_Dimethylformamide`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `PE_Dimethylformamide::PE_Dimethylformamide()` | 84 | Complex |
| `PE_Dimethylformamide::PE_Dimethylformamide()` | 1 | Trivial/Inline |
| `PE_Dimethylformamide::~PE_Dimethylformamide()` | 1 | Trivial/Inline |
| `PE_Dimethylformamide::~PE_Dimethylformamide()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `PE_Dimethylformamide::PE_Dimethylformamide()`

- **符号原名**：`__ZN20PE_DimethylformamideC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：84 行

```asm
00000000004a4aa4	stp	x20, x19, [sp, #-0x20]!
00000000004a4aa8	stp	x29, x30, [sp, #0x10]
00000000004a4aac	add	x29, sp, #0x10
00000000004a4ab0	mov	x19, x0
00000000004a4ab4	adrp	x1, 401 ; 0x635000
00000000004a4ab8	add	x1, x1, #0x682 ; literal pool for: "DMF"
00000000004a4abc	mov	w2, #0x0
00000000004a4ac0	bl	__ZN14ParseExceptionC2EPKcb
00000000004a4ac4	adrp	x8, 520 ; 0x6ac000
00000000004a4ac8	add	x8, x8, #0x1b8
00000000004a4acc	add	x8, x8, #0x10
00000000004a4ad0	str	x8, [x0], #0x28
00000000004a4ad4	mov	w1, #0x1
00000000004a4ad8	bl	__ZNSt3__16vectorI10OneValenceNS_9allocatorIS1_EEE7reserveEm
00000000004a4adc	mov	x0, x19
00000000004a4ae0	mov	w1, #0x5
00000000004a4ae4	mov	w2, #0x4
00000000004a4ae8	mov	w3, #0x0
00000000004a4aec	mov	w4, #0x0
00000000004a4af0	bl	__ZN14ParseException10AddValenceEiiii
00000000004a4af4	mov	x20, x0
00000000004a4af8	mov	w1, #0x6
00000000004a4afc	mov	w2, #0x1
00000000004a4b00	mov	w3, #0x0
00000000004a4b04	mov	w4, #0x0
00000000004a4b08	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a4b0c	mov	x0, x20
00000000004a4b10	mov	w1, #0x8
00000000004a4b14	mov	w2, #0x0
00000000004a4b18	mov	w3, #0x0
00000000004a4b1c	mov	w4, #0x0
00000000004a4b20	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a4b24	mov	x0, x20
00000000004a4b28	mov	w1, #0x7
00000000004a4b2c	mov	w2, #0x0
00000000004a4b30	mov	w3, #0x0
00000000004a4b34	mov	w4, #0x0
00000000004a4b38	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a4b3c	mov	x0, x20
00000000004a4b40	mov	w1, #0x6
00000000004a4b44	mov	w2, #0x3
00000000004a4b48	mov	w3, #0x0
00000000004a4b4c	mov	w4, #0x0
00000000004a4b50	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a4b54	mov	x0, x20
00000000004a4b58	mov	w1, #0x6
00000000004a4b5c	mov	w2, #0x3
00000000004a4b60	mov	w3, #0x0
00000000004a4b64	mov	w4, #0x0
00000000004a4b68	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a4b6c	mov	x0, x20
00000000004a4b70	mov	w1, #0x0
00000000004a4b74	mov	w2, #0x1
00000000004a4b78	mov	w3, #0x2
00000000004a4b7c	mov	w4, #0x0
00000000004a4b80	bl	__ZN10OneValence7AddBondEiiia
00000000004a4b84	mov	x0, x20
00000000004a4b88	mov	w1, #0x0
00000000004a4b8c	mov	w2, #0x2
00000000004a4b90	mov	w3, #0x1
00000000004a4b94	mov	w4, #0x1
00000000004a4b98	bl	__ZN10OneValence7AddBondEiiia
00000000004a4b9c	mov	x0, x20
00000000004a4ba0	mov	w1, #0x2
00000000004a4ba4	mov	w2, #0x3
00000000004a4ba8	mov	w3, #0x1
00000000004a4bac	mov	w4, #0x1
00000000004a4bb0	bl	__ZN10OneValence7AddBondEiiia
00000000004a4bb4	mov	x0, x20
00000000004a4bb8	mov	w1, #0x2
00000000004a4bbc	mov	w2, #0x4
00000000004a4bc0	mov	w3, #0x1
00000000004a4bc4	mov	w4, #0x1
00000000004a4bc8	bl	__ZN10OneValence7AddBondEiiia
00000000004a4bcc	mov	x0, x19
00000000004a4bd0	ldp	x29, x30, [sp, #0x10]
00000000004a4bd4	ldp	x20, x19, [sp], #0x20
00000000004a4bd8	ret
00000000004a4bdc	b	0x4a4be0
00000000004a4be0	mov	x20, x0
00000000004a4be4	mov	x0, x19
00000000004a4be8	bl	__ZN14ParseExceptionD2Ev
00000000004a4bec	mov	x0, x20
00000000004a4bf0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PE_Dimethylformamide::~PE_Dimethylformamide()`

- **符号原名**：`__ZN20PE_DimethylformamideD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004a6c48	stp	x29, x30, [sp, #-0x10]!
00000000004a6c4c	mov	x29, sp
00000000004a6c50	bl	__ZN14ParseExceptionD2Ev
00000000004a6c54	ldp	x29, x30, [sp], #0x10
00000000004a6c58	b	0x5759a4 ; symbol stub for: __ZdlPv
```


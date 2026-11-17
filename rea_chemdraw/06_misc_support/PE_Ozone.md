# 类反汇编规范：`PE_Ozone`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `PE_Ozone::PE_Ozone()` | 60 | Complex |
| `PE_Ozone::PE_Ozone()` | 1 | Trivial/Inline |
| `PE_Ozone::~PE_Ozone()` | 1 | Trivial/Inline |
| `PE_Ozone::~PE_Ozone()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `PE_Ozone::PE_Ozone()`

- **符号原名**：`__ZN8PE_OzoneC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：60 行

```asm
00000000004a3c4c	stp	x20, x19, [sp, #-0x20]!
00000000004a3c50	stp	x29, x30, [sp, #0x10]
00000000004a3c54	add	x29, sp, #0x10
00000000004a3c58	mov	x19, x0
00000000004a3c5c	adrp	x1, 402 ; 0x635000
00000000004a3c60	add	x1, x1, #0x654 ; literal pool for: "O3"
00000000004a3c64	mov	w2, #0x0
00000000004a3c68	bl	__ZN14ParseExceptionC2EPKcb
00000000004a3c6c	adrp	x8, 520 ; 0x6ab000
00000000004a3c70	add	x8, x8, #0xa98
00000000004a3c74	add	x8, x8, #0x10
00000000004a3c78	str	x8, [x0], #0x28
00000000004a3c7c	mov	w1, #0x1
00000000004a3c80	bl	__ZNSt3__16vectorI10OneValenceNS_9allocatorIS1_EEE7reserveEm
00000000004a3c84	mov	x0, x19
00000000004a3c88	mov	w1, #0x3
00000000004a3c8c	mov	w2, #0x2
00000000004a3c90	mov	w3, #0x0
00000000004a3c94	mov	w4, #0x0
00000000004a3c98	bl	__ZN14ParseException10AddValenceEiiii
00000000004a3c9c	mov	x20, x0
00000000004a3ca0	mov	w1, #0x8
00000000004a3ca4	mov	w2, #0x0
00000000004a3ca8	mov	w3, #0x0
00000000004a3cac	mov	w4, #0x0
00000000004a3cb0	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a3cb4	mov	x0, x20
00000000004a3cb8	mov	w1, #0x8
00000000004a3cbc	mov	w2, #0x0
00000000004a3cc0	mov	w3, #0x0
00000000004a3cc4	mov	w4, #0x1
00000000004a3cc8	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a3ccc	mov	x0, x20
00000000004a3cd0	mov	w1, #0x8
00000000004a3cd4	mov	w2, #0x0
00000000004a3cd8	mov	w3, #0x0
00000000004a3cdc	mov	w4, #-0x1
00000000004a3ce0	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a3ce4	mov	x0, x20
00000000004a3ce8	mov	w1, #0x0
00000000004a3cec	mov	w2, #0x1
00000000004a3cf0	mov	w3, #0x2
00000000004a3cf4	mov	w4, #0x0
00000000004a3cf8	bl	__ZN10OneValence7AddBondEiiia
00000000004a3cfc	mov	x0, x20
00000000004a3d00	mov	w1, #0x1
00000000004a3d04	mov	w2, #0x2
00000000004a3d08	mov	w3, #0x1
00000000004a3d0c	mov	w4, #0x1
00000000004a3d10	bl	__ZN10OneValence7AddBondEiiia
00000000004a3d14	mov	x0, x19
00000000004a3d18	ldp	x29, x30, [sp, #0x10]
00000000004a3d1c	ldp	x20, x19, [sp], #0x20
00000000004a3d20	ret
00000000004a3d24	b	0x4a3d28
00000000004a3d28	mov	x20, x0
00000000004a3d2c	mov	x0, x19
00000000004a3d30	bl	__ZN14ParseExceptionD2Ev
00000000004a3d34	mov	x0, x20
00000000004a3d38	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PE_Ozone::~PE_Ozone()`

- **符号原名**：`__ZN8PE_OzoneD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004a6b58	stp	x29, x30, [sp, #-0x10]!
00000000004a6b5c	mov	x29, sp
00000000004a6b60	bl	__ZN14ParseExceptionD2Ev
00000000004a6b64	ldp	x29, x30, [sp], #0x10
00000000004a6b68	b	0x5759a4 ; symbol stub for: __ZdlPv
```


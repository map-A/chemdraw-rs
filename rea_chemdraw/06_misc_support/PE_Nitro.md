# 类反汇编规范：`PE_Nitro`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `PE_Nitro::PE_Nitro()` | 66 | Complex |
| `PE_Nitro::PE_Nitro()` | 1 | Trivial/Inline |
| `PE_Nitro::~PE_Nitro()` | 1 | Trivial/Inline |
| `PE_Nitro::~PE_Nitro()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `PE_Nitro::PE_Nitro()`

- **符号原名**：`__ZN8PE_NitroC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：66 行

```asm
00000000004a2bb4	stp	x20, x19, [sp, #-0x20]!
00000000004a2bb8	stp	x29, x30, [sp, #0x10]
00000000004a2bbc	add	x29, sp, #0x10
00000000004a2bc0	mov	x19, x0
00000000004a2bc4	adrp	x1, 396 ; 0x62e000
00000000004a2bc8	add	x1, x1, #0xeed ; literal pool for: "NO2"
00000000004a2bcc	mov	w2, #0x1
00000000004a2bd0	bl	__ZN14ParseExceptionC2EPKcb
00000000004a2bd4	adrp	x8, 521 ; 0x6ab000
00000000004a2bd8	add	x8, x8, #0x4a8
00000000004a2bdc	add	x8, x8, #0x10
00000000004a2be0	str	x8, [x0], #0x28
00000000004a2be4	mov	w1, #0x1
00000000004a2be8	bl	__ZNSt3__16vectorI10OneValenceNS_9allocatorIS1_EEE7reserveEm
00000000004a2bec	mov	x0, x19
00000000004a2bf0	mov	w1, #0x3
00000000004a2bf4	mov	w2, #0x3
00000000004a2bf8	mov	w3, #0x0
00000000004a2bfc	mov	w4, #0x0
00000000004a2c00	bl	__ZN14ParseException10AddValenceEiiii
00000000004a2c04	mov	x20, x0
00000000004a2c08	mov	w1, #0x7
00000000004a2c0c	mov	w2, #0x0
00000000004a2c10	mov	w3, #0x0
00000000004a2c14	mov	w4, #0x1
00000000004a2c18	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a2c1c	mov	x0, x20
00000000004a2c20	mov	w1, #0x8
00000000004a2c24	mov	w2, #0x0
00000000004a2c28	mov	w3, #0x0
00000000004a2c2c	mov	w4, #0x0
00000000004a2c30	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a2c34	mov	x0, x20
00000000004a2c38	mov	w1, #0x8
00000000004a2c3c	mov	w2, #0x0
00000000004a2c40	mov	w3, #0x0
00000000004a2c44	mov	w4, #-0x1
00000000004a2c48	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a2c4c	mov	x0, x20
00000000004a2c50	mov	w1, #0x0
00000000004a2c54	mov	w2, #-0x1
00000000004a2c58	mov	w3, #0x1
00000000004a2c5c	mov	w4, #0x1
00000000004a2c60	bl	__ZN10OneValence7AddBondEiiia
00000000004a2c64	mov	x0, x20
00000000004a2c68	mov	w1, #0x0
00000000004a2c6c	mov	w2, #0x1
00000000004a2c70	mov	w3, #0x2
00000000004a2c74	mov	w4, #0x1
00000000004a2c78	bl	__ZN10OneValence7AddBondEiiia
00000000004a2c7c	mov	x0, x20
00000000004a2c80	mov	w1, #0x0
00000000004a2c84	mov	w2, #0x2
00000000004a2c88	mov	w3, #0x1
00000000004a2c8c	mov	w4, #0x1
00000000004a2c90	bl	__ZN10OneValence7AddBondEiiia
00000000004a2c94	mov	x0, x19
00000000004a2c98	ldp	x29, x30, [sp, #0x10]
00000000004a2c9c	ldp	x20, x19, [sp], #0x20
00000000004a2ca0	ret
00000000004a2ca4	b	0x4a2ca8
00000000004a2ca8	mov	x20, x0
00000000004a2cac	mov	x0, x19
00000000004a2cb0	bl	__ZN14ParseExceptionD2Ev
00000000004a2cb4	mov	x0, x20
00000000004a2cb8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PE_Nitro::~PE_Nitro()`

- **符号原名**：`__ZN8PE_NitroD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004a6a90	stp	x29, x30, [sp, #-0x10]!
00000000004a6a94	mov	x29, sp
00000000004a6a98	bl	__ZN14ParseExceptionD2Ev
00000000004a6a9c	ldp	x29, x30, [sp], #0x10
00000000004a6aa0	b	0x5759a4 ; symbol stub for: __ZdlPv
```


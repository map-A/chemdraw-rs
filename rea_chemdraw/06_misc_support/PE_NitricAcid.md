# 类反汇编规范：`PE_NitricAcid`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `PE_NitricAcid::PE_NitricAcid()` | 72 | Complex |
| `PE_NitricAcid::PE_NitricAcid()` | 1 | Trivial/Inline |
| `PE_NitricAcid::~PE_NitricAcid()` | 1 | Trivial/Inline |
| `PE_NitricAcid::~PE_NitricAcid()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `PE_NitricAcid::PE_NitricAcid()`

- **符号原名**：`__ZN13PE_NitricAcidC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：72 行

```asm
00000000004a3e0c	stp	x20, x19, [sp, #-0x20]!
00000000004a3e10	stp	x29, x30, [sp, #0x10]
00000000004a3e14	add	x29, sp, #0x10
00000000004a3e18	mov	x19, x0
00000000004a3e1c	adrp	x1, 402 ; 0x635000
00000000004a3e20	add	x1, x1, #0x65c ; literal pool for: "HNO3"
00000000004a3e24	mov	w2, #0x1
00000000004a3e28	bl	__ZN14ParseExceptionC2EPKcb
00000000004a3e2c	adrp	x8, 520 ; 0x6ab000
00000000004a3e30	add	x8, x8, #0xbc8
00000000004a3e34	add	x8, x8, #0x10
00000000004a3e38	str	x8, [x0], #0x28
00000000004a3e3c	mov	w1, #0x1
00000000004a3e40	bl	__ZNSt3__16vectorI10OneValenceNS_9allocatorIS1_EEE7reserveEm
00000000004a3e44	mov	x0, x19
00000000004a3e48	mov	w1, #0x2
00000000004a3e4c	mov	w2, #0x1
00000000004a3e50	mov	w3, #0x0
00000000004a3e54	mov	w4, #0x0
00000000004a3e58	bl	__ZN14ParseException10AddValenceEiiii
00000000004a3e5c	mov	x20, x0
00000000004a3e60	mov	w1, #0x7
00000000004a3e64	mov	w2, #0x0
00000000004a3e68	mov	w3, #0x0
00000000004a3e6c	mov	w4, #0x1
00000000004a3e70	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a3e74	mov	x0, x20
00000000004a3e78	mov	w1, #0x8
00000000004a3e7c	mov	w2, #0x0
00000000004a3e80	mov	w3, #0x0
00000000004a3e84	mov	w4, #-0x1
00000000004a3e88	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a3e8c	mov	x0, x20
00000000004a3e90	mov	w1, #0x8
00000000004a3e94	mov	w2, #0x0
00000000004a3e98	mov	w3, #0x0
00000000004a3e9c	mov	w4, #0x0
00000000004a3ea0	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a3ea4	mov	x0, x20
00000000004a3ea8	mov	w1, #0x8
00000000004a3eac	mov	w2, #0x1
00000000004a3eb0	mov	w3, #0x0
00000000004a3eb4	mov	w4, #0x0
00000000004a3eb8	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a3ebc	mov	x0, x20
00000000004a3ec0	mov	w1, #0x0
00000000004a3ec4	mov	w2, #0x1
00000000004a3ec8	mov	w3, #0x1
00000000004a3ecc	mov	w4, #0x1
00000000004a3ed0	bl	__ZN10OneValence7AddBondEiiia
00000000004a3ed4	mov	x0, x20
00000000004a3ed8	mov	w1, #0x0
00000000004a3edc	mov	w2, #0x2
00000000004a3ee0	mov	w3, #0x2
00000000004a3ee4	mov	w4, #0x1
00000000004a3ee8	bl	__ZN10OneValence7AddBondEiiia
00000000004a3eec	mov	x0, x20
00000000004a3ef0	mov	w1, #0x0
00000000004a3ef4	mov	w2, #0x3
00000000004a3ef8	mov	w3, #0x1
00000000004a3efc	mov	w4, #0x1
00000000004a3f00	bl	__ZN10OneValence7AddBondEiiia
00000000004a3f04	mov	x0, x19
00000000004a3f08	ldp	x29, x30, [sp, #0x10]
00000000004a3f0c	ldp	x20, x19, [sp], #0x20
00000000004a3f10	ret
00000000004a3f14	b	0x4a3f18
00000000004a3f18	mov	x20, x0
00000000004a3f1c	mov	x0, x19
00000000004a3f20	bl	__ZN14ParseExceptionD2Ev
00000000004a3f24	mov	x0, x20
00000000004a3f28	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PE_NitricAcid::~PE_NitricAcid()`

- **符号原名**：`__ZN13PE_NitricAcidD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004a6b80	stp	x29, x30, [sp, #-0x10]!
00000000004a6b84	mov	x29, sp
00000000004a6b88	bl	__ZN14ParseExceptionD2Ev
00000000004a6b8c	ldp	x29, x30, [sp], #0x10
00000000004a6b90	b	0x5759a4 ; symbol stub for: __ZdlPv
```


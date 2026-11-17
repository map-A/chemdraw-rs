# 类反汇编规范：`PE_Triiodide`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `PE_Triiodide::PE_Triiodide()` | 60 | Complex |
| `PE_Triiodide::PE_Triiodide()` | 1 | Trivial/Inline |
| `PE_Triiodide::~PE_Triiodide()` | 1 | Trivial/Inline |
| `PE_Triiodide::~PE_Triiodide()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `PE_Triiodide::PE_Triiodide()`

- **符号原名**：`__ZN12PE_TriiodideC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：60 行

```asm
00000000004a3b54	stp	x20, x19, [sp, #-0x20]!
00000000004a3b58	stp	x29, x30, [sp, #0x10]
00000000004a3b5c	add	x29, sp, #0x10
00000000004a3b60	mov	x19, x0
00000000004a3b64	adrp	x1, 402 ; 0x635000
00000000004a3b68	add	x1, x1, #0x650 ; literal pool for: "I3-"
00000000004a3b6c	mov	w2, #0x1
00000000004a3b70	bl	__ZN14ParseExceptionC2EPKcb
00000000004a3b74	adrp	x8, 520 ; 0x6ab000
00000000004a3b78	add	x8, x8, #0xa00
00000000004a3b7c	add	x8, x8, #0x10
00000000004a3b80	str	x8, [x0], #0x28
00000000004a3b84	mov	w1, #0x1
00000000004a3b88	bl	__ZNSt3__16vectorI10OneValenceNS_9allocatorIS1_EEE7reserveEm
00000000004a3b8c	mov	x0, x19
00000000004a3b90	mov	w1, #0x3
00000000004a3b94	mov	w2, #0x2
00000000004a3b98	mov	w3, #0x0
00000000004a3b9c	mov	w4, #0x0
00000000004a3ba0	bl	__ZN14ParseException10AddValenceEiiii
00000000004a3ba4	mov	x20, x0
00000000004a3ba8	mov	w1, #0x35
00000000004a3bac	mov	w2, #0x0
00000000004a3bb0	mov	w3, #0x0
00000000004a3bb4	mov	w4, #-0x1
00000000004a3bb8	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a3bbc	mov	x0, x20
00000000004a3bc0	mov	w1, #0x35
00000000004a3bc4	mov	w2, #0x0
00000000004a3bc8	mov	w3, #0x0
00000000004a3bcc	mov	w4, #0x0
00000000004a3bd0	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a3bd4	mov	x0, x20
00000000004a3bd8	mov	w1, #0x35
00000000004a3bdc	mov	w2, #0x0
00000000004a3be0	mov	w3, #0x0
00000000004a3be4	mov	w4, #0x0
00000000004a3be8	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a3bec	mov	x0, x20
00000000004a3bf0	mov	w1, #0x0
00000000004a3bf4	mov	w2, #0x1
00000000004a3bf8	mov	w3, #0x1
00000000004a3bfc	mov	w4, #0x1
00000000004a3c00	bl	__ZN10OneValence7AddBondEiiia
00000000004a3c04	mov	x0, x20
00000000004a3c08	mov	w1, #0x0
00000000004a3c0c	mov	w2, #0x2
00000000004a3c10	mov	w3, #0x1
00000000004a3c14	mov	w4, #0x1
00000000004a3c18	bl	__ZN10OneValence7AddBondEiiia
00000000004a3c1c	mov	x0, x19
00000000004a3c20	ldp	x29, x30, [sp, #0x10]
00000000004a3c24	ldp	x20, x19, [sp], #0x20
00000000004a3c28	ret
00000000004a3c2c	b	0x4a3c30
00000000004a3c30	mov	x20, x0
00000000004a3c34	mov	x0, x19
00000000004a3c38	bl	__ZN14ParseExceptionD2Ev
00000000004a3c3c	mov	x0, x20
00000000004a3c40	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PE_Triiodide::~PE_Triiodide()`

- **符号原名**：`__ZN12PE_TriiodideD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004a6b44	stp	x29, x30, [sp, #-0x10]!
00000000004a6b48	mov	x29, sp
00000000004a6b4c	bl	__ZN14ParseExceptionD2Ev
00000000004a6b50	ldp	x29, x30, [sp], #0x10
00000000004a6b54	b	0x5759a4 ; symbol stub for: __ZdlPv
```


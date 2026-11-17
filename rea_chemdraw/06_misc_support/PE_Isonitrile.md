# 类反汇编规范：`PE_Isonitrile`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `PE_Isonitrile::PE_Isonitrile()` | 54 | Complex |
| `PE_Isonitrile::PE_Isonitrile()` | 1 | Trivial/Inline |
| `PE_Isonitrile::~PE_Isonitrile()` | 1 | Trivial/Inline |
| `PE_Isonitrile::~PE_Isonitrile()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `PE_Isonitrile::PE_Isonitrile()`

- **符号原名**：`__ZN13PE_IsonitrileC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：54 行

```asm
00000000004a358c	stp	x20, x19, [sp, #-0x20]!
00000000004a3590	stp	x29, x30, [sp, #0x10]
00000000004a3594	add	x29, sp, #0x10
00000000004a3598	mov	x19, x0
00000000004a359c	adrp	x1, 401 ; 0x634000
00000000004a35a0	add	x1, x1, #0x109 ; literal pool for: "NC"
00000000004a35a4	mov	w2, #0x1
00000000004a35a8	bl	__ZN14ParseExceptionC2EPKcb
00000000004a35ac	adrp	x8, 520 ; 0x6ab000
00000000004a35b0	add	x8, x8, #0x708
00000000004a35b4	add	x8, x8, #0x10
00000000004a35b8	str	x8, [x0], #0x28
00000000004a35bc	mov	w1, #0x1
00000000004a35c0	bl	__ZNSt3__16vectorI10OneValenceNS_9allocatorIS1_EEE7reserveEm
00000000004a35c4	mov	x0, x19
00000000004a35c8	mov	w1, #0x2
00000000004a35cc	mov	w2, #0x2
00000000004a35d0	mov	w3, #0x0
00000000004a35d4	mov	w4, #0x0
00000000004a35d8	bl	__ZN14ParseException10AddValenceEiiii
00000000004a35dc	mov	x20, x0
00000000004a35e0	mov	w1, #0x7
00000000004a35e4	mov	w2, #0x0
00000000004a35e8	mov	w3, #0x0
00000000004a35ec	mov	w4, #0x1
00000000004a35f0	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a35f4	mov	x0, x20
00000000004a35f8	mov	w1, #0x6
00000000004a35fc	mov	w2, #0x0
00000000004a3600	mov	w3, #0x0
00000000004a3604	mov	w4, #-0x1
00000000004a3608	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a360c	mov	x0, x20
00000000004a3610	mov	w1, #0x0
00000000004a3614	mov	w2, #-0x1
00000000004a3618	mov	w3, #0x1
00000000004a361c	mov	w4, #0x1
00000000004a3620	bl	__ZN10OneValence7AddBondEiiia
00000000004a3624	mov	x0, x20
00000000004a3628	mov	w1, #0x0
00000000004a362c	mov	w2, #0x1
00000000004a3630	mov	w3, #0x3
00000000004a3634	mov	w4, #0x0
00000000004a3638	bl	__ZN10OneValence7AddBondEiiia
00000000004a363c	mov	x0, x19
00000000004a3640	ldp	x29, x30, [sp, #0x10]
00000000004a3644	ldp	x20, x19, [sp], #0x20
00000000004a3648	ret
00000000004a364c	b	0x4a3650
00000000004a3650	mov	x20, x0
00000000004a3654	mov	x0, x19
00000000004a3658	bl	__ZN14ParseExceptionD2Ev
00000000004a365c	mov	x0, x20
00000000004a3660	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PE_Isonitrile::~PE_Isonitrile()`

- **符号原名**：`__ZN13PE_IsonitrileD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004a6ae0	stp	x29, x30, [sp, #-0x10]!
00000000004a6ae4	mov	x29, sp
00000000004a6ae8	bl	__ZN14ParseExceptionD2Ev
00000000004a6aec	ldp	x29, x30, [sp], #0x10
00000000004a6af0	b	0x5759a4 ; symbol stub for: __ZdlPv
```


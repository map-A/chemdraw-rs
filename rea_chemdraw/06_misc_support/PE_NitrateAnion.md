# 类反汇编规范：`PE_NitrateAnion`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `PE_NitrateAnion::PE_NitrateAnion()` | 72 | Complex |
| `PE_NitrateAnion::PE_NitrateAnion()` | 1 | Trivial/Inline |
| `PE_NitrateAnion::~PE_NitrateAnion()` | 1 | Trivial/Inline |
| `PE_NitrateAnion::~PE_NitrateAnion()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `PE_NitrateAnion::PE_NitrateAnion()`

- **符号原名**：`__ZN15PE_NitrateAnionC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：72 行

```asm
00000000004a3464	stp	x20, x19, [sp, #-0x20]!
00000000004a3468	stp	x29, x30, [sp, #0x10]
00000000004a346c	add	x29, sp, #0x10
00000000004a3470	mov	x19, x0
00000000004a3474	adrp	x1, 402 ; 0x635000
00000000004a3478	add	x1, x1, #0x63a ; literal pool for: "NO3-"
00000000004a347c	mov	w2, #0x1
00000000004a3480	bl	__ZN14ParseExceptionC2EPKcb
00000000004a3484	adrp	x8, 520 ; 0x6ab000
00000000004a3488	add	x8, x8, #0x670
00000000004a348c	add	x8, x8, #0x10
00000000004a3490	str	x8, [x0], #0x28
00000000004a3494	mov	w1, #0x1
00000000004a3498	bl	__ZNSt3__16vectorI10OneValenceNS_9allocatorIS1_EEE7reserveEm
00000000004a349c	mov	x0, x19
00000000004a34a0	mov	w1, #0x3
00000000004a34a4	mov	w2, #0x2
00000000004a34a8	mov	w3, #0x0
00000000004a34ac	mov	w4, #0x0
00000000004a34b0	bl	__ZN14ParseException10AddValenceEiiii
00000000004a34b4	mov	x20, x0
00000000004a34b8	mov	w1, #0x7
00000000004a34bc	mov	w2, #0x0
00000000004a34c0	mov	w3, #0x0
00000000004a34c4	mov	w4, #0x1
00000000004a34c8	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a34cc	mov	x0, x20
00000000004a34d0	mov	w1, #0x8
00000000004a34d4	mov	w2, #0x0
00000000004a34d8	mov	w3, #0x0
00000000004a34dc	mov	w4, #-0x1
00000000004a34e0	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a34e4	mov	x0, x20
00000000004a34e8	mov	w1, #0x8
00000000004a34ec	mov	w2, #0x0
00000000004a34f0	mov	w3, #0x0
00000000004a34f4	mov	w4, #-0x1
00000000004a34f8	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a34fc	mov	x0, x20
00000000004a3500	mov	w1, #0x8
00000000004a3504	mov	w2, #0x0
00000000004a3508	mov	w3, #0x0
00000000004a350c	mov	w4, #0x0
00000000004a3510	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a3514	mov	x0, x20
00000000004a3518	mov	w1, #0x0
00000000004a351c	mov	w2, #0x1
00000000004a3520	mov	w3, #0x1
00000000004a3524	mov	w4, #0x1
00000000004a3528	bl	__ZN10OneValence7AddBondEiiia
00000000004a352c	mov	x0, x20
00000000004a3530	mov	w1, #0x0
00000000004a3534	mov	w2, #0x2
00000000004a3538	mov	w3, #0x1
00000000004a353c	mov	w4, #0x1
00000000004a3540	bl	__ZN10OneValence7AddBondEiiia
00000000004a3544	mov	x0, x20
00000000004a3548	mov	w1, #0x0
00000000004a354c	mov	w2, #0x3
00000000004a3550	mov	w3, #0x2
00000000004a3554	mov	w4, #0x1
00000000004a3558	bl	__ZN10OneValence7AddBondEiiia
00000000004a355c	mov	x0, x19
00000000004a3560	ldp	x29, x30, [sp, #0x10]
00000000004a3564	ldp	x20, x19, [sp], #0x20
00000000004a3568	ret
00000000004a356c	b	0x4a3570
00000000004a3570	mov	x20, x0
00000000004a3574	mov	x0, x19
00000000004a3578	bl	__ZN14ParseExceptionD2Ev
00000000004a357c	mov	x0, x20
00000000004a3580	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PE_NitrateAnion::~PE_NitrateAnion()`

- **符号原名**：`__ZN15PE_NitrateAnionD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004a6acc	stp	x29, x30, [sp, #-0x10]!
00000000004a6ad0	mov	x29, sp
00000000004a6ad4	bl	__ZN14ParseExceptionD2Ev
00000000004a6ad8	ldp	x29, x30, [sp], #0x10
00000000004a6adc	b	0x5759a4 ; symbol stub for: __ZdlPv
```


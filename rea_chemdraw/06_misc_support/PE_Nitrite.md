# 类反汇编规范：`PE_Nitrite`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `PE_Nitrite::PE_Nitrite()` | 60 | Complex |
| `PE_Nitrite::PE_Nitrite()` | 1 | Trivial/Inline |
| `PE_Nitrite::~PE_Nitrite()` | 1 | Trivial/Inline |
| `PE_Nitrite::~PE_Nitrite()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `PE_Nitrite::PE_Nitrite()`

- **符号原名**：`__ZN10PE_NitriteC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：60 行

```asm
00000000004a322c	stp	x20, x19, [sp, #-0x20]!
00000000004a3230	stp	x29, x30, [sp, #0x10]
00000000004a3234	add	x29, sp, #0x10
00000000004a3238	mov	x19, x0
00000000004a323c	adrp	x1, 402 ; 0x635000
00000000004a3240	add	x1, x1, #0x631 ; literal pool for: "NO2-"
00000000004a3244	mov	w2, #0x1
00000000004a3248	bl	__ZN14ParseExceptionC2EPKcb
00000000004a324c	adrp	x8, 520 ; 0x6ab000
00000000004a3250	add	x8, x8, #0x540
00000000004a3254	add	x8, x8, #0x10
00000000004a3258	str	x8, [x0], #0x28
00000000004a325c	mov	w1, #0x1
00000000004a3260	bl	__ZNSt3__16vectorI10OneValenceNS_9allocatorIS1_EEE7reserveEm
00000000004a3264	mov	x0, x19
00000000004a3268	mov	w1, #0x3
00000000004a326c	mov	w2, #0x2
00000000004a3270	mov	w3, #0x0
00000000004a3274	mov	w4, #0x0
00000000004a3278	bl	__ZN14ParseException10AddValenceEiiii
00000000004a327c	mov	x20, x0
00000000004a3280	mov	w1, #0x7
00000000004a3284	mov	w2, #0x0
00000000004a3288	mov	w3, #0x0
00000000004a328c	mov	w4, #0x0
00000000004a3290	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a3294	mov	x0, x20
00000000004a3298	mov	w1, #0x8
00000000004a329c	mov	w2, #0x0
00000000004a32a0	mov	w3, #0x0
00000000004a32a4	mov	w4, #-0x1
00000000004a32a8	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a32ac	mov	x0, x20
00000000004a32b0	mov	w1, #0x8
00000000004a32b4	mov	w2, #0x0
00000000004a32b8	mov	w3, #0x0
00000000004a32bc	mov	w4, #0x0
00000000004a32c0	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a32c4	mov	x0, x20
00000000004a32c8	mov	w1, #0x0
00000000004a32cc	mov	w2, #0x1
00000000004a32d0	mov	w3, #0x1
00000000004a32d4	mov	w4, #0x1
00000000004a32d8	bl	__ZN10OneValence7AddBondEiiia
00000000004a32dc	mov	x0, x20
00000000004a32e0	mov	w1, #0x0
00000000004a32e4	mov	w2, #0x2
00000000004a32e8	mov	w3, #0x2
00000000004a32ec	mov	w4, #0x1
00000000004a32f0	bl	__ZN10OneValence7AddBondEiiia
00000000004a32f4	mov	x0, x19
00000000004a32f8	ldp	x29, x30, [sp, #0x10]
00000000004a32fc	ldp	x20, x19, [sp], #0x20
00000000004a3300	ret
00000000004a3304	b	0x4a3308
00000000004a3308	mov	x20, x0
00000000004a330c	mov	x0, x19
00000000004a3310	bl	__ZN14ParseExceptionD2Ev
00000000004a3314	mov	x0, x20
00000000004a3318	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PE_Nitrite::~PE_Nitrite()`

- **符号原名**：`__ZN10PE_NitriteD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004a6aa4	stp	x29, x30, [sp, #-0x10]!
00000000004a6aa8	mov	x29, sp
00000000004a6aac	bl	__ZN14ParseExceptionD2Ev
00000000004a6ab0	ldp	x29, x30, [sp], #0x10
00000000004a6ab4	b	0x5759a4 ; symbol stub for: __ZdlPv
```


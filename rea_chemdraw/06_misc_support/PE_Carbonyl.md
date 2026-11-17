# 类反汇编规范：`PE_Carbonyl`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `PE_Carbonyl::PE_Carbonyl()` | 116 | Complex |
| `PE_Carbonyl::PE_Carbonyl()` | 1 | Trivial/Inline |
| `PE_Carbonyl::~PE_Carbonyl()` | 1 | Trivial/Inline |
| `PE_Carbonyl::~PE_Carbonyl()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `PE_Carbonyl::PE_Carbonyl()`

- **符号原名**：`__ZN11PE_CarbonylC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：116 行

```asm
00000000004a424c	stp	x20, x19, [sp, #-0x20]!
00000000004a4250	stp	x29, x30, [sp, #0x10]
00000000004a4254	add	x29, sp, #0x10
00000000004a4258	mov	x19, x0
00000000004a425c	adrp	x1, 392 ; 0x62c000
00000000004a4260	add	x1, x1, #0x5e1 ; literal pool for: "CO"
00000000004a4264	mov	w2, #0x0
00000000004a4268	bl	__ZN14ParseExceptionC2EPKcb
00000000004a426c	adrp	x8, 519 ; 0x6ab000
00000000004a4270	add	x8, x8, #0xe28
00000000004a4274	add	x8, x8, #0x10
00000000004a4278	str	x8, [x0], #0x28
00000000004a427c	mov	w1, #0x3
00000000004a4280	bl	__ZNSt3__16vectorI10OneValenceNS_9allocatorIS1_EEE7reserveEm
00000000004a4284	mov	x0, x19
00000000004a4288	mov	w1, #0x2
00000000004a428c	mov	w2, #0x1
00000000004a4290	mov	w3, #0x0
00000000004a4294	mov	w4, #0x0
00000000004a4298	bl	__ZN14ParseException10AddValenceEiiii
00000000004a429c	mov	x20, x0
00000000004a42a0	mov	w1, #0x6
00000000004a42a4	mov	w2, #0x0
00000000004a42a8	mov	w3, #0x0
00000000004a42ac	mov	w4, #-0x1
00000000004a42b0	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a42b4	mov	x0, x20
00000000004a42b8	mov	w1, #0x8
00000000004a42bc	mov	w2, #0x0
00000000004a42c0	mov	w3, #0x0
00000000004a42c4	mov	w4, #0x1
00000000004a42c8	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a42cc	mov	x0, x20
00000000004a42d0	mov	w1, #0x0
00000000004a42d4	mov	w2, #0x1
00000000004a42d8	mov	w3, #0x3
00000000004a42dc	mov	w4, #0x0
00000000004a42e0	bl	__ZN10OneValence7AddBondEiiia
00000000004a42e4	mov	x0, x19
00000000004a42e8	mov	w1, #0x2
00000000004a42ec	mov	w2, #0x2
00000000004a42f0	mov	w3, #0x0
00000000004a42f4	mov	w4, #0x0
00000000004a42f8	bl	__ZN14ParseException10AddValenceEiiii
00000000004a42fc	mov	x20, x0
00000000004a4300	mov	w1, #0x6
00000000004a4304	mov	w2, #0x0
00000000004a4308	mov	w3, #0x0
00000000004a430c	mov	w4, #0x0
00000000004a4310	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a4314	mov	x0, x20
00000000004a4318	mov	w1, #0x8
00000000004a431c	mov	w2, #0x0
00000000004a4320	mov	w3, #0x0
00000000004a4324	mov	w4, #0x0
00000000004a4328	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a432c	mov	x0, x20
00000000004a4330	mov	w1, #0x0
00000000004a4334	mov	w2, #-0x1
00000000004a4338	mov	w3, #0x1
00000000004a433c	mov	w4, #0xc
00000000004a4340	bl	__ZN10OneValence7AddBondEiiia
00000000004a4344	mov	x0, x20
00000000004a4348	mov	w1, #0x0
00000000004a434c	mov	w2, #0x1
00000000004a4350	mov	w3, #0x2
00000000004a4354	mov	w4, #0x0
00000000004a4358	bl	__ZN10OneValence7AddBondEiiia
00000000004a435c	mov	x0, x19
00000000004a4360	mov	w1, #0x2
00000000004a4364	mov	w2, #0x3
00000000004a4368	mov	w3, #0x0
00000000004a436c	mov	w4, #0x0
00000000004a4370	bl	__ZN14ParseException10AddValenceEiiii
00000000004a4374	mov	x20, x0
00000000004a4378	mov	w1, #0x6
00000000004a437c	mov	w2, #0x0
00000000004a4380	mov	w3, #0x0
00000000004a4384	mov	w4, #0x0
00000000004a4388	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a438c	mov	x0, x20
00000000004a4390	mov	w1, #0x8
00000000004a4394	mov	w2, #0x0
00000000004a4398	mov	w3, #0x0
00000000004a439c	mov	w4, #0x0
00000000004a43a0	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a43a4	mov	x0, x20
00000000004a43a8	mov	w1, #0x0
00000000004a43ac	mov	w2, #-0x1
00000000004a43b0	mov	w3, #0x1
00000000004a43b4	mov	w4, #0x1
00000000004a43b8	bl	__ZN10OneValence7AddBondEiiia
00000000004a43bc	mov	x0, x20
00000000004a43c0	mov	w1, #0x0
00000000004a43c4	mov	w2, #-0x1
00000000004a43c8	mov	w3, #0x1
00000000004a43cc	mov	w4, #0x1
00000000004a43d0	bl	__ZN10OneValence7AddBondEiiia
00000000004a43d4	mov	x0, x20
00000000004a43d8	mov	w1, #0x0
00000000004a43dc	mov	w2, #0x1
00000000004a43e0	mov	w3, #0x2
00000000004a43e4	mov	w4, #0x0
00000000004a43e8	bl	__ZN10OneValence7AddBondEiiia
00000000004a43ec	mov	x0, x19
00000000004a43f0	ldp	x29, x30, [sp, #0x10]
00000000004a43f4	ldp	x20, x19, [sp], #0x20
00000000004a43f8	ret
00000000004a43fc	b	0x4a4408
00000000004a4400	b	0x4a4408
00000000004a4404	b	0x4a4408
00000000004a4408	mov	x20, x0
00000000004a440c	mov	x0, x19
00000000004a4410	bl	__ZN14ParseExceptionD2Ev
00000000004a4414	mov	x0, x20
00000000004a4418	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PE_Carbonyl::~PE_Carbonyl()`

- **符号原名**：`__ZN11PE_CarbonylD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004a6bd0	stp	x29, x30, [sp, #-0x10]!
00000000004a6bd4	mov	x29, sp
00000000004a6bd8	bl	__ZN14ParseExceptionD2Ev
00000000004a6bdc	ldp	x29, x30, [sp], #0x10
00000000004a6be0	b	0x5759a4 ; symbol stub for: __ZdlPv
```


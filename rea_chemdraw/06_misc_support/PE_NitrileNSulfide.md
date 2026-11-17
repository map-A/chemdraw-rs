# 类反汇编规范：`PE_NitrileNSulfide`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `PE_NitrileNSulfide::PE_NitrileNSulfide()` | 66 | Complex |
| `PE_NitrileNSulfide::PE_NitrileNSulfide()` | 1 | Trivial/Inline |
| `PE_NitrileNSulfide::~PE_NitrileNSulfide()` | 1 | Trivial/Inline |
| `PE_NitrileNSulfide::~PE_NitrileNSulfide()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `PE_NitrileNSulfide::PE_NitrileNSulfide()`

- **符号原名**：`__ZN18PE_NitrileNSulfideC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：66 行

```asm
00000000004a377c	stp	x20, x19, [sp, #-0x20]!
00000000004a3780	stp	x29, x30, [sp, #0x10]
00000000004a3784	add	x29, sp, #0x10
00000000004a3788	mov	x19, x0
00000000004a378c	adrp	x1, 402 ; 0x635000
00000000004a3790	add	x1, x1, #0x643 ; literal pool for: "CNS"
00000000004a3794	mov	w2, #0x1
00000000004a3798	bl	__ZN14ParseExceptionC2EPKcb
00000000004a379c	adrp	x8, 520 ; 0x6ab000
00000000004a37a0	add	x8, x8, #0x838
00000000004a37a4	add	x8, x8, #0x10
00000000004a37a8	str	x8, [x0], #0x28
00000000004a37ac	mov	w1, #0x1
00000000004a37b0	bl	__ZNSt3__16vectorI10OneValenceNS_9allocatorIS1_EEE7reserveEm
00000000004a37b4	mov	x0, x19
00000000004a37b8	mov	w1, #0x3
00000000004a37bc	mov	w2, #0x3
00000000004a37c0	mov	w3, #0x0
00000000004a37c4	mov	w4, #0x0
00000000004a37c8	bl	__ZN14ParseException10AddValenceEiiii
00000000004a37cc	mov	x20, x0
00000000004a37d0	mov	w1, #0x6
00000000004a37d4	mov	w2, #0x0
00000000004a37d8	mov	w3, #0x0
00000000004a37dc	mov	w4, #0x0
00000000004a37e0	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a37e4	mov	x0, x20
00000000004a37e8	mov	w1, #0x7
00000000004a37ec	mov	w2, #0x0
00000000004a37f0	mov	w3, #0x0
00000000004a37f4	mov	w4, #0x1
00000000004a37f8	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a37fc	mov	x0, x20
00000000004a3800	mov	w1, #0x10
00000000004a3804	mov	w2, #0x0
00000000004a3808	mov	w3, #0x0
00000000004a380c	mov	w4, #-0x1
00000000004a3810	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a3814	mov	x0, x20
00000000004a3818	mov	w1, #0x0
00000000004a381c	mov	w2, #-0x1
00000000004a3820	mov	w3, #0x1
00000000004a3824	mov	w4, #0x1
00000000004a3828	bl	__ZN10OneValence7AddBondEiiia
00000000004a382c	mov	x0, x20
00000000004a3830	mov	w1, #0x0
00000000004a3834	mov	w2, #0x1
00000000004a3838	mov	w3, #0x3
00000000004a383c	mov	w4, #0x0
00000000004a3840	bl	__ZN10OneValence7AddBondEiiia
00000000004a3844	mov	x0, x20
00000000004a3848	mov	w1, #0x1
00000000004a384c	mov	w2, #0x2
00000000004a3850	mov	w3, #0x1
00000000004a3854	mov	w4, #0x1
00000000004a3858	bl	__ZN10OneValence7AddBondEiiia
00000000004a385c	mov	x0, x19
00000000004a3860	ldp	x29, x30, [sp, #0x10]
00000000004a3864	ldp	x20, x19, [sp], #0x20
00000000004a3868	ret
00000000004a386c	b	0x4a3870
00000000004a3870	mov	x20, x0
00000000004a3874	mov	x0, x19
00000000004a3878	bl	__ZN14ParseExceptionD2Ev
00000000004a387c	mov	x0, x20
00000000004a3880	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PE_NitrileNSulfide::~PE_NitrileNSulfide()`

- **符号原名**：`__ZN18PE_NitrileNSulfideD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004a6b08	stp	x29, x30, [sp, #-0x10]!
00000000004a6b0c	mov	x29, sp
00000000004a6b10	bl	__ZN14ParseExceptionD2Ev
00000000004a6b14	ldp	x29, x30, [sp], #0x10
00000000004a6b18	b	0x5759a4 ; symbol stub for: __ZdlPv
```


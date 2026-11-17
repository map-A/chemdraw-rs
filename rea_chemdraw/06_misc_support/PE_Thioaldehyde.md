# 类反汇编规范：`PE_Thioaldehyde`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `PE_Thioaldehyde::PE_Thioaldehyde()` | 54 | Complex |
| `PE_Thioaldehyde::PE_Thioaldehyde()` | 1 | Trivial/Inline |
| `PE_Thioaldehyde::~PE_Thioaldehyde()` | 1 | Trivial/Inline |
| `PE_Thioaldehyde::~PE_Thioaldehyde()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `PE_Thioaldehyde::PE_Thioaldehyde()`

- **符号原名**：`__ZN15PE_ThioaldehydeC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：54 行

```asm
00000000004a47f4	stp	x20, x19, [sp, #-0x20]!
00000000004a47f8	stp	x29, x30, [sp, #0x10]
00000000004a47fc	add	x29, sp, #0x10
00000000004a4800	mov	x19, x0
00000000004a4804	adrp	x1, 401 ; 0x635000
00000000004a4808	add	x1, x1, #0x679 ; literal pool for: "CHS"
00000000004a480c	mov	w2, #0x1
00000000004a4810	bl	__ZN14ParseExceptionC2EPKcb
00000000004a4814	adrp	x8, 520 ; 0x6ac000
00000000004a4818	add	x8, x8, #0x88
00000000004a481c	add	x8, x8, #0x10
00000000004a4820	str	x8, [x0], #0x28
00000000004a4824	mov	w1, #0x1
00000000004a4828	bl	__ZNSt3__16vectorI10OneValenceNS_9allocatorIS1_EEE7reserveEm
00000000004a482c	mov	x0, x19
00000000004a4830	mov	w1, #0x2
00000000004a4834	mov	w2, #0x2
00000000004a4838	mov	w3, #0x0
00000000004a483c	mov	w4, #0x0
00000000004a4840	bl	__ZN14ParseException10AddValenceEiiii
00000000004a4844	mov	x20, x0
00000000004a4848	mov	w1, #0x6
00000000004a484c	mov	w2, #0x1
00000000004a4850	mov	w3, #0x0
00000000004a4854	mov	w4, #0x0
00000000004a4858	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a485c	mov	x0, x20
00000000004a4860	mov	w1, #0x10
00000000004a4864	mov	w2, #0x0
00000000004a4868	mov	w3, #0x0
00000000004a486c	mov	w4, #0x0
00000000004a4870	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a4874	mov	x0, x20
00000000004a4878	mov	w1, #0x0
00000000004a487c	mov	w2, #-0x1
00000000004a4880	mov	w3, #0x1
00000000004a4884	mov	w4, #0x1
00000000004a4888	bl	__ZN10OneValence7AddBondEiiia
00000000004a488c	mov	x0, x20
00000000004a4890	mov	w1, #0x0
00000000004a4894	mov	w2, #0x1
00000000004a4898	mov	w3, #0x2
00000000004a489c	mov	w4, #0x0
00000000004a48a0	bl	__ZN10OneValence7AddBondEiiia
00000000004a48a4	mov	x0, x19
00000000004a48a8	ldp	x29, x30, [sp, #0x10]
00000000004a48ac	ldp	x20, x19, [sp], #0x20
00000000004a48b0	ret
00000000004a48b4	b	0x4a48b8
00000000004a48b8	mov	x20, x0
00000000004a48bc	mov	x0, x19
00000000004a48c0	bl	__ZN14ParseExceptionD2Ev
00000000004a48c4	mov	x0, x20
00000000004a48c8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PE_Thioaldehyde::~PE_Thioaldehyde()`

- **符号原名**：`__ZN15PE_ThioaldehydeD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004a6c20	stp	x29, x30, [sp, #-0x10]!
00000000004a6c24	mov	x29, sp
00000000004a6c28	bl	__ZN14ParseExceptionD2Ev
00000000004a6c2c	ldp	x29, x30, [sp], #0x10
00000000004a6c30	b	0x5759a4 ; symbol stub for: __ZdlPv
```


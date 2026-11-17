# 类反汇编规范：`PE_HydrogenPeroxide`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `PE_HydrogenPeroxide::PE_HydrogenPeroxide()` | 48 | Complex |
| `PE_HydrogenPeroxide::PE_HydrogenPeroxide()` | 1 | Trivial/Inline |
| `PE_HydrogenPeroxide::~PE_HydrogenPeroxide()` | 1 | Trivial/Inline |
| `PE_HydrogenPeroxide::~PE_HydrogenPeroxide()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `PE_HydrogenPeroxide::PE_HydrogenPeroxide()`

- **符号原名**：`__ZN19PE_HydrogenPeroxideC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：48 行

```asm
00000000004a3d44	stp	x20, x19, [sp, #-0x20]!
00000000004a3d48	stp	x29, x30, [sp, #0x10]
00000000004a3d4c	add	x29, sp, #0x10
00000000004a3d50	mov	x19, x0
00000000004a3d54	adrp	x1, 402 ; 0x635000
00000000004a3d58	add	x1, x1, #0x657 ; literal pool for: "H2O2"
00000000004a3d5c	mov	w2, #0x1
00000000004a3d60	bl	__ZN14ParseExceptionC2EPKcb
00000000004a3d64	adrp	x8, 520 ; 0x6ab000
00000000004a3d68	add	x8, x8, #0xb30
00000000004a3d6c	add	x8, x8, #0x10
00000000004a3d70	str	x8, [x0], #0x28
00000000004a3d74	mov	w1, #0x1
00000000004a3d78	bl	__ZNSt3__16vectorI10OneValenceNS_9allocatorIS1_EEE7reserveEm
00000000004a3d7c	mov	x0, x19
00000000004a3d80	mov	w1, #0x2
00000000004a3d84	mov	w2, #0x1
00000000004a3d88	mov	w3, #0x0
00000000004a3d8c	mov	w4, #0x0
00000000004a3d90	bl	__ZN14ParseException10AddValenceEiiii
00000000004a3d94	mov	x20, x0
00000000004a3d98	mov	w1, #0x8
00000000004a3d9c	mov	w2, #0x1
00000000004a3da0	mov	w3, #0x0
00000000004a3da4	mov	w4, #0x0
00000000004a3da8	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a3dac	mov	x0, x20
00000000004a3db0	mov	w1, #0x8
00000000004a3db4	mov	w2, #0x1
00000000004a3db8	mov	w3, #0x0
00000000004a3dbc	mov	w4, #0x0
00000000004a3dc0	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a3dc4	mov	x0, x20
00000000004a3dc8	mov	w1, #0x0
00000000004a3dcc	mov	w2, #0x1
00000000004a3dd0	mov	w3, #0x1
00000000004a3dd4	mov	w4, #0x1
00000000004a3dd8	bl	__ZN10OneValence7AddBondEiiia
00000000004a3ddc	mov	x0, x19
00000000004a3de0	ldp	x29, x30, [sp, #0x10]
00000000004a3de4	ldp	x20, x19, [sp], #0x20
00000000004a3de8	ret
00000000004a3dec	b	0x4a3df0
00000000004a3df0	mov	x20, x0
00000000004a3df4	mov	x0, x19
00000000004a3df8	bl	__ZN14ParseExceptionD2Ev
00000000004a3dfc	mov	x0, x20
00000000004a3e00	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PE_HydrogenPeroxide::~PE_HydrogenPeroxide()`

- **符号原名**：`__ZN19PE_HydrogenPeroxideD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004a6b6c	stp	x29, x30, [sp, #-0x10]!
00000000004a6b70	mov	x29, sp
00000000004a6b74	bl	__ZN14ParseExceptionD2Ev
00000000004a6b78	ldp	x29, x30, [sp], #0x10
00000000004a6b7c	b	0x5759a4 ; symbol stub for: __ZdlPv
```


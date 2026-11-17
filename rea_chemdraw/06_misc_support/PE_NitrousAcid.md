# 类反汇编规范：`PE_NitrousAcid`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `PE_NitrousAcid::PE_NitrousAcid()` | 60 | Complex |
| `PE_NitrousAcid::PE_NitrousAcid()` | 1 | Trivial/Inline |
| `PE_NitrousAcid::~PE_NitrousAcid()` | 1 | Trivial/Inline |
| `PE_NitrousAcid::~PE_NitrousAcid()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `PE_NitrousAcid::PE_NitrousAcid()`

- **符号原名**：`__ZN14PE_NitrousAcidC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：60 行

```asm
00000000004a3f34	stp	x20, x19, [sp, #-0x20]!
00000000004a3f38	stp	x29, x30, [sp, #0x10]
00000000004a3f3c	add	x29, sp, #0x10
00000000004a3f40	mov	x19, x0
00000000004a3f44	adrp	x1, 402 ; 0x635000
00000000004a3f48	add	x1, x1, #0x661 ; literal pool for: "HNO2"
00000000004a3f4c	mov	w2, #0x1
00000000004a3f50	bl	__ZN14ParseExceptionC2EPKcb
00000000004a3f54	adrp	x8, 520 ; 0x6ab000
00000000004a3f58	add	x8, x8, #0xc60
00000000004a3f5c	add	x8, x8, #0x10
00000000004a3f60	str	x8, [x0], #0x28
00000000004a3f64	mov	w1, #0x1
00000000004a3f68	bl	__ZNSt3__16vectorI10OneValenceNS_9allocatorIS1_EEE7reserveEm
00000000004a3f6c	mov	x0, x19
00000000004a3f70	mov	w1, #0x2
00000000004a3f74	mov	w2, #0x1
00000000004a3f78	mov	w3, #0x0
00000000004a3f7c	mov	w4, #0x0
00000000004a3f80	bl	__ZN14ParseException10AddValenceEiiii
00000000004a3f84	mov	x20, x0
00000000004a3f88	mov	w1, #0x7
00000000004a3f8c	mov	w2, #0x0
00000000004a3f90	mov	w3, #0x0
00000000004a3f94	mov	w4, #0x0
00000000004a3f98	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a3f9c	mov	x0, x20
00000000004a3fa0	mov	w1, #0x8
00000000004a3fa4	mov	w2, #0x1
00000000004a3fa8	mov	w3, #0x0
00000000004a3fac	mov	w4, #0x0
00000000004a3fb0	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a3fb4	mov	x0, x20
00000000004a3fb8	mov	w1, #0x8
00000000004a3fbc	mov	w2, #0x0
00000000004a3fc0	mov	w3, #0x0
00000000004a3fc4	mov	w4, #0x0
00000000004a3fc8	bl	__ZN10OneValence7AddAtomEN2cs13ElementNumberEiii
00000000004a3fcc	mov	x0, x20
00000000004a3fd0	mov	w1, #0x0
00000000004a3fd4	mov	w2, #0x1
00000000004a3fd8	mov	w3, #0x1
00000000004a3fdc	mov	w4, #0x1
00000000004a3fe0	bl	__ZN10OneValence7AddBondEiiia
00000000004a3fe4	mov	x0, x20
00000000004a3fe8	mov	w1, #0x0
00000000004a3fec	mov	w2, #0x2
00000000004a3ff0	mov	w3, #0x2
00000000004a3ff4	mov	w4, #0x1
00000000004a3ff8	bl	__ZN10OneValence7AddBondEiiia
00000000004a3ffc	mov	x0, x19
00000000004a4000	ldp	x29, x30, [sp, #0x10]
00000000004a4004	ldp	x20, x19, [sp], #0x20
00000000004a4008	ret
00000000004a400c	b	0x4a4010
00000000004a4010	mov	x20, x0
00000000004a4014	mov	x0, x19
00000000004a4018	bl	__ZN14ParseExceptionD2Ev
00000000004a401c	mov	x0, x20
00000000004a4020	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PE_NitrousAcid::~PE_NitrousAcid()`

- **符号原名**：`__ZN14PE_NitrousAcidD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004a6b94	stp	x29, x30, [sp, #-0x10]!
00000000004a6b98	mov	x29, sp
00000000004a6b9c	bl	__ZN14ParseExceptionD2Ev
00000000004a6ba0	ldp	x29, x30, [sp], #0x10
00000000004a6ba4	b	0x5759a4 ; symbol stub for: __ZdlPv
```


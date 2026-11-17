# 类反汇编规范：`CdxMol_Wrapper`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase/CoreChemistry`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CdxMol_Wrapper::~CdxMol_Wrapper()` | 10 | Medium |
| `CdxMol_Wrapper::Release()` | 18 | Medium |
| `CdxMol_Wrapper::~CdxMol_Wrapper()` | 10 | Medium |
| `CdxMol_Wrapper::Release()` | 18 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CdxMol_Wrapper::Release()`

- **符号原名**：`__ZN14CdxMol_Wrapper7ReleaseEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
0000000000479c78	stp	x20, x19, [sp, #-0x20]!
0000000000479c7c	stp	x29, x30, [sp, #0x10]
0000000000479c80	add	x29, sp, #0x10
0000000000479c84	mov	x19, x0
0000000000479c88	ldrb	w8, [x0, #0x99]
0000000000479c8c	cbz	w8, 0x479c9c
0000000000479c90	mov	x0, x19
0000000000479c94	mov	w1, #0x0
0000000000479c98	bl	0x574720 ; symbol stub for: __ZN6CdxMol18TakeOwnershipOfCdxEb
0000000000479c9c	ldrb	w8, [x19, #0x98]
0000000000479ca0	cbz	w8, 0x479cb0
0000000000479ca4	mov	x0, x19
0000000000479ca8	mov	w1, #0x0
0000000000479cac	bl	0x57472c ; symbol stub for: __ZN6CdxMol18TakeOwnershipOfMolEb
0000000000479cb0	strh	wzr, [x19, #0x98]
0000000000479cb4	ldp	x29, x30, [sp, #0x10]
0000000000479cb8	ldp	x20, x19, [sp], #0x20
0000000000479cbc	ret
```

### `CdxMol_Wrapper::Release()`

- **符号原名**：`__ZN14CdxMol_Wrapper7ReleaseEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
0000000000309688	stp	x20, x19, [sp, #-0x20]!
000000000030968c	stp	x29, x30, [sp, #0x10]
0000000000309690	add	x29, sp, #0x10
0000000000309694	mov	x19, x0
0000000000309698	ldrb	w8, [x0, #0x99]
000000000030969c	cbz	w8, 0x3096ac
00000000003096a0	mov	x0, x19
00000000003096a4	mov	w1, #0x0
00000000003096a8	bl	__ZN6CdxMol18TakeOwnershipOfCdxEb
00000000003096ac	ldrb	w8, [x19, #0x98]
00000000003096b0	cbz	w8, 0x3096c0
00000000003096b4	mov	x0, x19
00000000003096b8	mov	w1, #0x0
00000000003096bc	bl	__ZN6CdxMol18TakeOwnershipOfMolEb
00000000003096c0	strh	wzr, [x19, #0x98]
00000000003096c4	ldp	x29, x30, [sp, #0x10]
00000000003096c8	ldp	x20, x19, [sp], #0x20
00000000003096cc	ret
```

### `CdxMol_Wrapper::~CdxMol_Wrapper()`

- **符号原名**：`__ZN14CdxMol_WrapperD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
0000000000479c50	stp	x20, x19, [sp, #-0x20]!
0000000000479c54	stp	x29, x30, [sp, #0x10]
0000000000479c58	add	x29, sp, #0x10
0000000000479c5c	mov	x19, x0
0000000000479c60	bl	__ZN14CdxMol_Wrapper7ReleaseEv
0000000000479c64	mov	x0, x19
0000000000479c68	ldp	x29, x30, [sp, #0x10]
0000000000479c6c	ldp	x20, x19, [sp], #0x20
0000000000479c70	b	0x574750 ; symbol stub for: __ZN6CdxMolD1Ev
0000000000479c74	bl	___clang_call_terminate
```

### `CdxMol_Wrapper::~CdxMol_Wrapper()`

- **符号原名**：`__ZN14CdxMol_WrapperD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
0000000000309660	stp	x20, x19, [sp, #-0x20]!
0000000000309664	stp	x29, x30, [sp, #0x10]
0000000000309668	add	x29, sp, #0x10
000000000030966c	mov	x19, x0
0000000000309670	bl	__ZN14CdxMol_Wrapper7ReleaseEv
0000000000309674	mov	x0, x19
0000000000309678	ldp	x29, x30, [sp, #0x10]
000000000030967c	ldp	x20, x19, [sp], #0x20
0000000000309680	b	__ZN6CdxMolD1Ev
0000000000309684	bl	___clang_call_terminate
```


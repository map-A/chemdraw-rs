# 类反汇编规范：`Target_Mol`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `Target_Mol::UseMol_Target(ccMoleculeOrReaction const&, bool, ccSearchOptions const&, bool, bool, unsigned short, bool)` | 52 | Complex |
| `Target_Mol::~Target_Mol()` | 1 | Trivial/Inline |
| `Target_Mol::~Target_Mol()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `Target_Mol::UseMol_Target(ccMoleculeOrReaction const&, bool, ccSearchOptions const&, bool, bool, unsigned short, bool)`

- **符号原名**：`__ZN10Target_Mol13UseMol_TargetERK20ccMoleculeOrReactionbRK15ccSearchOptionsbbtb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：52 行

```asm
00000000006062a4	stp	x28, x27, [sp, #-0x60]!
00000000006062a8	stp	x26, x25, [sp, #0x10]
00000000006062ac	stp	x24, x23, [sp, #0x20]
00000000006062b0	stp	x22, x21, [sp, #0x30]
00000000006062b4	stp	x20, x19, [sp, #0x40]
00000000006062b8	stp	x29, x30, [sp, #0x50]
00000000006062bc	add	x29, sp, #0x50
00000000006062c0	mov	x19, x7
00000000006062c4	mov	x23, x6
00000000006062c8	mov	x20, x5
00000000006062cc	mov	x21, x4
00000000006062d0	mov	x22, x3
00000000006062d4	mov	x25, x2
00000000006062d8	mov	x26, x1
00000000006062dc	mov	x24, x0
00000000006062e0	ldr	x0, [x0, #0x118]
00000000006062e4	cbz	x0, 0x6062f4
00000000006062e8	ldr	x8, [x0]
00000000006062ec	ldr	x8, [x8, #0x220]
00000000006062f0	blr	x8
00000000006062f4	str	xzr, [x24, #0x118]
00000000006062f8	mov	w0, #0x4b0
00000000006062fc	bl	0x889298 ; symbol stub for: __Znwm
0000000000606300	mov	x27, x0
0000000000606304	bl	__ZN11ccMolSourceC2Ev
0000000000606308	str	x27, [x24, #0x118]
000000000060630c	mov	x0, x27
0000000000606310	mov	x1, x26
0000000000606314	mov	x2, x25
0000000000606318	mov	x3, x22
000000000060631c	mov	x4, x21
0000000000606320	mov	x5, x23
0000000000606324	bl	__ZN11ccMolSource6UseMolERK20ccMoleculeOrReactionbRK15ccSearchOptionsbt
0000000000606328	mov	x0, x24
000000000060632c	mov	x1, x22
0000000000606330	mov	x2, x21
0000000000606334	mov	x3, x20
0000000000606338	mov	x4, x19
000000000060633c	bl	__ZN13Target_Common25InitializeAfterGainTargetERK15ccSearchOptionsbbb
0000000000606340	mov	w0, #0x1
0000000000606344	ldp	x29, x30, [sp, #0x50]
0000000000606348	ldp	x20, x19, [sp, #0x40]
000000000060634c	ldp	x22, x21, [sp, #0x30]
0000000000606350	ldp	x24, x23, [sp, #0x20]
0000000000606354	ldp	x26, x25, [sp, #0x10]
0000000000606358	ldp	x28, x27, [sp], #0x60
000000000060635c	ret
0000000000606360	mov	x19, x0
0000000000606364	mov	x0, x27
0000000000606368	bl	0x889280 ; symbol stub for: __ZdlPv
000000000060636c	mov	x0, x19
0000000000606370	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Target_Mol::~Target_Mol()`

- **符号原名**：`__ZN10Target_MolD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000608c00	stp	x29, x30, [sp, #-0x10]!
0000000000608c04	mov	x29, sp
0000000000608c08	bl	__ZN13Target_CommonD2Ev
0000000000608c0c	ldp	x29, x30, [sp], #0x10
0000000000608c10	b	0x889280 ; symbol stub for: __ZdlPv
```


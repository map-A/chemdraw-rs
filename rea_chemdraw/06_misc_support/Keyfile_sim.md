# 类反汇编规范：`Keyfile_sim`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：9

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `Keyfile_sim::Keyfile_sim()` | 19 | Medium |
| `Keyfile_sim::Keyfile_sim()` | 1 | Trivial/Inline |
| `Keyfile_sim::MakeDefaultSimilarityScreen(ccMoleculeOrReaction const&, unsigned int)` | 53 | Complex |
| `Keyfile_sim::~Keyfile_sim()` | 1 | Trivial/Inline |
| `Keyfile_sim::~Keyfile_sim()` | 5 | Medium |
| `Keyfile_sim::GetFileType_mdbf() const` | 2 | Trivial/Inline |
| `Keyfile_sim::GetExt_mdbf() const` | 3 | Trivial/Inline |
| `Keyfile_sim::IsDirectAccessFile() const` | 2 | Trivial/Inline |
| `Keyfile_sim::ABC()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `Keyfile_sim::MakeDefaultSimilarityScreen(ccMoleculeOrReaction const&, unsigned int)`

- **符号原名**：`__ZN11Keyfile_sim27MakeDefaultSimilarityScreenERK20ccMoleculeOrReactionj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：53 行

```asm
00000000005ee9f0	sub	sp, sp, #0xc0
00000000005ee9f4	stp	x22, x21, [sp, #0x90]
00000000005ee9f8	stp	x20, x19, [sp, #0xa0]
00000000005ee9fc	stp	x29, x30, [sp, #0xb0]
00000000005eea00	add	x29, sp, #0xb0
00000000005eea04	mov	x20, x1
00000000005eea08	mov	x21, x0
00000000005eea0c	mov	x19, x8
00000000005eea10	sub	x0, x29, #0x40
00000000005eea14	mov	w1, #0x1
00000000005eea18	bl	__ZN15ccSearchOptionsC2Eb
00000000005eea1c	ldur	w8, [x29, #-0x40]
00000000005eea20	orr	w8, w8, #0x2
00000000005eea24	stur	w8, [x29, #-0x40]
00000000005eea28	mov	x0, sp
00000000005eea2c	mov	w1, #0x4
00000000005eea30	mov	w2, #0x0
00000000005eea34	mov	w3, #0x0
00000000005eea38	mov	w4, #-0x1
00000000005eea3c	mov	w5, #0x0
00000000005eea40	bl	__ZN16ScreenParametersC1E11mstFileTypetiij
00000000005eea44	add	x0, sp, #0x50
00000000005eea48	mov	x3, sp
00000000005eea4c	sub	x4, x29, #0x40
00000000005eea50	mov	x1, x21
00000000005eea54	mov	w2, #0x0
00000000005eea58	mov	x5, x20
00000000005eea5c	mov	x6, #0x0
00000000005eea60	mov	x7, #0x0
00000000005eea64	bl	__ZN8ccScreenC1ERK20ccMoleculeOrReactionNS_9QueryFlagERK16ScreenParametersRK15ccSearchOptionsNS_11ScreenFlagsEP10ScreenStatP9csTimeout
00000000005eea68	mov	x0, sp
00000000005eea6c	bl	__ZN16ScreenParametersD1Ev
00000000005eea70	add	x0, sp, #0x50
00000000005eea74	bl	__ZNK8ccScreen9GetBitsetEv
00000000005eea78	mov	x1, x0
00000000005eea7c	mov	x0, x19
00000000005eea80	bl	__ZN5ccSetC1ERKS_
00000000005eea84	add	x0, sp, #0x50
00000000005eea88	bl	__ZN8ccScreenD1Ev
00000000005eea8c	ldp	x29, x30, [sp, #0xb0]
00000000005eea90	ldp	x20, x19, [sp, #0xa0]
00000000005eea94	ldp	x22, x21, [sp, #0x90]
00000000005eea98	add	sp, sp, #0xc0
00000000005eea9c	ret
00000000005eeaa0	mov	x19, x0
00000000005eeaa4	mov	x0, sp
00000000005eeaa8	bl	__ZN16ScreenParametersD1Ev
00000000005eeaac	b	0x5eeabc
00000000005eeab0	mov	x19, x0
00000000005eeab4	add	x0, sp, #0x50
00000000005eeab8	bl	__ZN8ccScreenD1Ev
00000000005eeabc	mov	x0, x19
00000000005eeac0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Keyfile_sim::Keyfile_sim()`

- **符号原名**：`__ZN11Keyfile_simC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
00000000005ee900	stp	x20, x19, [sp, #-0x20]!
00000000005ee904	stp	x29, x30, [sp, #0x10]
00000000005ee908	add	x29, sp, #0x10
00000000005ee90c	mov	x19, x0
00000000005ee910	bl	__ZN7KeyfileC2Ev
00000000005ee914	adrp	x8, 991 ; 0x9cd000
00000000005ee918	add	x8, x8, #0x338
00000000005ee91c	add	x8, x8, #0x10
00000000005ee920	str	x8, [x0]
00000000005ee924	bl	__ZN7Keyfile8InitTypeEv
00000000005ee928	mov	x0, x19
00000000005ee92c	ldp	x29, x30, [sp, #0x10]
00000000005ee930	ldp	x20, x19, [sp], #0x20
00000000005ee934	ret
00000000005ee938	mov	x20, x0
00000000005ee93c	mov	x0, x19
00000000005ee940	bl	__ZN7KeyfileD2Ev
00000000005ee944	mov	x0, x20
00000000005ee948	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Keyfile_sim::~Keyfile_sim()`

- **符号原名**：`__ZN11Keyfile_simD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000005eec70	stp	x29, x30, [sp, #-0x10]!
00000000005eec74	mov	x29, sp
00000000005eec78	bl	__ZN7KeyfileD2Ev
00000000005eec7c	ldp	x29, x30, [sp], #0x10
00000000005eec80	b	0x889280 ; symbol stub for: __ZdlPv
```


# 类反汇编规范：`ABASOnMolStg`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ABASOnMolStg::ABASOnMolStg(ccMoleculeOrReaction const&, bool, ccSearchOptions const&, unsigned short, csTimeout_Base*, bool)` | 44 | Complex |
| `ABASOnMolStg::ABASOnMolStg(ccMoleculeOrReaction const&, bool, ccSearchOptions const&, unsigned short, csTimeout_Base*, bool)` | 1 | Trivial/Inline |
| `ABASOnMolStg::FindAllNonOverlappingMatches(ccAbasTargetInfo const&, std::__1::vector<AbasHitMapPerComponent, std::__1::allocator<AbasHitMapPerComponent>>&, int, ccSet const*, ccSet const*)` | 89 | Complex |
| `ABASOnMolStg::~ABASOnMolStg()` | 1 | Trivial/Inline |
| `ABASOnMolStg::~ABASOnMolStg()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ABASOnMolStg::FindAllNonOverlappingMatches(ccAbasTargetInfo const&, std::__1::vector<AbasHitMapPerComponent, std::__1::allocator<AbasHitMapPerComponent>>&, int, ccSet const*, ccSet const*)`

- **符号原名**：`__ZN12ABASOnMolStg28FindAllNonOverlappingMatchesERK16ccAbasTargetInfoRNSt3__16vectorI22AbasHitMapPerComponentNS3_9allocatorIS5_EEEEiPK5ccSetSC_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：89 行

```asm
00000000005f858c	sub	sp, sp, #0x1c0
00000000005f8590	stp	x24, x23, [sp, #0x180]
00000000005f8594	stp	x22, x21, [sp, #0x190]
00000000005f8598	stp	x20, x19, [sp, #0x1a0]
00000000005f859c	stp	x29, x30, [sp, #0x1b0]
00000000005f85a0	add	x29, sp, #0x1b0
00000000005f85a4	mov	x22, x5
00000000005f85a8	mov	x23, x4
00000000005f85ac	mov	x21, x3
00000000005f85b0	mov	x19, x1
00000000005f85b4	mov	x20, x0
00000000005f85b8	ldrh	w3, [x1]
00000000005f85bc	ldrh	w4, [x1, #0x2]
00000000005f85c0	add	x0, sp, #0xb8
00000000005f85c4	mov	x1, x20
00000000005f85c8	mov	x5, x21
00000000005f85cc	bl	__ZN18NonOverlappingDataC2ER8ABASBaseRNSt3__16vectorI22AbasHitMapPerComponentNS2_9allocatorIS4_EEEEiii
00000000005f85d0	add	x0, sp, #0x60
00000000005f85d4	mov	w1, #-0x1
00000000005f85d8	bl	__ZN5ccSetC1Ei
00000000005f85dc	cbz	x23, 0x5f85f0
00000000005f85e0	add	x0, sp, #0x60
00000000005f85e4	mov	x1, x23
00000000005f85e8	bl	__ZN5ccSetaSERKS_
00000000005f85ec	b	0x5f85fc
00000000005f85f0	ldrh	w1, [x19]
00000000005f85f4	add	x0, sp, #0x60
00000000005f85f8	bl	__ZN5ccSet4FillEi
00000000005f85fc	add	x0, sp, #0x8
00000000005f8600	mov	w1, #-0x1
00000000005f8604	bl	__ZN5ccSetC1Ei
00000000005f8608	cbz	x22, 0x5f861c
00000000005f860c	add	x0, sp, #0x8
00000000005f8610	mov	x1, x22
00000000005f8614	bl	__ZN5ccSetaSERKS_
00000000005f8618	b	0x5f8628
00000000005f861c	ldrh	w1, [x19, #0x2]
00000000005f8620	add	x0, sp, #0x8
00000000005f8624	bl	__ZN5ccSet4FillEi
00000000005f8628	add	x23, sp, #0xb8
00000000005f862c	add	x22, x23, #0x8
00000000005f8630	add	x1, sp, #0x60
00000000005f8634	mov	x0, x22
00000000005f8638	bl	__ZN5ccSetaSERKS_
00000000005f863c	add	x23, x23, #0x60
00000000005f8640	add	x1, sp, #0x8
00000000005f8644	mov	x0, x23
00000000005f8648	bl	__ZN5ccSetaSERKS_
00000000005f864c	cbz	w21, 0x5f8674
00000000005f8650	ldr	x0, [x20, #0x18]
00000000005f8654	adrp	x2, -1 ; 0x5f7000
00000000005f8658	add	x2, x2, #0xf24
00000000005f865c	add	x3, sp, #0xb8
00000000005f8660	add	x4, sp, #0x60
00000000005f8664	add	x5, sp, #0x8
00000000005f8668	mov	x1, x19
00000000005f866c	mov	w6, #0x0
00000000005f8670	bl	__ZN5ABASI9ssMatchesERK16ccAbasTargetInfoPFbRK22AbasHitMapPerComponentPvES6_PK5ccSetSB_b
00000000005f8674	add	x0, sp, #0x8
00000000005f8678	bl	__ZN5ccSetD1Ev
00000000005f867c	add	x0, sp, #0x60
00000000005f8680	bl	__ZN5ccSetD1Ev
00000000005f8684	mov	x0, x23
00000000005f8688	bl	__ZN5ccSetD1Ev
00000000005f868c	mov	x0, x22
00000000005f8690	bl	__ZN5ccSetD1Ev
00000000005f8694	ldp	x29, x30, [sp, #0x1b0]
00000000005f8698	ldp	x20, x19, [sp, #0x1a0]
00000000005f869c	ldp	x22, x21, [sp, #0x190]
00000000005f86a0	ldp	x24, x23, [sp, #0x180]
00000000005f86a4	add	sp, sp, #0x1c0
00000000005f86a8	ret
00000000005f86ac	b	0x5f86b0
00000000005f86b0	mov	x19, x0
00000000005f86b4	b	0x5f86cc
00000000005f86b8	mov	x19, x0
00000000005f86bc	b	0x5f86d4
00000000005f86c0	mov	x19, x0
00000000005f86c4	add	x0, sp, #0x8
00000000005f86c8	bl	__ZN5ccSetD1Ev
00000000005f86cc	add	x0, sp, #0x60
00000000005f86d0	bl	__ZN5ccSetD1Ev
00000000005f86d4	add	x20, sp, #0xb8
00000000005f86d8	add	x0, x20, #0x60
00000000005f86dc	bl	__ZN5ccSetD1Ev
00000000005f86e0	add	x0, x20, #0x8
00000000005f86e4	bl	__ZN5ccSetD1Ev
00000000005f86e8	mov	x0, x19
00000000005f86ec	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ABASOnMolStg::ABASOnMolStg(ccMoleculeOrReaction const&, bool, ccSearchOptions const&, unsigned short, csTimeout_Base*, bool)`

- **符号原名**：`__ZN12ABASOnMolStgC2ERK20ccMoleculeOrReactionbRK15ccSearchOptionstP14csTimeout_Baseb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
00000000005f2a98	stp	x26, x25, [sp, #-0x50]!
00000000005f2a9c	stp	x24, x23, [sp, #0x10]
00000000005f2aa0	stp	x22, x21, [sp, #0x20]
00000000005f2aa4	stp	x20, x19, [sp, #0x30]
00000000005f2aa8	stp	x29, x30, [sp, #0x40]
00000000005f2aac	add	x29, sp, #0x40
00000000005f2ab0	mov	x20, x6
00000000005f2ab4	mov	x21, x5
00000000005f2ab8	mov	x22, x4
00000000005f2abc	mov	x23, x3
00000000005f2ac0	mov	x24, x2
00000000005f2ac4	mov	x25, x1
00000000005f2ac8	mov	x19, x0
00000000005f2acc	mov	w0, #0x180
00000000005f2ad0	bl	0x889298 ; symbol stub for: __Znwm
00000000005f2ad4	mov	x26, x0
00000000005f2ad8	bl	__ZN13Target_CommonC2Ev
00000000005f2adc	adrp	x8, 987 ; 0x9cd000
00000000005f2ae0	add	x8, x8, #0xe18
00000000005f2ae4	str	x8, [x26]
00000000005f2ae8	mov	x0, x19
00000000005f2aec	mov	x1, x25
00000000005f2af0	mov	x2, x24
00000000005f2af4	mov	x3, x23
00000000005f2af8	mov	x4, x26
00000000005f2afc	mov	x5, x22
00000000005f2b00	mov	x6, x21
00000000005f2b04	mov	x7, x20
00000000005f2b08	bl	__ZN8ABASBaseC2ERK20ccMoleculeOrReactionbRK15ccSearchOptionsP13Target_CommontP14csTimeout_Baseb
00000000005f2b0c	adrp	x8, 987 ; 0x9cd000
00000000005f2b10	add	x8, x8, #0x870
00000000005f2b14	add	x8, x8, #0x10
00000000005f2b18	str	x8, [x19]
00000000005f2b1c	ldp	x29, x30, [sp, #0x40]
00000000005f2b20	ldp	x20, x19, [sp, #0x30]
00000000005f2b24	ldp	x22, x21, [sp, #0x20]
00000000005f2b28	ldp	x24, x23, [sp, #0x10]
00000000005f2b2c	ldp	x26, x25, [sp], #0x50
00000000005f2b30	ret
00000000005f2b34	mov	x19, x0
00000000005f2b38	mov	x0, x26
00000000005f2b3c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005f2b40	mov	x0, x19
00000000005f2b44	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ABASOnMolStg::~ABASOnMolStg()`

- **符号原名**：`__ZN12ABASOnMolStgD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000608c78	stp	x29, x30, [sp, #-0x10]!
0000000000608c7c	mov	x29, sp
0000000000608c80	bl	__ZN8ABASBaseD2Ev
0000000000608c84	ldp	x29, x30, [sp], #0x10
0000000000608c88	b	0x889280 ; symbol stub for: __ZdlPv
```


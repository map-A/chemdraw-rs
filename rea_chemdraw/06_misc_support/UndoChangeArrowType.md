# 类反汇编规范：`UndoChangeArrowType`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoChangeArrowType::UndoChangeArrowType(CDArrow*)` | 44 | Complex |
| `UndoChangeArrowType::UndoChangeArrowType(CDArrow*)` | 1 | Trivial/Inline |
| `UndoChangeArrowType::Perform()` | 77 | Complex |
| `UndoChangeArrowType::~UndoChangeArrowType()` | 13 | Medium |
| `UndoChangeArrowType::~UndoChangeArrowType()` | 14 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoChangeArrowType::Perform()`

- **符号原名**：`__ZN19UndoChangeArrowType7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：77 行

```asm
0000000000291810	stp	x20, x19, [sp, #-0x20]!
0000000000291814	stp	x29, x30, [sp, #0x10]
0000000000291818	add	x29, sp, #0x10
000000000029181c	mov	x19, x0
0000000000291820	ldr	x0, [x0, #0x18]
0000000000291824	ldr	x8, [x0]
0000000000291828	ldr	x8, [x8, #0x1c0]
000000000029182c	blr	x8
0000000000291830	ldr	x0, [x19, #0x18]
0000000000291834	ldrb	w1, [x19, #0x20]
0000000000291838	ldr	x8, [x0]
000000000029183c	ldr	x8, [x8, #0x4a0]
0000000000291840	mov	w2, #0x0
0000000000291844	blr	x8
0000000000291848	ldr	x0, [x19, #0x18]
000000000029184c	ldrb	w1, [x19, #0x23]
0000000000291850	ldr	x8, [x0]
0000000000291854	ldr	x8, [x8, #0x4a8]
0000000000291858	blr	x8
000000000029185c	ldr	x0, [x19, #0x18]
0000000000291860	ldrb	w1, [x19, #0x24]
0000000000291864	ldr	x8, [x0]
0000000000291868	ldr	x8, [x8, #0x4b0]
000000000029186c	blr	x8
0000000000291870	ldr	x0, [x19, #0x18]
0000000000291874	ldrb	w1, [x19, #0x21]
0000000000291878	bl	__ZN7CDArrow9SetFilledEb
000000000029187c	ldr	x0, [x19, #0x18]
0000000000291880	ldrb	w1, [x19, #0x22]
0000000000291884	bl	__ZN7CDArrow9SetShadedEb
0000000000291888	ldr	x0, [x19, #0x18]
000000000029188c	ldr	d0, [x19, #0x70]
0000000000291890	bl	__ZN7CDArrow14SetFadePercentEd
0000000000291894	ldr	x0, [x19, #0x18]
0000000000291898	ldrb	w1, [x19, #0x25]
000000000029189c	ldr	x8, [x0]
00000000002918a0	ldr	x8, [x8, #0x4c0]
00000000002918a4	blr	x8
00000000002918a8	ldr	x0, [x19, #0x18]
00000000002918ac	ldr	w1, [x19, #0x28]
00000000002918b0	ldr	x8, [x0]
00000000002918b4	ldr	x8, [x8, #0x4c8]
00000000002918b8	blr	x8
00000000002918bc	ldr	x0, [x19, #0x18]
00000000002918c0	ldrb	w1, [x19, #0x2c]
00000000002918c4	ldr	x8, [x0]
00000000002918c8	ldr	x8, [x8, #0x4d0]
00000000002918cc	blr	x8
00000000002918d0	ldr	x0, [x19, #0x18]
00000000002918d4	ldr	d0, [x19, #0x40]
00000000002918d8	bl	__ZN7CDArrow11SetArcAngleEd
00000000002918dc	ldr	x0, [x19, #0x18]
00000000002918e0	ldr	w1, [x19, #0x30]
00000000002918e4	bl	__ZN7CDArrow20SetHeadPositionStartE20CDXArrowHeadPosition
00000000002918e8	ldr	x0, [x19, #0x18]
00000000002918ec	ldr	w1, [x19, #0x34]
00000000002918f0	bl	__ZN7CDArrow19SetHeadPositionTailE20CDXArrowHeadPosition
00000000002918f4	ldr	x0, [x19, #0x18]
00000000002918f8	ldr	w1, [x19, #0x38]
00000000002918fc	bl	__ZN7CDArrow16SetArrowHeadTypeE16CDXArrowHeadType
0000000000291900	ldr	x0, [x19, #0x18]
0000000000291904	ldr	d0, [x19, #0x48]
0000000000291908	bl	__ZN7CDArrow11SetHeadSizeEd
000000000029190c	ldr	x0, [x19, #0x18]
0000000000291910	ldr	d0, [x19, #0x50]
0000000000291914	bl	__ZN7CDArrow17SetHeadCenterSizeEd
0000000000291918	ldr	x0, [x19, #0x18]
000000000029191c	ldr	d0, [x19, #0x58]
0000000000291920	bl	__ZN7CDArrow12SetHeadWidthEd
0000000000291924	ldr	x0, [x19, #0x18]
0000000000291928	ldr	d0, [x19, #0x60]
000000000029192c	bl	__ZN7CDArrow15SetShaftSpacingEd
0000000000291930	ldr	x0, [x19, #0x18]
0000000000291934	ldr	d0, [x19, #0x68]
0000000000291938	ldp	x29, x30, [sp, #0x10]
000000000029193c	ldp	x20, x19, [sp], #0x20
0000000000291940	b	__ZN7CDArrow19SetEquilibriumRatioEd
```

### `UndoChangeArrowType::UndoChangeArrowType(CDArrow*)`

- **符号原名**：`__ZN19UndoChangeArrowTypeC2EP7CDArrow`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：44 行

```asm
000000000029175c	stp	x20, x19, [sp, #-0x20]!
0000000000291760	stp	x29, x30, [sp, #0x10]
0000000000291764	add	x29, sp, #0x10
0000000000291768	mov	x19, x1
000000000029176c	ldr	x8, [x1, #0x70]
0000000000291770	ldr	x1, [x8, #0x8]
0000000000291774	mov	w2, #0xd0
0000000000291778	bl	__ZN11UndoCommandC2EP11DocumentMaci
000000000029177c	adrp	x8, 1031 ; 0x698000
0000000000291780	add	x8, x8, #0x408
0000000000291784	str	x8, [x0]
0000000000291788	str	x19, [x0, #0x18]
000000000029178c	ldrb	w8, [x19, #0x190]
0000000000291790	strb	w8, [x0, #0x20]
0000000000291794	ldrh	w8, [x19, #0x208]
0000000000291798	sturh	w8, [x0, #0x21]
000000000029179c	add	x8, x19, #0x191
00000000002917a0	ldrh	w8, [x8]
00000000002917a4	sturh	w8, [x0, #0x23]
00000000002917a8	ldrb	w8, [x19, #0x194]
00000000002917ac	strb	w8, [x0, #0x25]
00000000002917b0	ldr	w8, [x19, #0x198]
00000000002917b4	str	w8, [x0, #0x28]
00000000002917b8	ldrb	w8, [x19, #0x19c]
00000000002917bc	strb	w8, [x0, #0x2c]
00000000002917c0	ldr	d0, [x19, #0x150]
00000000002917c4	str	d0, [x0, #0x30]
00000000002917c8	ldr	w8, [x19, #0x158]
00000000002917cc	str	w8, [x0, #0x38]
00000000002917d0	ldr	q0, [x19, #0x160]
00000000002917d4	str	q0, [x0, #0x40]
00000000002917d8	ldr	q0, [x19, #0x170]
00000000002917dc	str	q0, [x0, #0x50]
00000000002917e0	ldr	q0, [x19, #0x180]
00000000002917e4	str	q0, [x0, #0x60]
00000000002917e8	ldr	d0, [x19, #0x210]
00000000002917ec	str	d0, [x0, #0x70]
00000000002917f0	str	xzr, [x0, #0x88]
00000000002917f4	mov	x8, x0
00000000002917f8	str	xzr, [x8, #0x80]!
00000000002917fc	str	x8, [x0, #0x78]
0000000000291800	ldp	x29, x30, [sp, #0x10]
0000000000291804	ldp	x20, x19, [sp], #0x20
0000000000291808	ret
```

### `UndoChangeArrowType::~UndoChangeArrowType()`

- **符号原名**：`__ZN19UndoChangeArrowTypeD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
00000000002a1dc0	stp	x20, x19, [sp, #-0x20]!
00000000002a1dc4	stp	x29, x30, [sp, #0x10]
00000000002a1dc8	add	x29, sp, #0x10
00000000002a1dcc	mov	x19, x0
00000000002a1dd0	adrp	x8, 1015 ; 0x698000
00000000002a1dd4	add	x8, x8, #0x408
00000000002a1dd8	str	x8, [x0], #0x78
00000000002a1ddc	ldr	x1, [x19, #0x80]
00000000002a1de0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002a1de4	mov	x0, x19
00000000002a1de8	bl	__ZN11UndoCommandD2Ev
00000000002a1dec	ldp	x29, x30, [sp, #0x10]
00000000002a1df0	ldp	x20, x19, [sp], #0x20
00000000002a1df4	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `UndoChangeArrowType::~UndoChangeArrowType()`

- **符号原名**：`__ZN19UndoChangeArrowTypeD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
00000000002a1d8c	stp	x20, x19, [sp, #-0x20]!
00000000002a1d90	stp	x29, x30, [sp, #0x10]
00000000002a1d94	add	x29, sp, #0x10
00000000002a1d98	mov	x19, x0
00000000002a1d9c	adrp	x8, 1015 ; 0x698000
00000000002a1da0	add	x8, x8, #0x408
00000000002a1da4	str	x8, [x0], #0x78
00000000002a1da8	ldr	x1, [x19, #0x80]
00000000002a1dac	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002a1db0	mov	x0, x19
00000000002a1db4	ldp	x29, x30, [sp, #0x10]
00000000002a1db8	ldp	x20, x19, [sp], #0x20
00000000002a1dbc	b	__ZN11UndoCommandD2Ev
```


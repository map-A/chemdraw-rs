# 类反汇编规范：`ccCommonStereoAnalysis_Interface`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccCommonStereoAnalysis_Interface::GetIncapableBonds() const` | 24 | Medium |
| `ccCommonStereoAnalysis_Interface::ccCommonStereoAnalysis_Interface(int, int)` | 29 | Medium |
| `ccCommonStereoAnalysis_Interface::~ccCommonStereoAnalysis_Interface()` | 44 | Complex |
| `ccCommonStereoAnalysis_Interface::GetIncapableAtoms() const` | 24 | Medium |
| `ccCommonStereoAnalysis_Interface::~ccCommonStereoAnalysis_Interface()` | 1 | Trivial/Inline |
| `ccCommonStereoAnalysis_Interface::~ccCommonStereoAnalysis_Interface()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccCommonStereoAnalysis_Interface::~ccCommonStereoAnalysis_Interface()`

- **符号原名**：`__ZN32ccCommonStereoAnalysis_InterfaceD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
00000000001406f4	stp	x20, x19, [sp, #-0x20]!
00000000001406f8	stp	x29, x30, [sp, #0x10]
00000000001406fc	add	x29, sp, #0x10
0000000000140700	mov	x19, x0
0000000000140704	adrp	x8, 2177 ; 0x9c1000
0000000000140708	add	x8, x8, #0x7e0
000000000014070c	add	x8, x8, #0x10
0000000000140710	str	x8, [x0]
0000000000140714	add	x0, x0, #0x2d0
0000000000140718	bl	__ZN5ccSetD1Ev
000000000014071c	add	x0, x19, #0x278
0000000000140720	bl	__ZN5ccSetD1Ev
0000000000140724	add	x0, x19, #0x220
0000000000140728	bl	__ZN5ccSetD1Ev
000000000014072c	add	x0, x19, #0x1c8
0000000000140730	bl	__ZN5ccSetD1Ev
0000000000140734	ldr	x0, [x19, #0x1b0]
0000000000140738	cbz	x0, 0x140744
000000000014073c	str	x0, [x19, #0x1b8]
0000000000140740	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000140744	ldr	x0, [x19, #0x198]
0000000000140748	cbz	x0, 0x140754
000000000014074c	str	x0, [x19, #0x1a0]
0000000000140750	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000140754	add	x0, x19, #0x140
0000000000140758	bl	__ZN5ccSetD1Ev
000000000014075c	add	x0, x19, #0xe8
0000000000140760	bl	__ZN5ccSetD1Ev
0000000000140764	add	x0, x19, #0x90
0000000000140768	bl	__ZN5ccSetD1Ev
000000000014076c	add	x0, x19, #0x38
0000000000140770	bl	__ZN5ccSetD1Ev
0000000000140774	ldr	x0, [x19, #0x20]
0000000000140778	cbz	x0, 0x140784
000000000014077c	str	x0, [x19, #0x28]
0000000000140780	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000140784	ldr	x0, [x19, #0x8]
0000000000140788	cbz	x0, 0x140794
000000000014078c	str	x0, [x19, #0x10]
0000000000140790	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000140794	mov	x0, x19
0000000000140798	ldp	x29, x30, [sp, #0x10]
000000000014079c	ldp	x20, x19, [sp], #0x20
00000000001407a0	ret
```

### `ccCommonStereoAnalysis_Interface::ccCommonStereoAnalysis_Interface(int, int)`

- **符号原名**：`__ZN32ccCommonStereoAnalysis_InterfaceC2Eii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：29 行

```asm
000000000013f6c8	stp	x22, x21, [sp, #-0x30]!
000000000013f6cc	stp	x20, x19, [sp, #0x10]
000000000013f6d0	stp	x29, x30, [sp, #0x20]
000000000013f6d4	add	x29, sp, #0x20
000000000013f6d8	mov	x19, x2
000000000013f6dc	mov	x21, x1
000000000013f6e0	mov	x20, x0
000000000013f6e4	adrp	x8, 2178 ; 0x9c1000
000000000013f6e8	add	x8, x8, #0x7e0
000000000013f6ec	add	x8, x8, #0x10
000000000013f6f0	mov	x22, x0
000000000013f6f4	str	x8, [x22], #0x8
000000000013f6f8	mov	x0, x22
000000000013f6fc	bl	__ZN29ccCommonStereoAnalysis_PacketC2Ei
000000000013f700	add	x0, x20, #0x198
000000000013f704	mov	x1, x19
000000000013f708	bl	__ZN29ccCommonStereoAnalysis_PacketC2Ei
000000000013f70c	str	w21, [x20, #0x328]
000000000013f710	str	w19, [x20, #0x32c]
000000000013f714	mov	x0, x20
000000000013f718	ldp	x29, x30, [sp, #0x20]
000000000013f71c	ldp	x20, x19, [sp, #0x10]
000000000013f720	ldp	x22, x21, [sp], #0x30
000000000013f724	ret
000000000013f728	mov	x19, x0
000000000013f72c	mov	x0, x22
000000000013f730	bl	__ZN29ccCommonStereoAnalysis_PacketD1Ev
000000000013f734	mov	x0, x19
000000000013f738	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccCommonStereoAnalysis_Interface::GetIncapableBonds() const`

- **符号原名**：`__ZNK32ccCommonStereoAnalysis_Interface17GetIncapableBondsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
000000000006def4	sub	sp, sp, #0x80
000000000006def8	stp	x20, x19, [sp, #0x60]
000000000006defc	stp	x29, x30, [sp, #0x70]
000000000006df00	add	x29, sp, #0x70
000000000006df04	mov	x19, x8
000000000006df08	add	x9, x0, #0x1c8
000000000006df0c	add	x1, x0, #0x220
000000000006df10	add	x8, sp, #0x8
000000000006df14	mov	x0, x9
000000000006df18	bl	__ZNK5ccSetorERKS_
000000000006df1c	add	x0, sp, #0x8
000000000006df20	mov	x8, x19
000000000006df24	bl	__ZNK5ccSetcoEv
000000000006df28	add	x0, sp, #0x8
000000000006df2c	bl	__ZN5ccSetD1Ev
000000000006df30	ldp	x29, x30, [sp, #0x70]
000000000006df34	ldp	x20, x19, [sp, #0x60]
000000000006df38	add	sp, sp, #0x80
000000000006df3c	ret
000000000006df40	mov	x19, x0
000000000006df44	add	x0, sp, #0x8
000000000006df48	bl	__ZN5ccSetD1Ev
000000000006df4c	mov	x0, x19
000000000006df50	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccCommonStereoAnalysis_Interface::GetIncapableAtoms() const`

- **符号原名**：`__ZNK32ccCommonStereoAnalysis_Interface17GetIncapableAtomsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
000000000014629c	sub	sp, sp, #0x80
00000000001462a0	stp	x20, x19, [sp, #0x60]
00000000001462a4	stp	x29, x30, [sp, #0x70]
00000000001462a8	add	x29, sp, #0x70
00000000001462ac	mov	x19, x8
00000000001462b0	add	x9, x0, #0x38
00000000001462b4	add	x1, x0, #0x90
00000000001462b8	add	x8, sp, #0x8
00000000001462bc	mov	x0, x9
00000000001462c0	bl	__ZNK5ccSetorERKS_
00000000001462c4	add	x0, sp, #0x8
00000000001462c8	mov	x8, x19
00000000001462cc	bl	__ZNK5ccSetcoEv
00000000001462d0	add	x0, sp, #0x8
00000000001462d4	bl	__ZN5ccSetD1Ev
00000000001462d8	ldp	x29, x30, [sp, #0x70]
00000000001462dc	ldp	x20, x19, [sp, #0x60]
00000000001462e0	add	sp, sp, #0x80
00000000001462e4	ret
00000000001462e8	mov	x19, x0
00000000001462ec	add	x0, sp, #0x8
00000000001462f0	bl	__ZN5ccSetD1Ev
00000000001462f4	mov	x0, x19
00000000001462f8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccCommonStereoAnalysis_Interface::~ccCommonStereoAnalysis_Interface()`

- **符号原名**：`__ZN32ccCommonStereoAnalysis_InterfaceD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000001474f8	stp	x29, x30, [sp, #-0x10]!
00000000001474fc	mov	x29, sp
0000000000147500	bl	__ZN32ccCommonStereoAnalysis_InterfaceD2Ev
0000000000147504	ldp	x29, x30, [sp], #0x10
0000000000147508	b	0x889280 ; symbol stub for: __ZdlPv
```


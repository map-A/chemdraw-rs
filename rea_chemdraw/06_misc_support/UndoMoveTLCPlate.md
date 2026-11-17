# 类反汇编规范：`UndoMoveTLCPlate`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoMoveTLCPlate::UndoMoveTLCPlate(CDTLCPlate*, int)` | 1 | Trivial/Inline |
| `UndoMoveTLCPlate::UndoMoveTLCPlate(CDTLCPlate*, int)` | 27 | Medium |
| `UndoMoveTLCPlate::Perform()` | 60 | Complex |
| `UndoMoveTLCPlate::~UndoMoveTLCPlate()` | 1 | Trivial/Inline |
| `UndoMoveTLCPlate::~UndoMoveTLCPlate()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoMoveTLCPlate::Perform()`

- **符号原名**：`__ZN16UndoMoveTLCPlate7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：60 行

```asm
00000000003f0220	stp	x22, x21, [sp, #-0x30]!
00000000003f0224	stp	x20, x19, [sp, #0x10]
00000000003f0228	stp	x29, x30, [sp, #0x20]
00000000003f022c	add	x29, sp, #0x20
00000000003f0230	mov	x19, x0
00000000003f0234	ldr	x0, [x0, #0x18]
00000000003f0238	cbz	x0, 0x3f02e8
00000000003f023c	adrp	x1, 686 ; 0x69e000
00000000003f0240	add	x1, x1, #0xde8
00000000003f0244	adrp	x2, 694 ; 0x6a6000
00000000003f0248	add	x2, x2, #0xc78
00000000003f024c	mov	x3, #0x0
00000000003f0250	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003f0254	cbz	x0, 0x3f02e8
00000000003f0258	mov	x20, x0
00000000003f025c	mov	w0, #0x98
00000000003f0260	bl	0x5759bc ; symbol stub for: __Znwm
00000000003f0264	mov	x21, x0
00000000003f0268	ldr	w2, [x19, #0x8]
00000000003f026c	mov	x1, x20
00000000003f0270	bl	__ZN16UndoMoveTLCPlateC2EP10CDTLCPlatei
00000000003f0274	ldr	x8, [x20]
00000000003f0278	ldr	x8, [x8, #0x1c8]
00000000003f027c	mov	x0, x20
00000000003f0280	mov	x1, x21
00000000003f0284	mov	w2, #0x1
00000000003f0288	blr	x8
00000000003f028c	ldrb	w1, [x19, #0x82]
00000000003f0290	ldr	x8, [x20]
00000000003f0294	ldr	x8, [x8, #0x550]
00000000003f0298	mov	x0, x20
00000000003f029c	blr	x8
00000000003f02a0	ldrb	w1, [x19, #0x83]
00000000003f02a4	mov	x0, x20
00000000003f02a8	bl	__ZN10CDTLCPlate13SetShowOriginEb
00000000003f02ac	ldrb	w1, [x19, #0x84]
00000000003f02b0	mov	x0, x20
00000000003f02b4	bl	__ZN10CDTLCPlate19SetShowSolventFrontEb
00000000003f02b8	ldr	d0, [x19, #0x88]
00000000003f02bc	str	d0, [x20, #0x180]
00000000003f02c0	ldr	x8, [x20]
00000000003f02c4	ldr	x8, [x8, #0xb0]
00000000003f02c8	mov	x0, x20
00000000003f02cc	blr	x8
00000000003f02d0	ldr	d0, [x19, #0x90]
00000000003f02d4	str	d0, [x20, #0x188]
00000000003f02d8	ldr	x8, [x20]
00000000003f02dc	ldr	x8, [x8, #0xb0]
00000000003f02e0	mov	x0, x20
00000000003f02e4	blr	x8
00000000003f02e8	mov	x0, x19
00000000003f02ec	ldp	x29, x30, [sp, #0x20]
00000000003f02f0	ldp	x20, x19, [sp, #0x10]
00000000003f02f4	ldp	x22, x21, [sp], #0x30
00000000003f02f8	b	__ZN13UndoMovePlate7PerformEv
00000000003f02fc	mov	x19, x0
00000000003f0300	mov	x0, x21
00000000003f0304	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003f0308	mov	x0, x19
00000000003f030c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoMoveTLCPlate::UndoMoveTLCPlate(CDTLCPlate*, int)`

- **符号原名**：`__ZN16UndoMoveTLCPlateC2EP10CDTLCPlatei`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
00000000003f01b4	stp	x20, x19, [sp, #-0x20]!
00000000003f01b8	stp	x29, x30, [sp, #0x10]
00000000003f01bc	add	x29, sp, #0x10
00000000003f01c0	mov	x20, x1
00000000003f01c4	mov	x19, x0
00000000003f01c8	bl	__ZN13UndoMovePlateC2EP11CDPlateBasei
00000000003f01cc	adrp	x8, 694 ; 0x6a6000
00000000003f01d0	add	x8, x8, #0xc58
00000000003f01d4	str	x8, [x0]
00000000003f01d8	ldr	x8, [x20]
00000000003f01dc	ldr	x8, [x8, #0x558]
00000000003f01e0	mov	x0, x20
00000000003f01e4	blr	x8
00000000003f01e8	strb	w0, [x19, #0x82]
00000000003f01ec	ldrh	w8, [x20, #0x174]
00000000003f01f0	sturh	w8, [x19, #0x83]
00000000003f01f4	ldr	q0, [x20, #0x180]
00000000003f01f8	stur	q0, [x19, #0x88]
00000000003f01fc	mov	x0, x19
00000000003f0200	ldp	x29, x30, [sp, #0x10]
00000000003f0204	ldp	x20, x19, [sp], #0x20
00000000003f0208	ret
00000000003f020c	mov	x20, x0
00000000003f0210	mov	x0, x19
00000000003f0214	bl	__ZN11UndoCommandD2Ev
00000000003f0218	mov	x0, x20
00000000003f021c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoMoveTLCPlate::~UndoMoveTLCPlate()`

- **符号原名**：`__ZN16UndoMoveTLCPlateD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000003f0710	stp	x29, x30, [sp, #-0x10]!
00000000003f0714	mov	x29, sp
00000000003f0718	bl	__ZN11UndoCommandD2Ev
00000000003f071c	ldp	x29, x30, [sp], #0x10
00000000003f0720	b	0x5759a4 ; symbol stub for: __ZdlPv
```


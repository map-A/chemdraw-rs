# 类反汇编规范：`UndoMovePlate`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoMovePlate::UndoMovePlate(CDPlateBase*, int)` | 28 | Medium |
| `UndoMovePlate::UndoMovePlate(CDPlateBase*, int)` | 1 | Trivial/Inline |
| `UndoMovePlate::Perform()` | 62 | Complex |
| `UndoMovePlate::~UndoMovePlate()` | 1 | Trivial/Inline |
| `UndoMovePlate::~UndoMovePlate()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoMovePlate::Perform()`

- **符号原名**：`__ZN13UndoMovePlate7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：62 行

```asm
00000000003f00bc	stp	x20, x19, [sp, #-0x20]!
00000000003f00c0	stp	x29, x30, [sp, #0x10]
00000000003f00c4	add	x29, sp, #0x10
00000000003f00c8	mov	x19, x0
00000000003f00cc	ldr	x20, [x0, #0x18]
00000000003f00d0	ldr	w1, [x0, #0x8]
00000000003f00d4	ldr	x8, [x20]
00000000003f00d8	ldr	x8, [x8, #0x570]
00000000003f00dc	mov	x0, x20
00000000003f00e0	blr	x8
00000000003f00e4	mov	x1, x0
00000000003f00e8	ldr	x8, [x20]
00000000003f00ec	ldr	x8, [x8, #0x1c8]
00000000003f00f0	mov	x0, x20
00000000003f00f4	mov	w2, #0x1
00000000003f00f8	blr	x8
00000000003f00fc	ldr	x0, [x19, #0x18]
00000000003f0100	ldr	q0, [x19, #0x20]
00000000003f0104	str	q0, [x0, #0x110]
00000000003f0108	ldr	d0, [x19, #0x30]
00000000003f010c	str	d0, [x0, #0x120]
00000000003f0110	ldr	x8, [x0]
00000000003f0114	ldr	x8, [x8, #0xb0]
00000000003f0118	blr	x8
00000000003f011c	ldr	x0, [x19, #0x18]
00000000003f0120	add	x8, x0, #0x128
00000000003f0124	ldur	q0, [x19, #0x38]
00000000003f0128	str	q0, [x8]
00000000003f012c	ldr	d0, [x19, #0x48]
00000000003f0130	str	d0, [x0, #0x138]
00000000003f0134	ldr	x8, [x0]
00000000003f0138	ldr	x8, [x8, #0xb0]
00000000003f013c	blr	x8
00000000003f0140	ldr	x0, [x19, #0x18]
00000000003f0144	ldr	q0, [x19, #0x50]
00000000003f0148	str	q0, [x0, #0x140]
00000000003f014c	ldr	d0, [x19, #0x60]
00000000003f0150	str	d0, [x0, #0x150]
00000000003f0154	ldr	x8, [x0]
00000000003f0158	ldr	x8, [x8, #0xb0]
00000000003f015c	blr	x8
00000000003f0160	ldr	x0, [x19, #0x18]
00000000003f0164	add	x8, x0, #0x158
00000000003f0168	ldur	q0, [x19, #0x68]
00000000003f016c	str	q0, [x8]
00000000003f0170	ldr	d0, [x19, #0x78]
00000000003f0174	str	d0, [x0, #0x168]
00000000003f0178	ldr	x8, [x0]
00000000003f017c	ldr	x8, [x8, #0xb0]
00000000003f0180	blr	x8
00000000003f0184	ldr	x0, [x19, #0x18]
00000000003f0188	ldrb	w1, [x19, #0x80]
00000000003f018c	bl	__ZN11CDPlateBase14SetShowBordersEb
00000000003f0190	ldr	x0, [x19, #0x18]
00000000003f0194	ldrb	w1, [x19, #0x81]
00000000003f0198	bl	__ZN11CDPlateBase14SetTransparentEb
00000000003f019c	ldr	x0, [x19, #0x18]
00000000003f01a0	ldr	x8, [x0]
00000000003f01a4	ldr	x1, [x8, #0xb0]
00000000003f01a8	ldp	x29, x30, [sp, #0x10]
00000000003f01ac	ldp	x20, x19, [sp], #0x20
00000000003f01b0	br	x1
```

### `UndoMovePlate::UndoMovePlate(CDPlateBase*, int)`

- **符号原名**：`__ZN13UndoMovePlateC2EP11CDPlateBasei`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
00000000003f0048	stp	x20, x19, [sp, #-0x20]!
00000000003f004c	stp	x29, x30, [sp, #0x10]
00000000003f0050	add	x29, sp, #0x10
00000000003f0054	mov	x19, x1
00000000003f0058	ldr	x8, [x1, #0x70]
00000000003f005c	ldr	x1, [x8, #0x8]
00000000003f0060	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000003f0064	adrp	x8, 694 ; 0x6a6000
00000000003f0068	add	x8, x8, #0xc28
00000000003f006c	str	x8, [x0]
00000000003f0070	str	x19, [x0, #0x18]
00000000003f0074	ldr	q0, [x19, #0x110]
00000000003f0078	str	q0, [x0, #0x20]
00000000003f007c	ldr	q0, [x19, #0x120]
00000000003f0080	str	q0, [x0, #0x30]
00000000003f0084	ldr	q0, [x19, #0x130]
00000000003f0088	str	q0, [x0, #0x40]
00000000003f008c	ldr	q0, [x19, #0x140]
00000000003f0090	str	q0, [x0, #0x50]
00000000003f0094	ldr	q0, [x19, #0x150]
00000000003f0098	str	q0, [x0, #0x60]
00000000003f009c	ldr	q0, [x19, #0x160]
00000000003f00a0	str	q0, [x0, #0x70]
00000000003f00a4	ldrh	w8, [x19, #0x170]
00000000003f00a8	strh	w8, [x0, #0x80]
00000000003f00ac	ldp	x29, x30, [sp, #0x10]
00000000003f00b0	ldp	x20, x19, [sp], #0x20
00000000003f00b4	ret
```

### `UndoMovePlate::~UndoMovePlate()`

- **符号原名**：`__ZN13UndoMovePlateD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000003f06f8	stp	x29, x30, [sp, #-0x10]!
00000000003f06fc	mov	x29, sp
00000000003f0700	bl	__ZN11UndoCommandD2Ev
00000000003f0704	ldp	x29, x30, [sp], #0x10
00000000003f0708	b	0x5759a4 ; symbol stub for: __ZdlPv
```


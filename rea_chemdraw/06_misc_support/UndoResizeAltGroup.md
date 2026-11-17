# 类反汇编规范：`UndoResizeAltGroup`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoResizeAltGroup::UndoResizeAltGroup(int, CDAltGroup*)` | 42 | Complex |
| `UndoResizeAltGroup::UndoResizeAltGroup(int, CDAltGroup*)` | 1 | Trivial/Inline |
| `UndoResizeAltGroup::Perform()` | 36 | Complex |
| `UndoResizeAltGroup::~UndoResizeAltGroup()` | 1 | Trivial/Inline |
| `UndoResizeAltGroup::~UndoResizeAltGroup()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoResizeAltGroup::UndoResizeAltGroup(int, CDAltGroup*)`

- **符号原名**：`__ZN18UndoResizeAltGroupC2EiP10CDAltGroup`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：42 行

```asm
0000000000251598	sub	sp, sp, #0x40
000000000025159c	stp	x20, x19, [sp, #0x20]
00000000002515a0	stp	x29, x30, [sp, #0x30]
00000000002515a4	add	x29, sp, #0x30
00000000002515a8	mov	x20, x2
00000000002515ac	mov	x2, x1
00000000002515b0	mov	x19, x0
00000000002515b4	ldr	x8, [x20, #0x70]
00000000002515b8	ldr	x1, [x8, #0x8]
00000000002515bc	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000002515c0	adrp	x8, 1093 ; 0x696000
00000000002515c4	add	x8, x8, #0x3e8
00000000002515c8	str	x8, [x0]
00000000002515cc	movi.2d	v0, #0000000000000000
00000000002515d0	stp	q0, q0, [x0, #0x20]
00000000002515d4	stp	q0, q0, [x0, #0x40]
00000000002515d8	str	q0, [x0, #0x60]
00000000002515dc	str	xzr, [x0, #0x70]
00000000002515e0	str	x20, [x0, #0x18]
00000000002515e4	ldp	q0, q1, [x20, #0x210]
00000000002515e8	stp	q0, q1, [x0, #0x20]
00000000002515ec	ldp	q0, q1, [x20, #0x230]
00000000002515f0	stp	q0, q1, [x0, #0x40]
00000000002515f4	ldr	x8, [x20]
00000000002515f8	ldr	x9, [x8, #0x1f8]
00000000002515fc	mov	x8, sp
0000000000251600	mov	x0, x20
0000000000251604	blr	x9
0000000000251608	ldr	q0, [sp]
000000000025160c	str	q0, [x19, #0x60]
0000000000251610	ldr	d0, [sp, #0x10]
0000000000251614	str	d0, [x19, #0x70]
0000000000251618	mov	x0, x19
000000000025161c	ldp	x29, x30, [sp, #0x30]
0000000000251620	ldp	x20, x19, [sp, #0x20]
0000000000251624	add	sp, sp, #0x40
0000000000251628	ret
000000000025162c	mov	x20, x0
0000000000251630	mov	x0, x19
0000000000251634	bl	__ZN11UndoCommandD2Ev
0000000000251638	mov	x0, x20
000000000025163c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoResizeAltGroup::Perform()`

- **符号原名**：`__ZN18UndoResizeAltGroup7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
0000000000251644	stp	x22, x21, [sp, #-0x30]!
0000000000251648	stp	x20, x19, [sp, #0x10]
000000000025164c	stp	x29, x30, [sp, #0x20]
0000000000251650	add	x29, sp, #0x20
0000000000251654	mov	x19, x0
0000000000251658	ldr	x20, [x0, #0x18]
000000000025165c	mov	w0, #0x78
0000000000251660	bl	0x5759bc ; symbol stub for: __Znwm
0000000000251664	mov	x21, x0
0000000000251668	ldr	w1, [x19, #0x8]
000000000025166c	mov	x2, x20
0000000000251670	bl	__ZN18UndoResizeAltGroupC2EiP10CDAltGroup
0000000000251674	ldr	x8, [x20]
0000000000251678	ldr	x8, [x8, #0x1c8]
000000000025167c	mov	x0, x20
0000000000251680	mov	x1, x21
0000000000251684	mov	w2, #0x1
0000000000251688	blr	x8
000000000025168c	ldr	x0, [x19, #0x18]
0000000000251690	add	x1, x19, #0x60
0000000000251694	bl	__ZN6CDText16SetTitlePositionERKN2cs15PointTemplate3DIdEE
0000000000251698	ldr	x8, [x19, #0x18]
000000000025169c	ldp	q0, q1, [x19, #0x20]
00000000002516a0	stp	q0, q1, [x8, #0x210]
00000000002516a4	ldr	x8, [x19, #0x18]
00000000002516a8	ldp	q1, q0, [x19, #0x40]
00000000002516ac	stp	q1, q0, [x8, #0x230]
00000000002516b0	ldp	x29, x30, [sp, #0x20]
00000000002516b4	ldp	x20, x19, [sp, #0x10]
00000000002516b8	ldp	x22, x21, [sp], #0x30
00000000002516bc	ret
00000000002516c0	mov	x19, x0
00000000002516c4	mov	x0, x21
00000000002516c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002516cc	mov	x0, x19
00000000002516d0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoResizeAltGroup::~UndoResizeAltGroup()`

- **符号原名**：`__ZN18UndoResizeAltGroupD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000002520f8	stp	x29, x30, [sp, #-0x10]!
00000000002520fc	mov	x29, sp
0000000000252100	bl	__ZN11UndoCommandD2Ev
0000000000252104	ldp	x29, x30, [sp], #0x10
0000000000252108	b	0x5759a4 ; symbol stub for: __ZdlPv
```


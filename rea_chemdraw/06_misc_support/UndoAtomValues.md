# 类反汇编规范：`UndoAtomValues`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoAtomValues::UndoAtomValues(int, CDAtom*)` | 67 | Complex |
| `UndoAtomValues::UndoAtomValues(int, CDAtom*)` | 1 | Trivial/Inline |
| `UndoAtomValues::Perform()` | 36 | Complex |
| `UndoAtomValues::~UndoAtomValues()` | 1 | Trivial/Inline |
| `UndoAtomValues::~UndoAtomValues()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoAtomValues::UndoAtomValues(int, CDAtom*)`

- **符号原名**：`__ZN14UndoAtomValuesC2EiP6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：67 行

```asm
0000000000018210	sub	sp, sp, #0x50
0000000000018214	stp	x22, x21, [sp, #0x20]
0000000000018218	stp	x20, x19, [sp, #0x30]
000000000001821c	stp	x29, x30, [sp, #0x40]
0000000000018220	add	x29, sp, #0x40
0000000000018224	mov	x20, x2
0000000000018228	mov	x2, x1
000000000001822c	mov	x19, x0
0000000000018230	ldr	x8, [x20, #0x70]
0000000000018234	ldr	x1, [x8, #0x8]
0000000000018238	bl	__ZN11UndoCommandC2EP11DocumentMaci
000000000001823c	adrp	x8, 1636 ; 0x67c000
0000000000018240	add	x8, x8, #0x78
0000000000018244	mov	x21, x0
0000000000018248	str	x8, [x21], #0x28
000000000001824c	mov	x0, x21
0000000000018250	bl	__ZN7CDColorC1Ev
0000000000018254	stp	xzr, xzr, [x19, #0x38]
0000000000018258	str	xzr, [x19, #0x48]
000000000001825c	str	x20, [x19, #0x18]
0000000000018260	ldr	x8, [x20]
0000000000018264	ldr	x9, [x8, #0x308]
0000000000018268	mov	x8, sp
000000000001826c	mov	x0, x20
0000000000018270	blr	x9
0000000000018274	ldr	q0, [sp]
0000000000018278	str	q0, [x21]
000000000001827c	ldr	x8, [x20]
0000000000018280	ldr	x9, [x8, #0x1f8]
0000000000018284	mov	x8, sp
0000000000018288	mov	x0, x20
000000000001828c	blr	x9
0000000000018290	ldr	q0, [sp]
0000000000018294	stur	q0, [x19, #0x38]
0000000000018298	ldr	d0, [sp, #0x10]
000000000001829c	str	d0, [x19, #0x48]
00000000000182a0	ldr	w8, [x20, #0x100]
00000000000182a4	str	w8, [x19, #0x50]
00000000000182a8	add	x8, x20, #0x104
00000000000182ac	ldr	d0, [x8]
00000000000182b0	stur	d0, [x19, #0x54]
00000000000182b4	ldrb	w8, [x20, #0x10c]
00000000000182b8	strb	w8, [x19, #0x5c]
00000000000182bc	ldr	x8, [x20, #0x110]
00000000000182c0	str	x8, [x19, #0x60]
00000000000182c4	ldr	x8, [x20, #0x160]
00000000000182c8	str	x8, [x19, #0x20]
00000000000182cc	ldr	x8, [x19, #0x18]
00000000000182d0	ldr	w9, [x8, #0x140]
00000000000182d4	str	w9, [x19, #0x68]
00000000000182d8	ldrh	w8, [x8, #0x144]
00000000000182dc	strh	w8, [x19, #0x6c]
00000000000182e0	ldr	w8, [x20, #0x118]
00000000000182e4	str	w8, [x19, #0x70]
00000000000182e8	mov	x0, x19
00000000000182ec	ldp	x29, x30, [sp, #0x40]
00000000000182f0	ldp	x20, x19, [sp, #0x30]
00000000000182f4	ldp	x22, x21, [sp, #0x20]
00000000000182f8	add	sp, sp, #0x50
00000000000182fc	ret
0000000000018300	b	0x18308
0000000000018304	b	0x18308
0000000000018308	mov	x20, x0
000000000001830c	mov	x0, x19
0000000000018310	bl	__ZN11UndoCommandD2Ev
0000000000018314	mov	x0, x20
0000000000018318	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoAtomValues::Perform()`

- **符号原名**：`__ZN14UndoAtomValues7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
0000000000018320	stp	x20, x19, [sp, #-0x20]!
0000000000018324	stp	x29, x30, [sp, #0x10]
0000000000018328	add	x29, sp, #0x10
000000000001832c	mov	x19, x0
0000000000018330	ldr	x0, [x0, #0x18]
0000000000018334	add	x1, x19, #0x28
0000000000018338	ldr	x8, [x0]
000000000001833c	ldr	x8, [x8, #0x318]
0000000000018340	blr	x8
0000000000018344	ldr	x0, [x19, #0x18]
0000000000018348	add	x1, x19, #0x38
000000000001834c	bl	__ZN6CDAtom14SetRawPositionERKN2cs15PointTemplate3DIdEE
0000000000018350	ldr	x0, [x19, #0x18]
0000000000018354	ldr	w8, [x19, #0x50]
0000000000018358	str	w8, [x0, #0x100]
000000000001835c	add	x8, x0, #0x104
0000000000018360	ldur	d0, [x19, #0x54]
0000000000018364	str	d0, [x8]
0000000000018368	ldrb	w8, [x19, #0x5c]
000000000001836c	strb	w8, [x0, #0x10c]
0000000000018370	ldr	x8, [x19, #0x60]
0000000000018374	str	x8, [x0, #0x110]
0000000000018378	ldr	x8, [x19, #0x20]
000000000001837c	str	x8, [x0, #0x160]
0000000000018380	ldr	w8, [x19, #0x68]
0000000000018384	str	w8, [x0, #0x140]
0000000000018388	ldrh	w8, [x19, #0x6c]
000000000001838c	strh	w8, [x0, #0x144]
0000000000018390	ldr	w1, [x19, #0x70]
0000000000018394	bl	__ZN6CDAtom20SetCIPStereoDirectlyE11CIPAtomType
0000000000018398	ldr	x0, [x19, #0x18]
000000000001839c	ldr	x8, [x0]
00000000000183a0	ldr	x1, [x8, #0xb0]
00000000000183a4	ldp	x29, x30, [sp, #0x10]
00000000000183a8	ldp	x20, x19, [sp], #0x20
00000000000183ac	br	x1
```

### `UndoAtomValues::~UndoAtomValues()`

- **符号原名**：`__ZN14UndoAtomValuesD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000000190b4	stp	x29, x30, [sp, #-0x10]!
00000000000190b8	mov	x29, sp
00000000000190bc	bl	__ZN11UndoCommandD2Ev
00000000000190c0	ldp	x29, x30, [sp], #0x10
00000000000190c4	b	0x5759a4 ; symbol stub for: __ZdlPv
```


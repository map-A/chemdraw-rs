# 类反汇编规范：`UndoDeleteConstraint`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoDeleteConstraint::Perform()` | 72 | Complex |
| `UndoDeleteConstraint::~UndoDeleteConstraint()` | 16 | Medium |
| `UndoDeleteConstraint::~UndoDeleteConstraint()` | 17 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoDeleteConstraint::Perform()`

- **符号原名**：`__ZN20UndoDeleteConstraint7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：72 行

```asm
000000000017d2b8	sub	sp, sp, #0x50
000000000017d2bc	stp	x22, x21, [sp, #0x20]
000000000017d2c0	stp	x20, x19, [sp, #0x30]
000000000017d2c4	stp	x29, x30, [sp, #0x40]
000000000017d2c8	add	x29, sp, #0x40
000000000017d2cc	mov	x19, x0
000000000017d2d0	ldr	x20, [x0, #0x18]
000000000017d2d4	mov	w0, #0x30
000000000017d2d8	bl	0x5759bc ; symbol stub for: __Znwm
000000000017d2dc	mov	x21, x0
000000000017d2e0	mov	x1, x20
000000000017d2e4	bl	__ZN16UndoCreateObjectC1EP8CDObject
000000000017d2e8	ldr	x8, [x20]
000000000017d2ec	ldr	x8, [x8, #0x1c8]
000000000017d2f0	mov	x0, x20
000000000017d2f4	mov	x1, x21
000000000017d2f8	mov	w2, #0x1
000000000017d2fc	blr	x8
000000000017d300	ldr	x0, [x19, #0x18]
000000000017d304	mov	w1, #0x0
000000000017d308	bl	__ZN8CDObject10SetDeletedEb
000000000017d30c	ldr	x1, [x19, #0x18]
000000000017d310	ldr	x0, [x1, #0x70]
000000000017d314	bl	__ZN4Page12InsertObjectEP12CDConstraint
000000000017d318	ldr	x20, [x19, #0x18]
000000000017d31c	bl	__Z14GetCurrentToolv
000000000017d320	cmp	w0, #0x6
000000000017d324	cset	w1, eq
000000000017d328	ldr	x8, [x20]
000000000017d32c	ldr	x8, [x8, #0x10]
000000000017d330	mov	x0, x20
000000000017d334	blr	x8
000000000017d338	ldr	x1, [x19, #0x18]
000000000017d33c	ldr	x8, [x1, #0x70]
000000000017d340	ldr	x0, [x8, #0x8]
000000000017d344	bl	__ZN12DocumentBase12AddNewObjectEP8CDObject
000000000017d348	ldr	x20, [x19, #0x18]
000000000017d34c	adrp	x1, 1177 ; 0x616000
000000000017d350	add	x1, x1, #0x3c1 ; literal pool for: "angle"
000000000017d354	add	x0, sp, #0x8
000000000017d358	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000017d35c	add	x1, sp, #0x8
000000000017d360	mov	x0, x20
000000000017d364	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000017d368	mov	x20, x0
000000000017d36c	ldrsb	w8, [sp, #0x1f]
000000000017d370	tbz	w8, #0x1f, 0x17d37c
000000000017d374	ldr	x0, [sp, #0x8]
000000000017d378	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000017d37c	cbz	x20, 0x17d398
000000000017d380	mov	x0, x20
000000000017d384	mov	w1, #0x0
000000000017d388	bl	__ZN8CDObject10SetDeletedEb
000000000017d38c	ldr	x1, [x19, #0x18]
000000000017d390	mov	x0, x20
000000000017d394	bl	__ZN11CDObjectTag8SetOwnerEP8CDObject
000000000017d398	str	xzr, [x19, #0x18]
000000000017d39c	ldp	x29, x30, [sp, #0x40]
000000000017d3a0	ldp	x20, x19, [sp, #0x30]
000000000017d3a4	ldp	x22, x21, [sp, #0x20]
000000000017d3a8	add	sp, sp, #0x50
000000000017d3ac	ret
000000000017d3b0	mov	x19, x0
000000000017d3b4	ldrsb	w8, [sp, #0x1f]
000000000017d3b8	tbz	w8, #0x1f, 0x17d3d0
000000000017d3bc	ldr	x0, [sp, #0x8]
000000000017d3c0	b	0x17d3cc
000000000017d3c4	mov	x19, x0
000000000017d3c8	mov	x0, x21
000000000017d3cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000017d3d0	mov	x0, x19
000000000017d3d4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoDeleteConstraint::~UndoDeleteConstraint()`

- **符号原名**：`__ZN20UndoDeleteConstraintD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
0000000000180ccc	stp	x20, x19, [sp, #-0x20]!
0000000000180cd0	stp	x29, x30, [sp, #0x10]
0000000000180cd4	add	x29, sp, #0x10
0000000000180cd8	mov	x19, x0
0000000000180cdc	adrp	x8, 1288 ; 0x688000
0000000000180ce0	add	x8, x8, #0xbf0
0000000000180ce4	str	x8, [x0]
0000000000180ce8	ldr	x0, [x0, #0x18]
0000000000180cec	cbz	x0, 0x180cfc
0000000000180cf0	ldr	x8, [x0]
0000000000180cf4	ldr	x8, [x8, #0x8]
0000000000180cf8	blr	x8
0000000000180cfc	mov	x0, x19
0000000000180d00	bl	__ZN11UndoCommandD2Ev
0000000000180d04	ldp	x29, x30, [sp, #0x10]
0000000000180d08	ldp	x20, x19, [sp], #0x20
0000000000180d0c	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `UndoDeleteConstraint::~UndoDeleteConstraint()`

- **符号原名**：`__ZN20UndoDeleteConstraintD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
0000000000180c8c	stp	x20, x19, [sp, #-0x20]!
0000000000180c90	stp	x29, x30, [sp, #0x10]
0000000000180c94	add	x29, sp, #0x10
0000000000180c98	mov	x19, x0
0000000000180c9c	adrp	x8, 1288 ; 0x688000
0000000000180ca0	add	x8, x8, #0xbf0
0000000000180ca4	str	x8, [x0]
0000000000180ca8	ldr	x0, [x0, #0x18]
0000000000180cac	cbz	x0, 0x180cbc
0000000000180cb0	ldr	x8, [x0]
0000000000180cb4	ldr	x8, [x8, #0x8]
0000000000180cb8	blr	x8
0000000000180cbc	mov	x0, x19
0000000000180cc0	ldp	x29, x30, [sp, #0x10]
0000000000180cc4	ldp	x20, x19, [sp], #0x20
0000000000180cc8	b	__ZN11UndoCommandD2Ev
```


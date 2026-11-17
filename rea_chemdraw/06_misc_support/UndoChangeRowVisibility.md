# 类反汇编规范：`UndoChangeRowVisibility`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoChangeRowVisibility::~UndoChangeRowVisibility()` | 1 | Trivial/Inline |
| `UndoChangeRowVisibility::~UndoChangeRowVisibility()` | 5 | Medium |
| `UndoChangeRowVisibility::Perform()` | 47 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoChangeRowVisibility::Perform()`

- **符号原名**：`__ZN23UndoChangeRowVisibility7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：47 行

```asm
0000000000331674	stp	d9, d8, [sp, #-0x50]!
0000000000331678	stp	x24, x23, [sp, #0x10]
000000000033167c	stp	x22, x21, [sp, #0x20]
0000000000331680	stp	x20, x19, [sp, #0x30]
0000000000331684	stp	x29, x30, [sp, #0x40]
0000000000331688	add	x29, sp, #0x40
000000000033168c	mov	x19, x0
0000000000331690	ldr	x20, [x0, #0x18]
0000000000331694	mov	w0, #0x30
0000000000331698	bl	0x5759bc ; symbol stub for: __Znwm
000000000033169c	mov	x22, x0
00000000003316a0	mov	x21, x19
00000000003316a4	ldr	d8, [x21, #0x20]!
00000000003316a8	ldrb	w23, [x21, #0x8]
00000000003316ac	ldr	x8, [x20, #0x70]
00000000003316b0	ldr	x1, [x8, #0x8]
00000000003316b4	mov	w2, #0xfa
00000000003316b8	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000003316bc	adrp	x8, 876 ; 0x69d000
00000000003316c0	add	x8, x8, #0x680
00000000003316c4	add	x8, x8, #0x10
00000000003316c8	str	x8, [x22]
00000000003316cc	str	x20, [x22, #0x18]
00000000003316d0	str	d8, [x22, #0x20]
00000000003316d4	eor	w8, w23, #0x1
00000000003316d8	strb	w8, [x22, #0x28]
00000000003316dc	ldr	x8, [x20]
00000000003316e0	ldr	x8, [x8, #0x1c8]
00000000003316e4	mov	x0, x20
00000000003316e8	mov	x1, x22
00000000003316ec	mov	w2, #0x1
00000000003316f0	blr	x8
00000000003316f4	ldr	x0, [x19, #0x18]
00000000003316f8	ldr	w2, [x19, #0x24]
00000000003316fc	ldrb	w3, [x19, #0x28]
0000000000331700	mov	x1, x21
0000000000331704	ldp	x29, x30, [sp, #0x40]
0000000000331708	ldp	x20, x19, [sp, #0x30]
000000000033170c	ldp	x22, x21, [sp, #0x20]
0000000000331710	ldp	x24, x23, [sp, #0x10]
0000000000331714	ldp	d9, d8, [sp], #0x50
0000000000331718	b	__ZN19CDStoichiometryGrid25SetPropertyTypeVisibilityERK12PropertyTypeib
000000000033171c	mov	x19, x0
0000000000331720	mov	x0, x22
0000000000331724	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000331728	mov	x0, x19
000000000033172c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoChangeRowVisibility::~UndoChangeRowVisibility()`

- **符号原名**：`__ZN23UndoChangeRowVisibilityD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000331660	stp	x29, x30, [sp, #-0x10]!
0000000000331664	mov	x29, sp
0000000000331668	bl	__ZN11UndoCommandD2Ev
000000000033166c	ldp	x29, x30, [sp], #0x10
0000000000331670	b	0x5759a4 ; symbol stub for: __ZdlPv
```


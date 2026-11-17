# 类反汇编规范：`UndoChangeColumnVisibility`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoChangeColumnVisibility::~UndoChangeColumnVisibility()` | 1 | Trivial/Inline |
| `UndoChangeColumnVisibility::~UndoChangeColumnVisibility()` | 5 | Medium |
| `UndoChangeColumnVisibility::Perform()` | 43 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoChangeColumnVisibility::Perform()`

- **符号原名**：`__ZN26UndoChangeColumnVisibility7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：43 行

```asm
0000000000331748	stp	x24, x23, [sp, #-0x40]!
000000000033174c	stp	x22, x21, [sp, #0x10]
0000000000331750	stp	x20, x19, [sp, #0x20]
0000000000331754	stp	x29, x30, [sp, #0x30]
0000000000331758	add	x29, sp, #0x30
000000000033175c	mov	x19, x0
0000000000331760	ldr	x20, [x0, #0x18]
0000000000331764	mov	w0, #0x28
0000000000331768	bl	0x5759bc ; symbol stub for: __Znwm
000000000033176c	mov	x21, x0
0000000000331770	ldr	w22, [x19, #0x20]
0000000000331774	ldrb	w23, [x19, #0x24]
0000000000331778	ldr	x8, [x20, #0x70]
000000000033177c	ldr	x1, [x8, #0x8]
0000000000331780	mov	w2, #0xfa
0000000000331784	bl	__ZN11UndoCommandC2EP11DocumentMaci
0000000000331788	adrp	x8, 876 ; 0x69d000
000000000033178c	add	x8, x8, #0x6c8
0000000000331790	add	x8, x8, #0x10
0000000000331794	str	x8, [x21]
0000000000331798	str	x20, [x21, #0x18]
000000000033179c	str	w22, [x21, #0x20]
00000000003317a0	eor	w8, w23, #0x1
00000000003317a4	strb	w8, [x21, #0x24]
00000000003317a8	ldr	x8, [x20]
00000000003317ac	ldr	x8, [x8, #0x1c8]
00000000003317b0	mov	x0, x20
00000000003317b4	mov	x1, x21
00000000003317b8	mov	w2, #0x1
00000000003317bc	blr	x8
00000000003317c0	ldr	x0, [x19, #0x18]
00000000003317c4	ldr	w1, [x19, #0x20]
00000000003317c8	ldrb	w2, [x19, #0x24]
00000000003317cc	ldp	x29, x30, [sp, #0x30]
00000000003317d0	ldp	x20, x19, [sp, #0x20]
00000000003317d4	ldp	x22, x21, [sp, #0x10]
00000000003317d8	ldp	x24, x23, [sp], #0x40
00000000003317dc	b	__ZN19CDStoichiometryGrid19SetColumnVisibilityEib
00000000003317e0	mov	x19, x0
00000000003317e4	mov	x0, x21
00000000003317e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003317ec	mov	x0, x19
00000000003317f0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoChangeColumnVisibility::~UndoChangeColumnVisibility()`

- **符号原名**：`__ZN26UndoChangeColumnVisibilityD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000331734	stp	x29, x30, [sp, #-0x10]!
0000000000331738	mov	x29, sp
000000000033173c	bl	__ZN11UndoCommandD2Ev
0000000000331740	ldp	x29, x30, [sp], #0x10
0000000000331744	b	0x5759a4 ; symbol stub for: __ZdlPv
```


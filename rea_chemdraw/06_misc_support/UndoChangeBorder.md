# 类反汇编规范：`UndoChangeBorder`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoChangeBorder::UndoChangeBorder(Page*)` | 61 | Complex |
| `UndoChangeBorder::UndoChangeBorder(Page*)` | 1 | Trivial/Inline |
| `UndoChangeBorder::Perform()` | 53 | Complex |
| `UndoChangeBorder::~UndoChangeBorder()` | 1 | Trivial/Inline |
| `UndoChangeBorder::~UndoChangeBorder()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoChangeBorder::UndoChangeBorder(Page*)`

- **符号原名**：`__ZN16UndoChangeBorderC2EP4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：61 行

```asm
000000000042c808	stp	x22, x21, [sp, #-0x30]!
000000000042c80c	stp	x20, x19, [sp, #0x10]
000000000042c810	stp	x29, x30, [sp, #0x20]
000000000042c814	add	x29, sp, #0x20
000000000042c818	mov	x20, x1
000000000042c81c	mov	x19, x0
000000000042c820	ldr	x1, [x1, #0x8]
000000000042c824	mov	w2, #0xfd
000000000042c828	bl	__ZN11UndoCommandC2EP11DocumentMaci
000000000042c82c	adrp	x8, 635 ; 0x6a7000
000000000042c830	add	x8, x8, #0x748
000000000042c834	str	x8, [x0]
000000000042c838	adrp	x21, 635 ; 0x6a7000
000000000042c83c	add	x21, x21, #0x828
000000000042c840	add	x22, x21, #0x10
000000000042c844	stp	x20, x22, [x0, #0x18]
000000000042c848	ldr	q0, [x20, #0xce0]
000000000042c84c	stur	q0, [x0, #0x28]
000000000042c850	add	x0, x0, #0x38
000000000042c854	add	x1, x20, #0xcf0
000000000042c858	bl	__ZN7CDColorC1ERKS_
000000000042c85c	ldrb	w8, [x20, #0xd00]
000000000042c860	strb	w8, [x19, #0x48]
000000000042c864	str	x22, [x19, #0x50]
000000000042c868	ldr	q0, [x20, #0xd10]
000000000042c86c	stur	q0, [x19, #0x58]
000000000042c870	add	x0, x19, #0x68
000000000042c874	add	x1, x20, #0xd20
000000000042c878	bl	__ZN7CDColorC1ERKS_
000000000042c87c	ldrb	w8, [x20, #0xd30]
000000000042c880	strb	w8, [x19, #0x78]
000000000042c884	add	x21, x21, #0x10
000000000042c888	str	x21, [x19, #0x80]
000000000042c88c	ldr	q0, [x20, #0xd40]
000000000042c890	stur	q0, [x19, #0x88]
000000000042c894	add	x0, x19, #0x98
000000000042c898	add	x1, x20, #0xd50
000000000042c89c	bl	__ZN7CDColorC1ERKS_
000000000042c8a0	ldrb	w8, [x20, #0xd60]
000000000042c8a4	strb	w8, [x19, #0xa8]
000000000042c8a8	str	x21, [x19, #0xb0]
000000000042c8ac	ldr	q0, [x20, #0xd70]
000000000042c8b0	stur	q0, [x19, #0xb8]
000000000042c8b4	add	x0, x19, #0xc8
000000000042c8b8	add	x1, x20, #0xd80
000000000042c8bc	bl	__ZN7CDColorC1ERKS_
000000000042c8c0	ldrb	w8, [x20, #0xd90]
000000000042c8c4	strb	w8, [x19, #0xd8]
000000000042c8c8	mov	x0, x19
000000000042c8cc	ldp	x29, x30, [sp, #0x20]
000000000042c8d0	ldp	x20, x19, [sp, #0x10]
000000000042c8d4	ldp	x22, x21, [sp], #0x30
000000000042c8d8	ret
000000000042c8dc	b	0x42c8e8
000000000042c8e0	b	0x42c8e8
000000000042c8e4	b	0x42c8e8
000000000042c8e8	mov	x20, x0
000000000042c8ec	mov	x0, x19
000000000042c8f0	bl	__ZN11UndoCommandD2Ev
000000000042c8f4	mov	x0, x20
000000000042c8f8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoChangeBorder::Perform()`

- **符号原名**：`__ZN16UndoChangeBorder7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：53 行

```asm
000000000042c904	stp	x22, x21, [sp, #-0x30]!
000000000042c908	stp	x20, x19, [sp, #0x10]
000000000042c90c	stp	x29, x30, [sp, #0x20]
000000000042c910	add	x29, sp, #0x20
000000000042c914	mov	x19, x0
000000000042c918	ldr	x22, [x0, #0x18]
000000000042c91c	ldr	x20, [x22, #0x8]
000000000042c920	mov	w0, #0xe0
000000000042c924	bl	0x5759bc ; symbol stub for: __Znwm
000000000042c928	mov	x21, x0
000000000042c92c	mov	x1, x22
000000000042c930	bl	__ZN16UndoChangeBorderC2EP4Page
000000000042c934	mov	x0, x20
000000000042c938	mov	x1, x21
000000000042c93c	mov	w2, #0x1
000000000042c940	bl	__ZN12DocumentBase12UndoByObjectEP11UndoCommandb
000000000042c944	ldr	x8, [x19, #0x18]
000000000042c948	ldur	q0, [x19, #0x28]
000000000042c94c	ldur	q1, [x19, #0x38]
000000000042c950	ldrb	w9, [x19, #0x48]
000000000042c954	strb	w9, [x8, #0xd00]
000000000042c958	str	q1, [x8, #0xcf0]
000000000042c95c	str	q0, [x8, #0xce0]
000000000042c960	ldr	x8, [x19, #0x18]
000000000042c964	ldur	q0, [x19, #0x68]
000000000042c968	ldur	q1, [x19, #0x58]
000000000042c96c	ldrb	w9, [x19, #0x78]
000000000042c970	strb	w9, [x8, #0xd30]
000000000042c974	str	q1, [x8, #0xd10]
000000000042c978	str	q0, [x8, #0xd20]
000000000042c97c	ldr	x8, [x19, #0x18]
000000000042c980	ldur	q0, [x19, #0x88]
000000000042c984	ldur	q1, [x19, #0x98]
000000000042c988	ldrb	w9, [x19, #0xa8]
000000000042c98c	strb	w9, [x8, #0xd60]
000000000042c990	str	q1, [x8, #0xd50]
000000000042c994	str	q0, [x8, #0xd40]
000000000042c998	ldr	x8, [x19, #0x18]
000000000042c99c	ldrb	w9, [x19, #0xd8]
000000000042c9a0	ldur	q0, [x19, #0xc8]
000000000042c9a4	ldur	q1, [x19, #0xb8]
000000000042c9a8	str	q1, [x8, #0xd70]
000000000042c9ac	str	q0, [x8, #0xd80]
000000000042c9b0	strb	w9, [x8, #0xd90]
000000000042c9b4	ldp	x29, x30, [sp, #0x20]
000000000042c9b8	ldp	x20, x19, [sp, #0x10]
000000000042c9bc	ldp	x22, x21, [sp], #0x30
000000000042c9c0	ret
000000000042c9c4	mov	x19, x0
000000000042c9c8	mov	x0, x21
000000000042c9cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000042c9d0	mov	x0, x19
000000000042c9d4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoChangeBorder::~UndoChangeBorder()`

- **符号原名**：`__ZN16UndoChangeBorderD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000433d54	stp	x29, x30, [sp, #-0x10]!
0000000000433d58	mov	x29, sp
0000000000433d5c	bl	__ZN11UndoCommandD2Ev
0000000000433d60	ldp	x29, x30, [sp], #0x10
0000000000433d64	b	0x5759a4 ; symbol stub for: __ZdlPv
```


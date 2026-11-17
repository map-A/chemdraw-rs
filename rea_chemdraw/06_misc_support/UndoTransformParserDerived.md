# 类反汇编规范：`UndoTransformParserDerived`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoTransformParserDerived::Perform()` | 45 | Complex |
| `UndoTransformParserDerived::~UndoTransformParserDerived()` | 1 | Trivial/Inline |
| `UndoTransformParserDerived::~UndoTransformParserDerived()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoTransformParserDerived::Perform()`

- **符号原名**：`__ZN26UndoTransformParserDerived7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：45 行

```asm
000000000030d25c	stp	x22, x21, [sp, #-0x30]!
000000000030d260	stp	x20, x19, [sp, #0x10]
000000000030d264	stp	x29, x30, [sp, #0x20]
000000000030d268	add	x29, sp, #0x20
000000000030d26c	mov	x19, x0
000000000030d270	mov	w0, #0x50
000000000030d274	bl	0x5759bc ; symbol stub for: __Znwm
000000000030d278	mov	x20, x0
000000000030d27c	ldp	x1, x21, [x19, #0x10]
000000000030d280	mov	w2, #0xcb
000000000030d284	bl	__ZN11UndoCommandC2EP12DocumentBasei
000000000030d288	adrp	x8, 911 ; 0x69c000
000000000030d28c	add	x8, x8, #0x5d8
000000000030d290	str	x8, [x20]
000000000030d294	str	x21, [x20, #0x18]
000000000030d298	ldur	q0, [x21, #0xe8]
000000000030d29c	str	q0, [x20, #0x20]
000000000030d2a0	ldr	d0, [x21, #0xf8]
000000000030d2a4	str	d0, [x20, #0x30]
000000000030d2a8	ldr	q0, [x21, #0x120]
000000000030d2ac	stur	q0, [x20, #0x38]
000000000030d2b0	ldr	d0, [x21, #0x130]
000000000030d2b4	str	d0, [x20, #0x48]
000000000030d2b8	mov	x0, x19
000000000030d2bc	mov	x1, x20
000000000030d2c0	mov	w2, #0x1
000000000030d2c4	bl	__ZN11UndoCommand12UndoByObjectEPS_b
000000000030d2c8	ldr	x8, [x19, #0x18]
000000000030d2cc	ldr	q0, [x19, #0x20]
000000000030d2d0	stur	q0, [x8, #0xe8]
000000000030d2d4	ldr	d0, [x19, #0x30]
000000000030d2d8	str	d0, [x8, #0xf8]
000000000030d2dc	ldur	q0, [x19, #0x38]
000000000030d2e0	str	q0, [x8, #0x120]
000000000030d2e4	ldr	d0, [x19, #0x48]
000000000030d2e8	str	d0, [x8, #0x130]
000000000030d2ec	ldp	x29, x30, [sp, #0x20]
000000000030d2f0	ldp	x20, x19, [sp, #0x10]
000000000030d2f4	ldp	x22, x21, [sp], #0x30
000000000030d2f8	ret
000000000030d2fc	mov	x19, x0
000000000030d300	mov	x0, x20
000000000030d304	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000030d308	mov	x0, x19
000000000030d30c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoTransformParserDerived::~UndoTransformParserDerived()`

- **符号原名**：`__ZN26UndoTransformParserDerivedD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000030d800	stp	x29, x30, [sp, #-0x10]!
000000000030d804	mov	x29, sp
000000000030d808	bl	__ZN11UndoCommandD2Ev
000000000030d80c	ldp	x29, x30, [sp], #0x10
000000000030d810	b	0x5759a4 ; symbol stub for: __ZdlPv
```


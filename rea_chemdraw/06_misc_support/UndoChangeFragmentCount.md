# 类反汇编规范：`UndoChangeFragmentCount`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoChangeFragmentCount::Perform()` | 37 | Complex |
| `UndoChangeFragmentCount::~UndoChangeFragmentCount()` | 1 | Trivial/Inline |
| `UndoChangeFragmentCount::~UndoChangeFragmentCount()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoChangeFragmentCount::Perform()`

- **符号原名**：`__ZN23UndoChangeFragmentCount7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
00000000001e6188	stp	x22, x21, [sp, #-0x30]!
00000000001e618c	stp	x20, x19, [sp, #0x10]
00000000001e6190	stp	x29, x30, [sp, #0x20]
00000000001e6194	add	x29, sp, #0x20
00000000001e6198	mov	x19, x0
00000000001e619c	ldr	x22, [x0, #0x18]
00000000001e61a0	ldr	x8, [x22, #0xd8]
00000000001e61a4	ldr	x20, [x8, #0x8]
00000000001e61a8	mov	w0, #0x28
00000000001e61ac	bl	0x5759bc ; symbol stub for: __Znwm
00000000001e61b0	mov	x21, x0
00000000001e61b4	ldr	x8, [x22, #0xd8]
00000000001e61b8	ldr	x1, [x8, #0x8]
00000000001e61bc	mov	w2, #0x110
00000000001e61c0	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000001e61c4	adrp	x8, 1196 ; 0x692000
00000000001e61c8	add	x8, x8, #0xa40
00000000001e61cc	str	x8, [x21]
00000000001e61d0	str	x22, [x21, #0x18]
00000000001e61d4	ldr	w8, [x22, #0x68]
00000000001e61d8	str	w8, [x21, #0x20]
00000000001e61dc	mov	x0, x20
00000000001e61e0	mov	x1, x21
00000000001e61e4	mov	w2, #0x1
00000000001e61e8	bl	__ZN12DocumentBase12UndoByObjectEP11UndoCommandb
00000000001e61ec	ldr	w8, [x19, #0x20]
00000000001e61f0	ldr	x9, [x19, #0x18]
00000000001e61f4	str	w8, [x9, #0x68]
00000000001e61f8	ldp	x29, x30, [sp, #0x20]
00000000001e61fc	ldp	x20, x19, [sp, #0x10]
00000000001e6200	ldp	x22, x21, [sp], #0x30
00000000001e6204	ret
00000000001e6208	mov	x19, x0
00000000001e620c	mov	x0, x21
00000000001e6210	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001e6214	mov	x0, x19
00000000001e6218	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoChangeFragmentCount::~UndoChangeFragmentCount()`

- **符号原名**：`__ZN23UndoChangeFragmentCountD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000001ea624	stp	x29, x30, [sp, #-0x10]!
00000000001ea628	mov	x29, sp
00000000001ea62c	bl	__ZN11UndoCommandD2Ev
00000000001ea630	ldp	x29, x30, [sp], #0x10
00000000001ea634	b	0x5759a4 ; symbol stub for: __ZdlPv
```


# 类反汇编规范：`UndoMoveSymbol`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoMoveSymbol::UndoMoveSymbol(CDSymbol*, int)` | 21 | Medium |
| `UndoMoveSymbol::UndoMoveSymbol(CDSymbol*, int)` | 1 | Trivial/Inline |
| `UndoMoveSymbol::Perform()` | 7 | Medium |
| `UndoMoveSymbol::~UndoMoveSymbol()` | 1 | Trivial/Inline |
| `UndoMoveSymbol::~UndoMoveSymbol()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoMoveSymbol::UndoMoveSymbol(CDSymbol*, int)`

- **符号原名**：`__ZN14UndoMoveSymbolC2EP8CDSymboli`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
000000000009da64	stp	x20, x19, [sp, #-0x20]!
000000000009da68	stp	x29, x30, [sp, #0x10]
000000000009da6c	add	x29, sp, #0x10
000000000009da70	mov	x19, x1
000000000009da74	add	x20, x1, #0x118
000000000009da78	ldr	x8, [x1, #0x70]
000000000009da7c	ldr	x1, [x8, #0x8]
000000000009da80	bl	__ZN11UndoCommandC2EP11DocumentMaci
000000000009da84	adrp	x8, 1507 ; 0x680000
000000000009da88	add	x8, x8, #0xd80
000000000009da8c	str	x8, [x0]
000000000009da90	str	x19, [x0, #0x18]
000000000009da94	ldr	q0, [x20]
000000000009da98	str	q0, [x0, #0x20]
000000000009da9c	ldr	q0, [x20, #0x10]
000000000009daa0	str	q0, [x0, #0x30]
000000000009daa4	ldr	q0, [x20, #0x20]
000000000009daa8	str	q0, [x0, #0x40]
000000000009daac	ldp	x29, x30, [sp, #0x10]
000000000009dab0	ldp	x20, x19, [sp], #0x20
000000000009dab4	ret
```

### `UndoMoveSymbol::Perform()`

- **符号原名**：`__ZN14UndoMoveSymbol7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
000000000009dabc	ldr	x8, [x0, #0x18]
000000000009dac0	add	x1, x0, #0x20
000000000009dac4	add	x2, x0, #0x38
000000000009dac8	ldr	x9, [x8]
000000000009dacc	ldr	x3, [x9, #0x450]
000000000009dad0	mov	x0, x8
000000000009dad4	br	x3
```

### `UndoMoveSymbol::~UndoMoveSymbol()`

- **符号原名**：`__ZN14UndoMoveSymbolD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000009e71c	stp	x29, x30, [sp, #-0x10]!
000000000009e720	mov	x29, sp
000000000009e724	bl	__ZN11UndoCommandD2Ev
000000000009e728	ldp	x29, x30, [sp], #0x10
000000000009e72c	b	0x5759a4 ; symbol stub for: __ZdlPv
```


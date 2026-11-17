# 类反汇编规范：`UndoDeleteSymbol`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoDeleteSymbol::Perform()` | 49 | Complex |
| `UndoDeleteSymbol::~UndoDeleteSymbol()` | 16 | Medium |
| `UndoDeleteSymbol::~UndoDeleteSymbol()` | 16 | Medium |
| `UndoDeleteSymbol::~UndoDeleteSymbol()` | 17 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoDeleteSymbol::Perform()`

- **符号原名**：`__ZN16UndoDeleteSymbol7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：49 行

```asm
000000000009b59c	stp	x22, x21, [sp, #-0x30]!
000000000009b5a0	stp	x20, x19, [sp, #0x10]
000000000009b5a4	stp	x29, x30, [sp, #0x20]
000000000009b5a8	add	x29, sp, #0x20
000000000009b5ac	mov	x19, x0
000000000009b5b0	ldr	x0, [x0, #0x18]
000000000009b5b4	mov	w1, #0x0
000000000009b5b8	bl	__ZN8CDObject10SetDeletedEb
000000000009b5bc	ldr	x20, [x19, #0x18]
000000000009b5c0	mov	w0, #0x30
000000000009b5c4	bl	0x5759bc ; symbol stub for: __Znwm
000000000009b5c8	mov	x21, x0
000000000009b5cc	mov	x1, x20
000000000009b5d0	bl	__ZN16UndoCreateObjectC1EP8CDObject
000000000009b5d4	ldr	x8, [x20]
000000000009b5d8	ldr	x8, [x8, #0x1c8]
000000000009b5dc	mov	x0, x20
000000000009b5e0	mov	x1, x21
000000000009b5e4	mov	w2, #0x1
000000000009b5e8	blr	x8
000000000009b5ec	ldr	x1, [x19, #0x18]
000000000009b5f0	ldr	x0, [x1, #0x70]
000000000009b5f4	bl	__ZN4Page12InsertObjectEP8CDSymbol
000000000009b5f8	ldr	x20, [x19, #0x18]
000000000009b5fc	bl	__Z14GetCurrentToolv
000000000009b600	cmp	w0, #0x6
000000000009b604	cset	w1, eq
000000000009b608	ldr	x8, [x20]
000000000009b60c	ldr	x8, [x8, #0x10]
000000000009b610	mov	x0, x20
000000000009b614	blr	x8
000000000009b618	ldr	x1, [x19, #0x18]
000000000009b61c	ldr	x8, [x1, #0x70]
000000000009b620	ldr	x0, [x8, #0x8]
000000000009b624	bl	__ZN12DocumentBase12AddNewObjectEP8CDObject
000000000009b628	ldr	x0, [x19, #0x18]
000000000009b62c	ldr	x8, [x0]
000000000009b630	ldr	x8, [x8, #0x348]
000000000009b634	blr	x8
000000000009b638	str	xzr, [x19, #0x18]
000000000009b63c	ldp	x29, x30, [sp, #0x20]
000000000009b640	ldp	x20, x19, [sp, #0x10]
000000000009b644	ldp	x22, x21, [sp], #0x30
000000000009b648	ret
000000000009b64c	mov	x19, x0
000000000009b650	mov	x0, x21
000000000009b654	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000009b658	mov	x0, x19
000000000009b65c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoDeleteSymbol::~UndoDeleteSymbol()`

- **符号原名**：`__ZN16UndoDeleteSymbolD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
000000000009b6e0	stp	x20, x19, [sp, #-0x20]!
000000000009b6e4	stp	x29, x30, [sp, #0x10]
000000000009b6e8	add	x29, sp, #0x10
000000000009b6ec	mov	x19, x0
000000000009b6f0	adrp	x8, 1509 ; 0x680000
000000000009b6f4	add	x8, x8, #0x898
000000000009b6f8	str	x8, [x0]
000000000009b6fc	ldr	x0, [x0, #0x18]
000000000009b700	cbz	x0, 0x9b710
000000000009b704	ldr	x8, [x0]
000000000009b708	ldr	x8, [x8, #0x8]
000000000009b70c	blr	x8
000000000009b710	mov	x0, x19
000000000009b714	bl	__ZN11UndoCommandD2Ev
000000000009b718	ldp	x29, x30, [sp, #0x10]
000000000009b71c	ldp	x20, x19, [sp], #0x20
000000000009b720	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `UndoDeleteSymbol::~UndoDeleteSymbol()`

- **符号原名**：`__ZN16UndoDeleteSymbolD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
000000000009b660	stp	x20, x19, [sp, #-0x20]!
000000000009b664	stp	x29, x30, [sp, #0x10]
000000000009b668	add	x29, sp, #0x10
000000000009b66c	mov	x19, x0
000000000009b670	adrp	x8, 1509 ; 0x680000
000000000009b674	add	x8, x8, #0x898
000000000009b678	str	x8, [x0]
000000000009b67c	ldr	x0, [x0, #0x18]
000000000009b680	cbz	x0, 0x9b690
000000000009b684	ldr	x8, [x0]
000000000009b688	ldr	x8, [x8, #0x8]
000000000009b68c	blr	x8
000000000009b690	mov	x0, x19
000000000009b694	ldp	x29, x30, [sp, #0x10]
000000000009b698	ldp	x20, x19, [sp], #0x20
000000000009b69c	b	__ZN11UndoCommandD2Ev
```

### `UndoDeleteSymbol::~UndoDeleteSymbol()`

- **符号原名**：`__ZN16UndoDeleteSymbolD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
000000000009b6a0	stp	x20, x19, [sp, #-0x20]!
000000000009b6a4	stp	x29, x30, [sp, #0x10]
000000000009b6a8	add	x29, sp, #0x10
000000000009b6ac	mov	x19, x0
000000000009b6b0	adrp	x8, 1509 ; 0x680000
000000000009b6b4	add	x8, x8, #0x898
000000000009b6b8	str	x8, [x0]
000000000009b6bc	ldr	x0, [x0, #0x18]
000000000009b6c0	cbz	x0, 0x9b6d0
000000000009b6c4	ldr	x8, [x0]
000000000009b6c8	ldr	x8, [x8, #0x8]
000000000009b6cc	blr	x8
000000000009b6d0	mov	x0, x19
000000000009b6d4	ldp	x29, x30, [sp, #0x10]
000000000009b6d8	ldp	x20, x19, [sp], #0x20
000000000009b6dc	b	__ZN11UndoCommandD2Ev
```


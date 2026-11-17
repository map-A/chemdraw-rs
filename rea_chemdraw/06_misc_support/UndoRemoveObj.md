# 类反汇编规范：`UndoRemoveObj`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoRemoveObj::UndoRemoveObj(CDObject*)` | 16 | Medium |
| `UndoRemoveObj::UndoRemoveObj(CDObject*)` | 16 | Medium |
| `UndoRemoveObj::Perform()` | 37 | Complex |
| `UndoRemoveObj::~UndoRemoveObj()` | 1 | Trivial/Inline |
| `UndoRemoveObj::~UndoRemoveObj()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoRemoveObj::Perform()`

- **符号原名**：`__ZN13UndoRemoveObj7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
00000000004cbf70	stp	x22, x21, [sp, #-0x30]!
00000000004cbf74	stp	x20, x19, [sp, #0x10]
00000000004cbf78	stp	x29, x30, [sp, #0x20]
00000000004cbf7c	add	x29, sp, #0x20
00000000004cbf80	mov	x19, x0
00000000004cbf84	mov	w0, #0x28
00000000004cbf88	bl	0x5759bc ; symbol stub for: __Znwm
00000000004cbf8c	mov	x20, x0
00000000004cbf90	ldr	x21, [x19, #0x18]
00000000004cbf94	ldr	x8, [x21, #0x70]
00000000004cbf98	ldr	x1, [x8, #0x8]
00000000004cbf9c	mov	w2, #0xf4
00000000004cbfa0	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000004cbfa4	adrp	x8, 482 ; 0x6ad000
00000000004cbfa8	add	x8, x8, #0xb50
00000000004cbfac	str	x8, [x20]
00000000004cbfb0	ldr	x8, [x21, #0x68]
00000000004cbfb4	stp	x21, x8, [x20, #0x18]
00000000004cbfb8	mov	x0, x19
00000000004cbfbc	mov	x1, x20
00000000004cbfc0	mov	w2, #0x1
00000000004cbfc4	bl	__ZN11UndoCommand12UndoByObjectEPS_b
00000000004cbfc8	ldr	x0, [x19, #0x18]
00000000004cbfcc	ldr	x1, [x0, #0x70]
00000000004cbfd0	ldr	x8, [x0]
00000000004cbfd4	ldr	x8, [x8, #0x360]
00000000004cbfd8	blr	x8
00000000004cbfdc	ldp	x0, x1, [x19, #0x18]
00000000004cbfe0	ldp	x29, x30, [sp, #0x20]
00000000004cbfe4	ldp	x20, x19, [sp, #0x10]
00000000004cbfe8	ldp	x22, x21, [sp], #0x30
00000000004cbfec	b	__ZN8CDObject9SetParentEPS_
00000000004cbff0	mov	x19, x0
00000000004cbff4	mov	x0, x20
00000000004cbff8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004cbffc	mov	x0, x19
00000000004cc000	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoRemoveObj::UndoRemoveObj(CDObject*)`

- **符号原名**：`__ZN13UndoRemoveObjC1EP8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000004cbef0	stp	x20, x19, [sp, #-0x20]!
00000000004cbef4	stp	x29, x30, [sp, #0x10]
00000000004cbef8	add	x29, sp, #0x10
00000000004cbefc	mov	x19, x1
00000000004cbf00	ldr	x8, [x1, #0x70]
00000000004cbf04	ldr	x1, [x8, #0x8]
00000000004cbf08	mov	w2, #0xf4
00000000004cbf0c	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000004cbf10	adrp	x8, 482 ; 0x6ad000
00000000004cbf14	add	x8, x8, #0xb80
00000000004cbf18	str	x8, [x0]
00000000004cbf1c	ldr	x8, [x19, #0x68]
00000000004cbf20	stp	x19, x8, [x0, #0x18]
00000000004cbf24	ldp	x29, x30, [sp, #0x10]
00000000004cbf28	ldp	x20, x19, [sp], #0x20
00000000004cbf2c	ret
```

### `UndoRemoveObj::UndoRemoveObj(CDObject*)`

- **符号原名**：`__ZN13UndoRemoveObjC2EP8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000004cbf30	stp	x20, x19, [sp, #-0x20]!
00000000004cbf34	stp	x29, x30, [sp, #0x10]
00000000004cbf38	add	x29, sp, #0x10
00000000004cbf3c	mov	x19, x1
00000000004cbf40	ldr	x8, [x1, #0x70]
00000000004cbf44	ldr	x1, [x8, #0x8]
00000000004cbf48	mov	w2, #0xf4
00000000004cbf4c	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000004cbf50	adrp	x8, 482 ; 0x6ad000
00000000004cbf54	add	x8, x8, #0xb80
00000000004cbf58	str	x8, [x0]
00000000004cbf5c	ldr	x8, [x19, #0x68]
00000000004cbf60	stp	x19, x8, [x0, #0x18]
00000000004cbf64	ldp	x29, x30, [sp, #0x10]
00000000004cbf68	ldp	x20, x19, [sp], #0x20
00000000004cbf6c	ret
```

### `UndoRemoveObj::~UndoRemoveObj()`

- **符号原名**：`__ZN13UndoRemoveObjD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000004cf33c	stp	x29, x30, [sp, #-0x10]!
00000000004cf340	mov	x29, sp
00000000004cf344	bl	__ZN11UndoCommandD2Ev
00000000004cf348	ldp	x29, x30, [sp], #0x10
00000000004cf34c	b	0x5759a4 ; symbol stub for: __ZdlPv
```


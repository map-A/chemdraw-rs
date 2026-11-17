# 类反汇编规范：`UndoSetAtomNum`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoSetAtomNum::UndoSetAtomNum(CDAtom*)` | 34 | Complex |
| `UndoSetAtomNum::~UndoSetAtomNum()` | 1 | Trivial/Inline |
| `UndoSetAtomNum::~UndoSetAtomNum()` | 5 | Medium |
| `UndoSetAtomNum::Perform()` | 4 | Trivial/Inline |
| `UndoSetAtomNum::~UndoSetAtomNum()` | 16 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoSetAtomNum::UndoSetAtomNum(CDAtom*)`

- **符号原名**：`__ZN14UndoSetAtomNumC2EP6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：34 行

```asm
000000000024a480	stp	x20, x19, [sp, #-0x20]!
000000000024a484	stp	x29, x30, [sp, #0x10]
000000000024a488	add	x29, sp, #0x10
000000000024a48c	mov	x20, x1
000000000024a490	mov	x19, x0
000000000024a494	ldr	x8, [x1, #0x70]
000000000024a498	ldr	x1, [x8, #0x8]
000000000024a49c	mov	w2, #0xd2
000000000024a4a0	bl	__ZN11UndoCommandC2EP11DocumentMaci
000000000024a4a4	adrp	x8, 1099 ; 0x695000
000000000024a4a8	add	x8, x8, #0xb10
000000000024a4ac	add	x8, x8, #0x10
000000000024a4b0	str	x8, [x0]
000000000024a4b4	str	x20, [x0, #0x18]
000000000024a4b8	add	x0, x0, #0x20
000000000024a4bc	ldrsb	w8, [x20, #0x137]
000000000024a4c0	tbnz	w8, #0x1f, 0x24a4dc
000000000024a4c4	add	x8, x20, #0x120
000000000024a4c8	ldr	q0, [x8]
000000000024a4cc	ldr	x8, [x8, #0x10]
000000000024a4d0	str	x8, [x0, #0x10]
000000000024a4d4	str	q0, [x0]
000000000024a4d8	b	0x24a4e4
000000000024a4dc	ldp	x1, x2, [x20, #0x120]
000000000024a4e0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000024a4e4	mov	x0, x19
000000000024a4e8	ldp	x29, x30, [sp, #0x10]
000000000024a4ec	ldp	x20, x19, [sp], #0x20
000000000024a4f0	ret
000000000024a4f4	mov	x20, x0
000000000024a4f8	mov	x0, x19
000000000024a4fc	bl	__ZN11UndoCommandD2Ev
000000000024a500	mov	x0, x20
000000000024a504	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoSetAtomNum::~UndoSetAtomNum()`

- **符号原名**：`__ZN14UndoSetAtomNumD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
000000000024a530	stp	x20, x19, [sp, #-0x20]!
000000000024a534	stp	x29, x30, [sp, #0x10]
000000000024a538	add	x29, sp, #0x10
000000000024a53c	mov	x19, x0
000000000024a540	adrp	x8, 1099 ; 0x695000
000000000024a544	add	x8, x8, #0xb10
000000000024a548	add	x8, x8, #0x10
000000000024a54c	str	x8, [x0]
000000000024a550	ldrsb	w8, [x0, #0x37]
000000000024a554	tbz	w8, #0x1f, 0x24a560
000000000024a558	ldr	x0, [x19, #0x20]
000000000024a55c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000024a560	mov	x0, x19
000000000024a564	ldp	x29, x30, [sp, #0x10]
000000000024a568	ldp	x20, x19, [sp], #0x20
000000000024a56c	b	__ZN11UndoCommandD2Ev
```

### `UndoSetAtomNum::~UndoSetAtomNum()`

- **符号原名**：`__ZN14UndoSetAtomNumD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000024a50c	stp	x29, x30, [sp, #-0x10]!
000000000024a510	mov	x29, sp
000000000024a514	bl	__ZN14UndoSetAtomNumD2Ev
000000000024a518	ldp	x29, x30, [sp], #0x10
000000000024a51c	b	0x5759a4 ; symbol stub for: __ZdlPv
```


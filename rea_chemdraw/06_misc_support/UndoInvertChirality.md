# 类反汇编规范：`UndoInvertChirality`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoInvertChirality::~UndoInvertChirality()` | 1 | Trivial/Inline |
| `UndoInvertChirality::~UndoInvertChirality()` | 5 | Medium |
| `UndoInvertChirality::Perform()` | 34 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoInvertChirality::Perform()`

- **符号原名**：`__ZN19UndoInvertChirality7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：34 行

```asm
000000000024aad0	stp	x22, x21, [sp, #-0x30]!
000000000024aad4	stp	x20, x19, [sp, #0x10]
000000000024aad8	stp	x29, x30, [sp, #0x20]
000000000024aadc	add	x29, sp, #0x20
000000000024aae0	mov	x19, x0
000000000024aae4	ldr	x20, [x0, #0x18]
000000000024aae8	mov	w0, #0x20
000000000024aaec	bl	0x5759bc ; symbol stub for: __Znwm
000000000024aaf0	mov	x21, x0
000000000024aaf4	ldr	x8, [x20, #0x70]
000000000024aaf8	ldr	x1, [x8, #0x8]
000000000024aafc	mov	w2, #0xd2
000000000024ab00	bl	__ZN11UndoCommandC2EP11DocumentMaci
000000000024ab04	adrp	x8, 1099 ; 0x695000
000000000024ab08	add	x8, x8, #0xba0
000000000024ab0c	add	x8, x8, #0x10
000000000024ab10	str	x8, [x21]
000000000024ab14	str	x20, [x21, #0x18]
000000000024ab18	ldr	x8, [x20]
000000000024ab1c	ldr	x8, [x8, #0x1c8]
000000000024ab20	mov	x0, x20
000000000024ab24	mov	x1, x21
000000000024ab28	mov	w2, #0x1
000000000024ab2c	blr	x8
000000000024ab30	ldr	x0, [x19, #0x18]
000000000024ab34	ldp	x29, x30, [sp, #0x20]
000000000024ab38	ldp	x20, x19, [sp, #0x10]
000000000024ab3c	ldp	x22, x21, [sp], #0x30
000000000024ab40	b	__ZN6CDAtom15InvertChiralityEv
000000000024ab44	mov	x19, x0
000000000024ab48	mov	x0, x21
000000000024ab4c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000024ab50	mov	x0, x19
000000000024ab54	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoInvertChirality::~UndoInvertChirality()`

- **符号原名**：`__ZN19UndoInvertChiralityD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000024aabc	stp	x29, x30, [sp, #-0x10]!
000000000024aac0	mov	x29, sp
000000000024aac4	bl	__ZN11UndoCommandD2Ev
000000000024aac8	ldp	x29, x30, [sp], #0x10
000000000024aacc	b	0x5759a4 ; symbol stub for: __ZdlPv
```


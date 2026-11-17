# 类反汇编规范：`UndoChangeShowScale`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoChangeShowScale::UndoChangeShowScale(CDPlateBase*)` | 28 | Medium |
| `UndoChangeShowScale::~UndoChangeShowScale()` | 1 | Trivial/Inline |
| `UndoChangeShowScale::~UndoChangeShowScale()` | 5 | Medium |
| `UndoChangeShowScale::Perform()` | 6 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoChangeShowScale::UndoChangeShowScale(CDPlateBase*)`

- **符号原名**：`__ZN19UndoChangeShowScaleC2EP11CDPlateBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
0000000000340a3c	stp	x20, x19, [sp, #-0x20]!
0000000000340a40	stp	x29, x30, [sp, #0x10]
0000000000340a44	add	x29, sp, #0x10
0000000000340a48	mov	x20, x1
0000000000340a4c	mov	x19, x0
0000000000340a50	ldr	x8, [x1, #0x70]
0000000000340a54	ldr	x1, [x8, #0x8]
0000000000340a58	mov	w2, #0x115
0000000000340a5c	bl	__ZN11UndoCommandC2EP11DocumentMaci
0000000000340a60	adrp	x8, 862 ; 0x69e000
0000000000340a64	add	x8, x8, #0xe90
0000000000340a68	add	x8, x8, #0x10
0000000000340a6c	str	x8, [x0]
0000000000340a70	str	x20, [x0, #0x18]
0000000000340a74	ldr	x8, [x20]
0000000000340a78	ldr	x8, [x8, #0x558]
0000000000340a7c	mov	x0, x20
0000000000340a80	blr	x8
0000000000340a84	strb	w0, [x19, #0x20]
0000000000340a88	mov	x0, x19
0000000000340a8c	ldp	x29, x30, [sp, #0x10]
0000000000340a90	ldp	x20, x19, [sp], #0x20
0000000000340a94	ret
0000000000340a98	mov	x20, x0
0000000000340a9c	mov	x0, x19
0000000000340aa0	bl	__ZN11UndoCommandD2Ev
0000000000340aa4	mov	x0, x20
0000000000340aa8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoChangeShowScale::Perform()`

- **符号原名**：`__ZN19UndoChangeShowScale7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
0000000000340ac4	ldr	x8, [x0, #0x18]
0000000000340ac8	ldrb	w1, [x0, #0x20]
0000000000340acc	ldr	x9, [x8]
0000000000340ad0	ldr	x2, [x9, #0x550]
0000000000340ad4	mov	x0, x8
0000000000340ad8	br	x2
```

### `UndoChangeShowScale::~UndoChangeShowScale()`

- **符号原名**：`__ZN19UndoChangeShowScaleD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000340ab0	stp	x29, x30, [sp, #-0x10]!
0000000000340ab4	mov	x29, sp
0000000000340ab8	bl	__ZN11UndoCommandD2Ev
0000000000340abc	ldp	x29, x30, [sp], #0x10
0000000000340ac0	b	0x5759a4 ; symbol stub for: __ZdlPv
```


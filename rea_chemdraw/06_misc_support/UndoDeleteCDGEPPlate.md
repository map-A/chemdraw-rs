# 类反汇编规范：`UndoDeleteCDGEPPlate`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoDeleteCDGEPPlate::Perform()` | 57 | Complex |
| `UndoDeleteCDGEPPlate::~UndoDeleteCDGEPPlate()` | 17 | Medium |
| `UndoDeleteCDGEPPlate::~UndoDeleteCDGEPPlate()` | 18 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoDeleteCDGEPPlate::Perform()`

- **符号原名**：`__ZN20UndoDeleteCDGEPPlate7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：57 行

```asm
00000000001d760c	stp	x22, x21, [sp, #-0x30]!
00000000001d7610	stp	x20, x19, [sp, #0x10]
00000000001d7614	stp	x29, x30, [sp, #0x20]
00000000001d7618	add	x29, sp, #0x20
00000000001d761c	ldr	x21, [x0, #0x18]
00000000001d7620	cbz	x21, 0x1d76cc
00000000001d7624	mov	x19, x0
00000000001d7628	adrp	x1, 1223 ; 0x69e000
00000000001d762c	add	x1, x1, #0xde8
00000000001d7630	adrp	x2, 1223 ; 0x69e000
00000000001d7634	add	x2, x2, #0x7a8
00000000001d7638	mov	x0, x21
00000000001d763c	mov	x3, #0x0
00000000001d7640	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000001d7644	cbz	x0, 0x1d76cc
00000000001d7648	mov	x20, x0
00000000001d764c	mov	x0, x21
00000000001d7650	mov	w1, #0x0
00000000001d7654	bl	__ZN8CDObject10SetDeletedEb
00000000001d7658	ldr	x21, [x19, #0x18]
00000000001d765c	mov	w0, #0x30
00000000001d7660	bl	0x5759bc ; symbol stub for: __Znwm
00000000001d7664	mov	x22, x0
00000000001d7668	mov	x1, x21
00000000001d766c	bl	__ZN16UndoCreateObjectC1EP8CDObject
00000000001d7670	ldr	x8, [x21]
00000000001d7674	ldr	x8, [x8, #0x1c8]
00000000001d7678	mov	x0, x21
00000000001d767c	mov	x1, x22
00000000001d7680	mov	w2, #0x1
00000000001d7684	blr	x8
00000000001d7688	ldr	x8, [x19, #0x18]
00000000001d768c	ldr	x0, [x8, #0x70]
00000000001d7690	mov	x1, x20
00000000001d7694	bl	__ZN4Page12InsertObjectEP10CDGEPPlate
00000000001d7698	ldr	x20, [x19, #0x18]
00000000001d769c	bl	__Z14GetCurrentToolv
00000000001d76a0	cmp	w0, #0x6
00000000001d76a4	cset	w1, eq
00000000001d76a8	ldr	x8, [x20]
00000000001d76ac	ldr	x8, [x8, #0x10]
00000000001d76b0	mov	x0, x20
00000000001d76b4	blr	x8
00000000001d76b8	ldr	x1, [x19, #0x18]
00000000001d76bc	ldr	x8, [x1, #0x70]
00000000001d76c0	ldr	x0, [x8, #0x8]
00000000001d76c4	bl	__ZN12DocumentBase12AddNewObjectEP8CDObject
00000000001d76c8	str	xzr, [x19, #0x18]
00000000001d76cc	ldp	x29, x30, [sp, #0x20]
00000000001d76d0	ldp	x20, x19, [sp, #0x10]
00000000001d76d4	ldp	x22, x21, [sp], #0x30
00000000001d76d8	ret
00000000001d76dc	mov	x19, x0
00000000001d76e0	mov	x0, x22
00000000001d76e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001d76e8	mov	x0, x19
00000000001d76ec	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoDeleteCDGEPPlate::~UndoDeleteCDGEPPlate()`

- **符号原名**：`__ZN20UndoDeleteCDGEPPlateD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
00000000001d78a4	stp	x20, x19, [sp, #-0x20]!
00000000001d78a8	stp	x29, x30, [sp, #0x10]
00000000001d78ac	add	x29, sp, #0x10
00000000001d78b0	mov	x19, x0
00000000001d78b4	adrp	x8, 1207 ; 0x68e000
00000000001d78b8	add	x8, x8, #0x890
00000000001d78bc	add	x8, x8, #0x10
00000000001d78c0	str	x8, [x0]
00000000001d78c4	ldr	x0, [x0, #0x18]
00000000001d78c8	cbz	x0, 0x1d78d8
00000000001d78cc	ldr	x8, [x0]
00000000001d78d0	ldr	x8, [x8, #0x8]
00000000001d78d4	blr	x8
00000000001d78d8	mov	x0, x19
00000000001d78dc	bl	__ZN11UndoCommandD2Ev
00000000001d78e0	ldp	x29, x30, [sp, #0x10]
00000000001d78e4	ldp	x20, x19, [sp], #0x20
00000000001d78e8	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `UndoDeleteCDGEPPlate::~UndoDeleteCDGEPPlate()`

- **符号原名**：`__ZN20UndoDeleteCDGEPPlateD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000001d7860	stp	x20, x19, [sp, #-0x20]!
00000000001d7864	stp	x29, x30, [sp, #0x10]
00000000001d7868	add	x29, sp, #0x10
00000000001d786c	mov	x19, x0
00000000001d7870	adrp	x8, 1207 ; 0x68e000
00000000001d7874	add	x8, x8, #0x890
00000000001d7878	add	x8, x8, #0x10
00000000001d787c	str	x8, [x0]
00000000001d7880	ldr	x0, [x0, #0x18]
00000000001d7884	cbz	x0, 0x1d7894
00000000001d7888	ldr	x8, [x0]
00000000001d788c	ldr	x8, [x8, #0x8]
00000000001d7890	blr	x8
00000000001d7894	mov	x0, x19
00000000001d7898	ldp	x29, x30, [sp, #0x10]
00000000001d789c	ldp	x20, x19, [sp], #0x20
00000000001d78a0	b	__ZN11UndoCommandD2Ev
```


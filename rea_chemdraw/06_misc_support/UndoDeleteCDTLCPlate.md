# 类反汇编规范：`UndoDeleteCDTLCPlate`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoDeleteCDTLCPlate::Perform()` | 57 | Complex |
| `UndoDeleteCDTLCPlate::~UndoDeleteCDTLCPlate()` | 17 | Medium |
| `UndoDeleteCDTLCPlate::~UndoDeleteCDTLCPlate()` | 18 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoDeleteCDTLCPlate::Perform()`

- **符号原名**：`__ZN20UndoDeleteCDTLCPlate7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：57 行

```asm
00000000001d76f0	stp	x22, x21, [sp, #-0x30]!
00000000001d76f4	stp	x20, x19, [sp, #0x10]
00000000001d76f8	stp	x29, x30, [sp, #0x20]
00000000001d76fc	add	x29, sp, #0x20
00000000001d7700	ldr	x21, [x0, #0x18]
00000000001d7704	cbz	x21, 0x1d77b0
00000000001d7708	mov	x19, x0
00000000001d770c	adrp	x1, 1223 ; 0x69e000
00000000001d7710	add	x1, x1, #0xde8
00000000001d7714	adrp	x2, 1231 ; 0x6a6000
00000000001d7718	add	x2, x2, #0xc78
00000000001d771c	mov	x0, x21
00000000001d7720	mov	x3, #0x0
00000000001d7724	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000001d7728	cbz	x0, 0x1d77b0
00000000001d772c	mov	x20, x0
00000000001d7730	mov	x0, x21
00000000001d7734	mov	w1, #0x0
00000000001d7738	bl	__ZN8CDObject10SetDeletedEb
00000000001d773c	ldr	x21, [x19, #0x18]
00000000001d7740	mov	w0, #0x30
00000000001d7744	bl	0x5759bc ; symbol stub for: __Znwm
00000000001d7748	mov	x22, x0
00000000001d774c	mov	x1, x21
00000000001d7750	bl	__ZN16UndoCreateObjectC1EP8CDObject
00000000001d7754	ldr	x8, [x21]
00000000001d7758	ldr	x8, [x8, #0x1c8]
00000000001d775c	mov	x0, x21
00000000001d7760	mov	x1, x22
00000000001d7764	mov	w2, #0x1
00000000001d7768	blr	x8
00000000001d776c	ldr	x8, [x19, #0x18]
00000000001d7770	ldr	x0, [x8, #0x70]
00000000001d7774	mov	x1, x20
00000000001d7778	bl	__ZN4Page12InsertObjectEP10CDTLCPlate
00000000001d777c	ldr	x20, [x19, #0x18]
00000000001d7780	bl	__Z14GetCurrentToolv
00000000001d7784	cmp	w0, #0x6
00000000001d7788	cset	w1, eq
00000000001d778c	ldr	x8, [x20]
00000000001d7790	ldr	x8, [x8, #0x10]
00000000001d7794	mov	x0, x20
00000000001d7798	blr	x8
00000000001d779c	ldr	x1, [x19, #0x18]
00000000001d77a0	ldr	x8, [x1, #0x70]
00000000001d77a4	ldr	x0, [x8, #0x8]
00000000001d77a8	bl	__ZN12DocumentBase12AddNewObjectEP8CDObject
00000000001d77ac	str	xzr, [x19, #0x18]
00000000001d77b0	ldp	x29, x30, [sp, #0x20]
00000000001d77b4	ldp	x20, x19, [sp, #0x10]
00000000001d77b8	ldp	x22, x21, [sp], #0x30
00000000001d77bc	ret
00000000001d77c0	mov	x19, x0
00000000001d77c4	mov	x0, x22
00000000001d77c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001d77cc	mov	x0, x19
00000000001d77d0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoDeleteCDTLCPlate::~UndoDeleteCDTLCPlate()`

- **符号原名**：`__ZN20UndoDeleteCDTLCPlateD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
00000000001d7818	stp	x20, x19, [sp, #-0x20]!
00000000001d781c	stp	x29, x30, [sp, #0x10]
00000000001d7820	add	x29, sp, #0x10
00000000001d7824	mov	x19, x0
00000000001d7828	adrp	x8, 1207 ; 0x68e000
00000000001d782c	add	x8, x8, #0x890
00000000001d7830	add	x8, x8, #0x10
00000000001d7834	str	x8, [x0]
00000000001d7838	ldr	x0, [x0, #0x18]
00000000001d783c	cbz	x0, 0x1d784c
00000000001d7840	ldr	x8, [x0]
00000000001d7844	ldr	x8, [x8, #0x8]
00000000001d7848	blr	x8
00000000001d784c	mov	x0, x19
00000000001d7850	bl	__ZN11UndoCommandD2Ev
00000000001d7854	ldp	x29, x30, [sp, #0x10]
00000000001d7858	ldp	x20, x19, [sp], #0x20
00000000001d785c	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `UndoDeleteCDTLCPlate::~UndoDeleteCDTLCPlate()`

- **符号原名**：`__ZN20UndoDeleteCDTLCPlateD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000001d77d4	stp	x20, x19, [sp, #-0x20]!
00000000001d77d8	stp	x29, x30, [sp, #0x10]
00000000001d77dc	add	x29, sp, #0x10
00000000001d77e0	mov	x19, x0
00000000001d77e4	adrp	x8, 1207 ; 0x68e000
00000000001d77e8	add	x8, x8, #0x890
00000000001d77ec	add	x8, x8, #0x10
00000000001d77f0	str	x8, [x0]
00000000001d77f4	ldr	x0, [x0, #0x18]
00000000001d77f8	cbz	x0, 0x1d7808
00000000001d77fc	ldr	x8, [x0]
00000000001d7800	ldr	x8, [x8, #0x8]
00000000001d7804	blr	x8
00000000001d7808	mov	x0, x19
00000000001d780c	ldp	x29, x30, [sp, #0x10]
00000000001d7810	ldp	x20, x19, [sp], #0x20
00000000001d7814	b	__ZN11UndoCommandD2Ev
```


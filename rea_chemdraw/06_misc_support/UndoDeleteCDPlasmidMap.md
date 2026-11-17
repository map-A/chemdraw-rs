# 类反汇编规范：`UndoDeleteCDPlasmidMap`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoDeleteCDPlasmidMap::Perform()` | 56 | Complex |
| `UndoDeleteCDPlasmidMap::~UndoDeleteCDPlasmidMap()` | 16 | Medium |
| `UndoDeleteCDPlasmidMap::~UndoDeleteCDPlasmidMap()` | 17 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoDeleteCDPlasmidMap::Perform()`

- **符号原名**：`__ZN22UndoDeleteCDPlasmidMap7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：56 行

```asm
00000000003e81a4	sub	sp, sp, #0x50
00000000003e81a8	stp	x22, x21, [sp, #0x20]
00000000003e81ac	stp	x20, x19, [sp, #0x30]
00000000003e81b0	stp	x29, x30, [sp, #0x40]
00000000003e81b4	add	x29, sp, #0x40
00000000003e81b8	mov	x19, x0
00000000003e81bc	ldr	x0, [x0, #0x18]
00000000003e81c0	mov	w1, #0x0
00000000003e81c4	bl	__ZN8CDObject10SetDeletedEb
00000000003e81c8	ldr	x20, [x19, #0x18]
00000000003e81cc	mov	w0, #0x30
00000000003e81d0	bl	0x5759bc ; symbol stub for: __Znwm
00000000003e81d4	mov	x21, x0
00000000003e81d8	mov	x1, x20
00000000003e81dc	bl	__ZN16UndoCreateObjectC1EP8CDObject
00000000003e81e0	ldr	x8, [x20]
00000000003e81e4	ldr	x8, [x8, #0x1c8]
00000000003e81e8	mov	x0, x20
00000000003e81ec	mov	x1, x21
00000000003e81f0	mov	w2, #0x1
00000000003e81f4	blr	x8
00000000003e81f8	ldr	x1, [x19, #0x18]
00000000003e81fc	ldr	x0, [x1, #0x70]
00000000003e8200	bl	__ZN4Page12InsertObjectEP12CDPlasmidMap
00000000003e8204	ldr	x20, [x19, #0x18]
00000000003e8208	bl	__Z14GetCurrentToolv
00000000003e820c	cmp	w0, #0x6
00000000003e8210	cset	w1, eq
00000000003e8214	ldr	x8, [x20]
00000000003e8218	ldr	x8, [x8, #0x10]
00000000003e821c	mov	x0, x20
00000000003e8220	blr	x8
00000000003e8224	ldr	x1, [x19, #0x18]
00000000003e8228	ldr	x8, [x1, #0x70]
00000000003e822c	ldr	x0, [x8, #0x8]
00000000003e8230	bl	__ZN12DocumentBase12AddNewObjectEP8CDObject
00000000003e8234	ldr	x0, [x19, #0x18]
00000000003e8238	ldr	x20, [x0, #0x70]
00000000003e823c	ldr	x8, [x0]
00000000003e8240	ldr	x9, [x8, #0x1d0]
00000000003e8244	mov	x8, sp
00000000003e8248	blr	x9
00000000003e824c	mov	x1, sp
00000000003e8250	mov	x0, x20
00000000003e8254	bl	__ZNK4Page11InvalWindowERKN2cs12RectTemplateIdEE
00000000003e8258	str	xzr, [x19, #0x18]
00000000003e825c	ldp	x29, x30, [sp, #0x40]
00000000003e8260	ldp	x20, x19, [sp, #0x30]
00000000003e8264	ldp	x22, x21, [sp, #0x20]
00000000003e8268	add	sp, sp, #0x50
00000000003e826c	ret
00000000003e8270	mov	x19, x0
00000000003e8274	mov	x0, x21
00000000003e8278	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003e827c	mov	x0, x19
00000000003e8280	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoDeleteCDPlasmidMap::~UndoDeleteCDPlasmidMap()`

- **符号原名**：`__ZN22UndoDeleteCDPlasmidMapD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000003eb8a8	stp	x20, x19, [sp, #-0x20]!
00000000003eb8ac	stp	x29, x30, [sp, #0x10]
00000000003eb8b0	add	x29, sp, #0x10
00000000003eb8b4	mov	x19, x0
00000000003eb8b8	adrp	x8, 699 ; 0x6a6000
00000000003eb8bc	add	x8, x8, #0x3b0
00000000003eb8c0	str	x8, [x0]
00000000003eb8c4	ldr	x0, [x0, #0x18]
00000000003eb8c8	cbz	x0, 0x3eb8d8
00000000003eb8cc	ldr	x8, [x0]
00000000003eb8d0	ldr	x8, [x8, #0x8]
00000000003eb8d4	blr	x8
00000000003eb8d8	mov	x0, x19
00000000003eb8dc	bl	__ZN11UndoCommandD2Ev
00000000003eb8e0	ldp	x29, x30, [sp, #0x10]
00000000003eb8e4	ldp	x20, x19, [sp], #0x20
00000000003eb8e8	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `UndoDeleteCDPlasmidMap::~UndoDeleteCDPlasmidMap()`

- **符号原名**：`__ZN22UndoDeleteCDPlasmidMapD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000003eb868	stp	x20, x19, [sp, #-0x20]!
00000000003eb86c	stp	x29, x30, [sp, #0x10]
00000000003eb870	add	x29, sp, #0x10
00000000003eb874	mov	x19, x0
00000000003eb878	adrp	x8, 699 ; 0x6a6000
00000000003eb87c	add	x8, x8, #0x3b0
00000000003eb880	str	x8, [x0]
00000000003eb884	ldr	x0, [x0, #0x18]
00000000003eb888	cbz	x0, 0x3eb898
00000000003eb88c	ldr	x8, [x0]
00000000003eb890	ldr	x8, [x8, #0x8]
00000000003eb894	blr	x8
00000000003eb898	mov	x0, x19
00000000003eb89c	ldp	x29, x30, [sp, #0x10]
00000000003eb8a0	ldp	x20, x19, [sp], #0x20
00000000003eb8a4	b	__ZN11UndoCommandD2Ev
```


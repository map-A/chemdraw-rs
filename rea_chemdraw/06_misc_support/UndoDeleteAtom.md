# 类反汇编规范：`UndoDeleteAtom`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoDeleteAtom::UndoDeleteAtom(CDAtom*)` | 17 | Medium |
| `UndoDeleteAtom::UndoDeleteAtom(CDAtom*)` | 17 | Medium |
| `UndoDeleteAtom::Perform()` | 76 | Complex |
| `UndoDeleteAtom::~UndoDeleteAtom()` | 16 | Medium |
| `UndoDeleteAtom::~UndoDeleteAtom()` | 16 | Medium |
| `UndoDeleteAtom::~UndoDeleteAtom()` | 17 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoDeleteAtom::Perform()`

- **符号原名**：`__ZN14UndoDeleteAtom7PerformEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：76 行

```asm
0000000000018504	sub	sp, sp, #0x50
0000000000018508	stp	x22, x21, [sp, #0x20]
000000000001850c	stp	x20, x19, [sp, #0x30]
0000000000018510	stp	x29, x30, [sp, #0x40]
0000000000018514	add	x29, sp, #0x40
0000000000018518	mov	x19, x0
000000000001851c	ldr	x20, [x0, #0x18]
0000000000018520	mov	w0, #0x30
0000000000018524	bl	0x5759bc ; symbol stub for: __Znwm
0000000000018528	mov	x21, x0
000000000001852c	mov	x1, x20
0000000000018530	bl	__ZN16UndoCreateObjectC1EP8CDObject
0000000000018534	ldr	x8, [x20]
0000000000018538	ldr	x8, [x8, #0x1c8]
000000000001853c	mov	x0, x20
0000000000018540	mov	x1, x21
0000000000018544	mov	w2, #0x1
0000000000018548	blr	x8
000000000001854c	mov	x0, x19
0000000000018550	bl	__ZN14UndoAtomValues7PerformEv
0000000000018554	ldr	x0, [x19, #0x18]
0000000000018558	ldr	w8, [x19, #0x74]
000000000001855c	str	w8, [x0, #0xf0]
0000000000018560	stp	xzr, xzr, [sp, #0x8]
0000000000018564	str	xzr, [sp, #0x18]
0000000000018568	add	x1, sp, #0x8
000000000001856c	bl	__ZN6CDAtom16SetChemicalBondsERKNSt3__16vectorIP6CDBondNS0_9allocatorIS3_EEEE
0000000000018570	ldr	x0, [sp, #0x8]
0000000000018574	cbz	x0, 0x18580
0000000000018578	str	x0, [sp, #0x10]
000000000001857c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000018580	ldr	x0, [x19, #0x18]
0000000000018584	str	xzr, [x0, #0xf8]
0000000000018588	mov	w1, #0x0
000000000001858c	bl	__ZN8CDObject10SetDeletedEb
0000000000018590	ldr	x1, [x19, #0x18]
0000000000018594	ldr	x0, [x1, #0x70]
0000000000018598	bl	__ZN4Page12InsertObjectEP6CDAtom
000000000001859c	ldr	x20, [x19, #0x18]
00000000000185a0	bl	__Z14GetCurrentToolv
00000000000185a4	cmp	w0, #0x6
00000000000185a8	cset	w1, eq
00000000000185ac	ldr	x8, [x20]
00000000000185b0	ldr	x8, [x8, #0x10]
00000000000185b4	mov	x0, x20
00000000000185b8	blr	x8
00000000000185bc	ldr	x1, [x19, #0x18]
00000000000185c0	ldr	x8, [x1, #0x70]
00000000000185c4	ldr	x0, [x8, #0x8]
00000000000185c8	bl	__ZN12DocumentBase12AddNewObjectEP8CDObject
00000000000185cc	ldr	x0, [x19, #0x18]
00000000000185d0	ldr	x8, [x0]
00000000000185d4	ldr	x8, [x8, #0x348]
00000000000185d8	blr	x8
00000000000185dc	ldr	x0, [x19, #0x18]
00000000000185e0	ldr	x8, [x0]
00000000000185e4	ldr	x8, [x8, #0xb0]
00000000000185e8	blr	x8
00000000000185ec	ldr	x0, [x19, #0x18]
00000000000185f0	bl	__ZN6CDAtom14InvalBetaBondsEv
00000000000185f4	str	xzr, [x19, #0x18]
00000000000185f8	ldp	x29, x30, [sp, #0x40]
00000000000185fc	ldp	x20, x19, [sp, #0x30]
0000000000018600	ldp	x22, x21, [sp, #0x20]
0000000000018604	add	sp, sp, #0x50
0000000000018608	ret
000000000001860c	mov	x19, x0
0000000000018610	ldr	x0, [sp, #0x8]
0000000000018614	cbz	x0, 0x1862c
0000000000018618	str	x0, [sp, #0x10]
000000000001861c	b	0x18628
0000000000018620	mov	x19, x0
0000000000018624	mov	x0, x21
0000000000018628	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001862c	mov	x0, x19
0000000000018630	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UndoDeleteAtom::UndoDeleteAtom(CDAtom*)`

- **符号原名**：`__ZN14UndoDeleteAtomC2EP6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
000000000001847c	stp	x20, x19, [sp, #-0x20]!
0000000000018480	stp	x29, x30, [sp, #0x10]
0000000000018484	add	x29, sp, #0x10
0000000000018488	mov	x19, x1
000000000001848c	mov	w1, #0xcf
0000000000018490	mov	x2, x19
0000000000018494	bl	__ZN14UndoAtomValuesC2EiP6CDAtom
0000000000018498	adrp	x8, 1636 ; 0x67c000
000000000001849c	add	x8, x8, #0xd8
00000000000184a0	str	x8, [x0]
00000000000184a4	ldr	w8, [x19, #0xf0]
00000000000184a8	str	w8, [x0, #0x74]
00000000000184ac	ldr	x8, [x19, #0x30]
00000000000184b0	str	x8, [x0, #0x78]
00000000000184b4	ldp	x29, x30, [sp, #0x10]
00000000000184b8	ldp	x20, x19, [sp], #0x20
00000000000184bc	ret
```

### `UndoDeleteAtom::UndoDeleteAtom(CDAtom*)`

- **符号原名**：`__ZN14UndoDeleteAtomC1EP6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000000184c0	stp	x20, x19, [sp, #-0x20]!
00000000000184c4	stp	x29, x30, [sp, #0x10]
00000000000184c8	add	x29, sp, #0x10
00000000000184cc	mov	x19, x1
00000000000184d0	mov	w1, #0xcf
00000000000184d4	mov	x2, x19
00000000000184d8	bl	__ZN14UndoAtomValuesC2EiP6CDAtom
00000000000184dc	adrp	x8, 1636 ; 0x67c000
00000000000184e0	add	x8, x8, #0xd8
00000000000184e4	str	x8, [x0]
00000000000184e8	ldr	w8, [x19, #0xf0]
00000000000184ec	str	w8, [x0, #0x74]
00000000000184f0	ldr	x8, [x19, #0x30]
00000000000184f4	str	x8, [x0, #0x78]
00000000000184f8	ldp	x29, x30, [sp, #0x10]
00000000000184fc	ldp	x20, x19, [sp], #0x20
0000000000018500	ret
```

### `UndoDeleteAtom::~UndoDeleteAtom()`

- **符号原名**：`__ZN14UndoDeleteAtomD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000000186b4	stp	x20, x19, [sp, #-0x20]!
00000000000186b8	stp	x29, x30, [sp, #0x10]
00000000000186bc	add	x29, sp, #0x10
00000000000186c0	mov	x19, x0
00000000000186c4	adrp	x8, 1636 ; 0x67c000
00000000000186c8	add	x8, x8, #0xd8
00000000000186cc	str	x8, [x0]
00000000000186d0	ldr	x0, [x0, #0x18]
00000000000186d4	cbz	x0, 0x186e4
00000000000186d8	ldr	x8, [x0]
00000000000186dc	ldr	x8, [x8, #0x8]
00000000000186e0	blr	x8
00000000000186e4	mov	x0, x19
00000000000186e8	bl	__ZN11UndoCommandD2Ev
00000000000186ec	ldp	x29, x30, [sp, #0x10]
00000000000186f0	ldp	x20, x19, [sp], #0x20
00000000000186f4	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `UndoDeleteAtom::~UndoDeleteAtom()`

- **符号原名**：`__ZN14UndoDeleteAtomD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
0000000000018634	stp	x20, x19, [sp, #-0x20]!
0000000000018638	stp	x29, x30, [sp, #0x10]
000000000001863c	add	x29, sp, #0x10
0000000000018640	mov	x19, x0
0000000000018644	adrp	x8, 1636 ; 0x67c000
0000000000018648	add	x8, x8, #0xd8
000000000001864c	str	x8, [x0]
0000000000018650	ldr	x0, [x0, #0x18]
0000000000018654	cbz	x0, 0x18664
0000000000018658	ldr	x8, [x0]
000000000001865c	ldr	x8, [x8, #0x8]
0000000000018660	blr	x8
0000000000018664	mov	x0, x19
0000000000018668	ldp	x29, x30, [sp, #0x10]
000000000001866c	ldp	x20, x19, [sp], #0x20
0000000000018670	b	__ZN11UndoCommandD2Ev
```

### `UndoDeleteAtom::~UndoDeleteAtom()`

- **符号原名**：`__ZN14UndoDeleteAtomD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
0000000000018674	stp	x20, x19, [sp, #-0x20]!
0000000000018678	stp	x29, x30, [sp, #0x10]
000000000001867c	add	x29, sp, #0x10
0000000000018680	mov	x19, x0
0000000000018684	adrp	x8, 1636 ; 0x67c000
0000000000018688	add	x8, x8, #0xd8
000000000001868c	str	x8, [x0]
0000000000018690	ldr	x0, [x0, #0x18]
0000000000018694	cbz	x0, 0x186a4
0000000000018698	ldr	x8, [x0]
000000000001869c	ldr	x8, [x8, #0x8]
00000000000186a0	blr	x8
00000000000186a4	mov	x0, x19
00000000000186a8	ldp	x29, x30, [sp, #0x10]
00000000000186ac	ldp	x20, x19, [sp], #0x20
00000000000186b0	b	__ZN11UndoCommandD2Ev
```


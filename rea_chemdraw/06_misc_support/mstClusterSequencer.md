# 类反汇编规范：`mstClusterSequencer`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `mstClusterSequencer::AddMolecule(int)` | 25 | Medium |
| `mstClusterSequencer::UseHitlist(HitList const&, cs::csVirtualProgressDialog*)` | 72 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `mstClusterSequencer::UseHitlist(HitList const&, cs::csVirtualProgressDialog*)`

- **符号原名**：`__ZN19mstClusterSequencer10UseHitlistERK7HitListPN2cs23csVirtualProgressDialogE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：72 行

```asm
000000000022fbb0	sub	sp, sp, #0xa0
000000000022fbb4	stp	x24, x23, [sp, #0x60]
000000000022fbb8	stp	x22, x21, [sp, #0x70]
000000000022fbbc	stp	x20, x19, [sp, #0x80]
000000000022fbc0	stp	x29, x30, [sp, #0x90]
000000000022fbc4	add	x29, sp, #0x90
000000000022fbc8	mov	x19, x2
000000000022fbcc	mov	x20, x1
000000000022fbd0	mov	x21, x0
000000000022fbd4	cbz	x2, 0x22fbf8
000000000022fbd8	ldp	x9, x8, [x20, #0x8]
000000000022fbdc	sub	x8, x8, x9
000000000022fbe0	lsr	x2, x8, #2
000000000022fbe4	ldr	x8, [x19]
000000000022fbe8	ldr	x8, [x8, #0x40]
000000000022fbec	mov	x0, x19
000000000022fbf0	mov	w1, #0x1
000000000022fbf4	blr	x8
000000000022fbf8	ldp	x8, x9, [x20, #0x8]
000000000022fbfc	str	x8, [x20, #0x20]
000000000022fc00	cmp	x8, x9
000000000022fc04	b.eq	0x22fc98
000000000022fc08	ldr	w24, [x8]
000000000022fc0c	cmn	w24, #0x1
000000000022fc10	b.eq	0x22fc98
000000000022fc14	add	x22, x21, #0x8
000000000022fc18	mov	w23, #0x1
000000000022fc1c	ldr	x0, [x21, #0x20]
000000000022fc20	add	x8, sp, #0x8
000000000022fc24	mov	x1, x24
000000000022fc28	mov	w2, #0x1
000000000022fc2c	bl	__ZNK9MolDB_Mst19GetSimilarityScreenEiNS_13MissingActionE
000000000022fc30	add	x2, sp, #0x8
000000000022fc34	mov	x0, x22
000000000022fc38	mov	x1, x24
000000000022fc3c	bl	__ZN14ccClusterMaker11AddMoleculeEiRK5ccSet
000000000022fc40	add	x0, sp, #0x8
000000000022fc44	bl	__ZN5ccSetD1Ev
000000000022fc48	cbz	x19, 0x22fc68
000000000022fc4c	ldr	x8, [x19]
000000000022fc50	ldr	x8, [x8, #0x78]
000000000022fc54	mov	x0, x19
000000000022fc58	mov	x1, x23
000000000022fc5c	mov	w2, #0x0
000000000022fc60	blr	x8
000000000022fc64	tbz	w0, #0x0, 0x22fcb4
000000000022fc68	ldr	x8, [x20, #0x20]
000000000022fc6c	add	x9, x8, #0x4
000000000022fc70	ldp	x11, x10, [x20, #0x8]
000000000022fc74	cmp	x8, x10
000000000022fc78	csel	x8, x11, x9, eq
000000000022fc7c	str	x8, [x20, #0x20]
000000000022fc80	cmp	x8, x10
000000000022fc84	b.eq	0x22fc98
000000000022fc88	ldr	w24, [x8]
000000000022fc8c	add	w23, w23, #0x1
000000000022fc90	cmn	w24, #0x1
000000000022fc94	b.ne	0x22fc1c
000000000022fc98	mov	w0, #0x1
000000000022fc9c	ldp	x29, x30, [sp, #0x90]
000000000022fca0	ldp	x20, x19, [sp, #0x80]
000000000022fca4	ldp	x22, x21, [sp, #0x70]
000000000022fca8	ldp	x24, x23, [sp, #0x60]
000000000022fcac	add	sp, sp, #0xa0
000000000022fcb0	ret
000000000022fcb4	mov	w0, #0x0
000000000022fcb8	b	0x22fc9c
000000000022fcbc	mov	x19, x0
000000000022fcc0	add	x0, sp, #0x8
000000000022fcc4	bl	__ZN5ccSetD1Ev
000000000022fcc8	mov	x0, x19
000000000022fccc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `mstClusterSequencer::AddMolecule(int)`

- **符号原名**：`__ZN19mstClusterSequencer11AddMoleculeEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
000000000022fb4c	sub	sp, sp, #0x80
000000000022fb50	stp	x20, x19, [sp, #0x60]
000000000022fb54	stp	x29, x30, [sp, #0x70]
000000000022fb58	add	x29, sp, #0x70
000000000022fb5c	mov	x19, x1
000000000022fb60	mov	x20, x0
000000000022fb64	ldr	x0, [x0, #0x20]
000000000022fb68	add	x8, sp, #0x8
000000000022fb6c	mov	w2, #0x1
000000000022fb70	bl	__ZNK9MolDB_Mst19GetSimilarityScreenEiNS_13MissingActionE
000000000022fb74	add	x0, x20, #0x8
000000000022fb78	add	x2, sp, #0x8
000000000022fb7c	mov	x1, x19
000000000022fb80	bl	__ZN14ccClusterMaker11AddMoleculeEiRK5ccSet
000000000022fb84	add	x0, sp, #0x8
000000000022fb88	bl	__ZN5ccSetD1Ev
000000000022fb8c	ldp	x29, x30, [sp, #0x70]
000000000022fb90	ldp	x20, x19, [sp, #0x60]
000000000022fb94	add	sp, sp, #0x80
000000000022fb98	ret
000000000022fb9c	mov	x19, x0
000000000022fba0	add	x0, sp, #0x8
000000000022fba4	bl	__ZN5ccSetD1Ev
000000000022fba8	mov	x0, x19
000000000022fbac	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```


# 类反汇编规范：`mstClusterMaker`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `mstClusterMaker::AddMolecule(int)` | 25 | Medium |
| `mstClusterMaker::UseHitlist(HitList const&, cs::csVirtualProgressDialog*)` | 71 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `mstClusterMaker::UseHitlist(HitList const&, cs::csVirtualProgressDialog*)`

- **符号原名**：`__ZN15mstClusterMaker10UseHitlistERK7HitListPN2cs23csVirtualProgressDialogE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：71 行

```asm
000000000022fa30	sub	sp, sp, #0xa0
000000000022fa34	stp	x24, x23, [sp, #0x60]
000000000022fa38	stp	x22, x21, [sp, #0x70]
000000000022fa3c	stp	x20, x19, [sp, #0x80]
000000000022fa40	stp	x29, x30, [sp, #0x90]
000000000022fa44	add	x29, sp, #0x90
000000000022fa48	mov	x19, x2
000000000022fa4c	mov	x20, x1
000000000022fa50	mov	x21, x0
000000000022fa54	cbz	x2, 0x22fa78
000000000022fa58	ldp	x9, x8, [x20, #0x8]
000000000022fa5c	sub	x8, x8, x9
000000000022fa60	lsr	x2, x8, #2
000000000022fa64	ldr	x8, [x19]
000000000022fa68	ldr	x8, [x8, #0x40]
000000000022fa6c	mov	x0, x19
000000000022fa70	mov	w1, #0x1
000000000022fa74	blr	x8
000000000022fa78	ldp	x8, x9, [x20, #0x8]
000000000022fa7c	str	x8, [x20, #0x20]
000000000022fa80	cmp	x8, x9
000000000022fa84	b.eq	0x22fb14
000000000022fa88	ldr	w23, [x8]
000000000022fa8c	cmn	w23, #0x1
000000000022fa90	b.eq	0x22fb14
000000000022fa94	mov	w22, #0x1
000000000022fa98	ldr	x0, [x21, #0x10]
000000000022fa9c	add	x8, sp, #0x8
000000000022faa0	mov	x1, x23
000000000022faa4	mov	w2, #0x1
000000000022faa8	bl	__ZNK9MolDB_Mst19GetSimilarityScreenEiNS_13MissingActionE
000000000022faac	add	x2, sp, #0x8
000000000022fab0	mov	x0, x21
000000000022fab4	mov	x1, x23
000000000022fab8	bl	__ZN14ccClusterMaker11AddMoleculeEiRK5ccSet
000000000022fabc	add	x0, sp, #0x8
000000000022fac0	bl	__ZN5ccSetD1Ev
000000000022fac4	cbz	x19, 0x22fae4
000000000022fac8	ldr	x8, [x19]
000000000022facc	ldr	x8, [x8, #0x78]
000000000022fad0	mov	x0, x19
000000000022fad4	mov	x1, x22
000000000022fad8	mov	w2, #0x0
000000000022fadc	blr	x8
000000000022fae0	tbz	w0, #0x0, 0x22fb30
000000000022fae4	ldr	x8, [x20, #0x20]
000000000022fae8	add	x9, x8, #0x4
000000000022faec	ldp	x11, x10, [x20, #0x8]
000000000022faf0	cmp	x8, x10
000000000022faf4	csel	x8, x11, x9, eq
000000000022faf8	str	x8, [x20, #0x20]
000000000022fafc	cmp	x8, x10
000000000022fb00	b.eq	0x22fb14
000000000022fb04	ldr	w23, [x8]
000000000022fb08	add	w22, w22, #0x1
000000000022fb0c	cmn	w23, #0x1
000000000022fb10	b.ne	0x22fa98
000000000022fb14	mov	w0, #0x1
000000000022fb18	ldp	x29, x30, [sp, #0x90]
000000000022fb1c	ldp	x20, x19, [sp, #0x80]
000000000022fb20	ldp	x22, x21, [sp, #0x70]
000000000022fb24	ldp	x24, x23, [sp, #0x60]
000000000022fb28	add	sp, sp, #0xa0
000000000022fb2c	ret
000000000022fb30	mov	w0, #0x0
000000000022fb34	b	0x22fb18
000000000022fb38	mov	x19, x0
000000000022fb3c	add	x0, sp, #0x8
000000000022fb40	bl	__ZN5ccSetD1Ev
000000000022fb44	mov	x0, x19
000000000022fb48	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `mstClusterMaker::AddMolecule(int)`

- **符号原名**：`__ZN15mstClusterMaker11AddMoleculeEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
000000000022f9cc	sub	sp, sp, #0x80
000000000022f9d0	stp	x20, x19, [sp, #0x60]
000000000022f9d4	stp	x29, x30, [sp, #0x70]
000000000022f9d8	add	x29, sp, #0x70
000000000022f9dc	mov	x19, x1
000000000022f9e0	mov	x20, x0
000000000022f9e4	ldr	x0, [x0, #0x10]
000000000022f9e8	add	x8, sp, #0x8
000000000022f9ec	mov	w2, #0x1
000000000022f9f0	bl	__ZNK9MolDB_Mst19GetSimilarityScreenEiNS_13MissingActionE
000000000022f9f4	add	x2, sp, #0x8
000000000022f9f8	mov	x0, x20
000000000022f9fc	mov	x1, x19
000000000022fa00	bl	__ZN14ccClusterMaker11AddMoleculeEiRK5ccSet
000000000022fa04	add	x0, sp, #0x8
000000000022fa08	bl	__ZN5ccSetD1Ev
000000000022fa0c	ldp	x29, x30, [sp, #0x70]
000000000022fa10	ldp	x20, x19, [sp, #0x60]
000000000022fa14	add	sp, sp, #0x80
000000000022fa18	ret
000000000022fa1c	mov	x19, x0
000000000022fa20	add	x0, sp, #0x8
000000000022fa24	bl	__ZN5ccSetD1Ev
000000000022fa28	mov	x0, x19
000000000022fa2c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```


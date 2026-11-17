# 类反汇编规范：`ccCreateMap_BondFromAtom`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccCreateMap_BondFromAtom::ccCreateMap_BondFromAtom(ccMolecule const&)` | 59 | Complex |
| `ccCreateMap_BondFromAtom::ccCreateMap_BondFromAtom(ccMolecule const&)` | 1 | Trivial/Inline |
| `ccCreateMap_BondFromAtom::ApplyAtomMap(ccMolecule const&, std::__1::vector<int, std::__1::allocator<int>> const&)` | 44 | Complex |
| `ccCreateMap_BondFromAtom::FindFormerBond(int, int) const` | 21 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccCreateMap_BondFromAtom::ccCreateMap_BondFromAtom(ccMolecule const&)`

- **符号原名**：`__ZN24ccCreateMap_BondFromAtomC2ERK10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：59 行

```asm
000000000049c024	stp	x22, x21, [sp, #-0x30]!
000000000049c028	stp	x20, x19, [sp, #0x10]
000000000049c02c	stp	x29, x30, [sp, #0x20]
000000000049c030	add	x29, sp, #0x20
000000000049c034	mov	x20, x1
000000000049c038	mov	x19, x0
000000000049c03c	ldr	x8, [x1]
000000000049c040	ldr	x8, [x8, #0x138]
000000000049c044	mov	x0, x1
000000000049c048	blr	x8
000000000049c04c	sxtw	x1, w0
000000000049c050	adrp	x2, 1227 ; 0x967000
000000000049c054	add	x2, x2, #0xd8
000000000049c058	mov	x0, x19
000000000049c05c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2EmRKi
000000000049c060	ldr	x8, [x20]
000000000049c064	ldr	x8, [x8, #0x138]
000000000049c068	mov	x0, x20
000000000049c06c	blr	x8
000000000049c070	add	x21, x19, #0x18
000000000049c074	sxtw	x1, w0
000000000049c078	mov	x0, x21
000000000049c07c	bl	__ZNSt3__16vectorINS_4pairIiiEENS_9allocatorIS2_EEEC2Em
000000000049c080	mov	x22, #0x0
000000000049c084	ldr	x8, [x20]
000000000049c088	ldr	x8, [x8, #0x138]
000000000049c08c	mov	x0, x20
000000000049c090	blr	x8
000000000049c094	cmp	x22, w0, sxtw
000000000049c098	b.ge	0x49c0c4
000000000049c09c	ldr	x8, [x20]
000000000049c0a0	ldr	x8, [x8, #0x1a8]
000000000049c0a4	mov	x0, x20
000000000049c0a8	mov	x1, x22
000000000049c0ac	blr	x8
000000000049c0b0	ldr	x8, [x21]
000000000049c0b4	ldur	d0, [x0, #0x14]
000000000049c0b8	str	d0, [x8, x22, lsl #3]
000000000049c0bc	add	x22, x22, #0x1
000000000049c0c0	b	0x49c084
000000000049c0c4	mov	x0, x19
000000000049c0c8	ldp	x29, x30, [sp, #0x20]
000000000049c0cc	ldp	x20, x19, [sp, #0x10]
000000000049c0d0	ldp	x22, x21, [sp], #0x30
000000000049c0d4	ret
000000000049c0d8	mov	x20, x0
000000000049c0dc	b	0x49c0f8
000000000049c0e0	b	0x49c0e4
000000000049c0e4	mov	x20, x0
000000000049c0e8	ldr	x0, [x21]
000000000049c0ec	cbz	x0, 0x49c0f8
000000000049c0f0	str	x0, [x19, #0x20]
000000000049c0f4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000049c0f8	ldr	x0, [x19]
000000000049c0fc	cbz	x0, 0x49c108
000000000049c100	str	x0, [x19, #0x8]
000000000049c104	bl	0x889280 ; symbol stub for: __ZdlPv
000000000049c108	mov	x0, x20
000000000049c10c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccCreateMap_BondFromAtom::ApplyAtomMap(ccMolecule const&, std::__1::vector<int, std::__1::allocator<int>> const&)`

- **符号原名**：`__ZN24ccCreateMap_BondFromAtom12ApplyAtomMapERK10ccMoleculeRKNSt3__16vectorIiNS3_9allocatorIiEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
000000000049c114	stp	x26, x25, [sp, #-0x50]!
000000000049c118	stp	x24, x23, [sp, #0x10]
000000000049c11c	stp	x22, x21, [sp, #0x20]
000000000049c120	stp	x20, x19, [sp, #0x30]
000000000049c124	stp	x29, x30, [sp, #0x40]
000000000049c128	add	x29, sp, #0x40
000000000049c12c	ldp	x24, x8, [x0, #0x18]
000000000049c130	cmp	x24, x8
000000000049c134	b.eq	0x49c1ac
000000000049c138	mov	x19, x2
000000000049c13c	mov	x20, x1
000000000049c140	mov	x21, x0
000000000049c144	mov	x25, #0x0
000000000049c148	ldr	x8, [x19]
000000000049c14c	ldpsw	x9, x10, [x24]
000000000049c150	ldr	w23, [x8, x9, lsl #2]
000000000049c154	ldr	w22, [x8, x10, lsl #2]
000000000049c158	cmn	w23, #0x1
000000000049c15c	ccmn	w22, #0x1, #0x4, ne
000000000049c160	b.eq	0x49c198
000000000049c164	mov	x0, x20
000000000049c168	mov	w1, #0x20
000000000049c16c	mov	w2, #0x10
000000000049c170	mov	w3, #0x0
000000000049c174	mov	x4, #0x0
000000000049c178	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000049c17c	mov	x1, x23
000000000049c180	mov	x2, x22
000000000049c184	bl	__ZNK5ccAdj8FindBondEii
000000000049c188	cmn	w0, #0x1
000000000049c18c	b.eq	0x49c198
000000000049c190	ldr	x8, [x21]
000000000049c194	str	w0, [x8, x25]
000000000049c198	ldr	x8, [x21, #0x20]
000000000049c19c	add	x25, x25, #0x4
000000000049c1a0	add	x24, x24, #0x8
000000000049c1a4	cmp	x24, x8
000000000049c1a8	b.ne	0x49c148
000000000049c1ac	ldp	x29, x30, [sp, #0x40]
000000000049c1b0	ldp	x20, x19, [sp, #0x30]
000000000049c1b4	ldp	x22, x21, [sp, #0x20]
000000000049c1b8	ldp	x24, x23, [sp, #0x10]
000000000049c1bc	ldp	x26, x25, [sp], #0x50
000000000049c1c0	ret
```

### `ccCreateMap_BondFromAtom::FindFormerBond(int, int) const`

- **符号原名**：`__ZNK24ccCreateMap_BondFromAtom14FindFormerBondEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
000000000049c1c4	ldp	x8, x9, [x0, #0x18]
000000000049c1c8	cmp	x8, x9
000000000049c1cc	b.eq	0x49c210
000000000049c1d0	mov	w0, #0x0
000000000049c1d4	ldr	w10, [x8]
000000000049c1d8	cmp	w10, w1
000000000049c1dc	b.ne	0x49c1ec
000000000049c1e0	ldr	w11, [x8, #0x4]
000000000049c1e4	cmp	w11, w2
000000000049c1e8	b.eq	0x49c214
000000000049c1ec	cmp	w10, w2
000000000049c1f0	b.ne	0x49c200
000000000049c1f4	ldr	w10, [x8, #0x4]
000000000049c1f8	cmp	w10, w1
000000000049c1fc	b.eq	0x49c214
000000000049c200	add	x8, x8, #0x8
000000000049c204	add	w0, w0, #0x1
000000000049c208	cmp	x8, x9
000000000049c20c	b.ne	0x49c1d4
000000000049c210	mov	w0, #-0x1
000000000049c214	ret
```


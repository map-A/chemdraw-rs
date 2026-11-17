# 类反汇编规范：`ccComponentAtom`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccComponentAtom::IsLegal() const` | 19 | Medium |
| `ccComponentAtom::GetAtom() const` | 24 | Medium |
| `ccComponentAtom::GetAtom()` | 24 | Medium |
| `ccComponentAtom::Natch() const` | 29 | Medium |
| `ccComponentAtom::Aatch(int) const` | 33 | Complex |
| `ccComponentAtom::Batch(int) const` | 33 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccComponentAtom::Aatch(int) const`

- **符号原名**：`__ZNK15ccComponentAtom5AatchEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：33 行

```asm
00000000002ef180	stp	x22, x21, [sp, #-0x30]!
00000000002ef184	stp	x20, x19, [sp, #0x10]
00000000002ef188	stp	x29, x30, [sp, #0x20]
00000000002ef18c	add	x29, sp, #0x20
00000000002ef190	mov	x20, x0
00000000002ef194	ldr	x0, [x0]
00000000002ef198	cbz	x0, 0x2ef1f0
00000000002ef19c	ldr	w21, [x20, #0x8]
00000000002ef1a0	tbnz	w21, #0x1f, 0x2ef1f0
00000000002ef1a4	mov	x19, x1
00000000002ef1a8	ldr	x8, [x0]
00000000002ef1ac	ldr	x8, [x8, #0x130]
00000000002ef1b0	blr	x8
00000000002ef1b4	cmp	w0, w21
00000000002ef1b8	b.le	0x2ef1f0
00000000002ef1bc	ldr	x0, [x20]
00000000002ef1c0	mov	w1, #0x20
00000000002ef1c4	mov	w2, #0x10
00000000002ef1c8	mov	w3, #0x0
00000000002ef1cc	mov	x4, #0x0
00000000002ef1d0	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000002ef1d4	ldrsw	x8, [x20, #0x8]
00000000002ef1d8	ldr	x9, [x0, #0x38]
00000000002ef1dc	mov	w10, #0x38
00000000002ef1e0	smaddl	x8, w8, w10, x9
00000000002ef1e4	ldr	x8, [x8, #0x28]
00000000002ef1e8	ldr	w0, [x8, w19, sxtw #2]
00000000002ef1ec	b	0x2ef1f4
00000000002ef1f0	mov	w0, #-0x1
00000000002ef1f4	ldp	x29, x30, [sp, #0x20]
00000000002ef1f8	ldp	x20, x19, [sp, #0x10]
00000000002ef1fc	ldp	x22, x21, [sp], #0x30
00000000002ef200	ret
```

### `ccComponentAtom::Batch(int) const`

- **符号原名**：`__ZNK15ccComponentAtom5BatchEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：33 行

```asm
00000000002ef204	stp	x22, x21, [sp, #-0x30]!
00000000002ef208	stp	x20, x19, [sp, #0x10]
00000000002ef20c	stp	x29, x30, [sp, #0x20]
00000000002ef210	add	x29, sp, #0x20
00000000002ef214	mov	x20, x0
00000000002ef218	ldr	x0, [x0]
00000000002ef21c	cbz	x0, 0x2ef274
00000000002ef220	ldr	w21, [x20, #0x8]
00000000002ef224	tbnz	w21, #0x1f, 0x2ef274
00000000002ef228	mov	x19, x1
00000000002ef22c	ldr	x8, [x0]
00000000002ef230	ldr	x8, [x8, #0x130]
00000000002ef234	blr	x8
00000000002ef238	cmp	w0, w21
00000000002ef23c	b.le	0x2ef274
00000000002ef240	ldr	x0, [x20]
00000000002ef244	mov	w1, #0x20
00000000002ef248	mov	w2, #0x10
00000000002ef24c	mov	w3, #0x0
00000000002ef250	mov	x4, #0x0
00000000002ef254	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000002ef258	ldrsw	x8, [x20, #0x8]
00000000002ef25c	ldr	x9, [x0, #0x38]
00000000002ef260	mov	w10, #0x38
00000000002ef264	smaddl	x8, w8, w10, x9
00000000002ef268	ldr	x8, [x8, #0x30]
00000000002ef26c	ldr	w0, [x8, w19, sxtw #2]
00000000002ef270	b	0x2ef278
00000000002ef274	mov	w0, #-0x1
00000000002ef278	ldp	x29, x30, [sp, #0x20]
00000000002ef27c	ldp	x20, x19, [sp, #0x10]
00000000002ef280	ldp	x22, x21, [sp], #0x30
00000000002ef284	ret
```

### `ccComponentAtom::Natch() const`

- **符号原名**：`__ZNK15ccComponentAtom5NatchEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：29 行

```asm
00000000002ef10c	stp	x20, x19, [sp, #-0x20]!
00000000002ef110	stp	x29, x30, [sp, #0x10]
00000000002ef114	add	x29, sp, #0x10
00000000002ef118	mov	x19, x0
00000000002ef11c	ldr	x0, [x0]
00000000002ef120	cbz	x0, 0x2ef174
00000000002ef124	ldr	w20, [x19, #0x8]
00000000002ef128	tbnz	w20, #0x1f, 0x2ef170
00000000002ef12c	ldr	x8, [x0]
00000000002ef130	ldr	x8, [x8, #0x130]
00000000002ef134	blr	x8
00000000002ef138	cmp	w0, w20
00000000002ef13c	b.le	0x2ef170
00000000002ef140	ldr	x0, [x19]
00000000002ef144	mov	w1, #0x20
00000000002ef148	mov	w2, #0x10
00000000002ef14c	mov	w3, #0x0
00000000002ef150	mov	x4, #0x0
00000000002ef154	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000002ef158	ldrsw	x8, [x19, #0x8]
00000000002ef15c	ldr	x9, [x0, #0x38]
00000000002ef160	mov	w10, #0x38
00000000002ef164	smull	x8, w8, w10
00000000002ef168	ldr	w0, [x9, x8]
00000000002ef16c	b	0x2ef174
00000000002ef170	mov	w0, #0x0
00000000002ef174	ldp	x29, x30, [sp, #0x10]
00000000002ef178	ldp	x20, x19, [sp], #0x20
00000000002ef17c	ret
```

### `ccComponentAtom::GetAtom() const`

- **符号原名**：`__ZNK15ccComponentAtom7GetAtomEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
00000000002ef04c	stp	x20, x19, [sp, #-0x20]!
00000000002ef050	stp	x29, x30, [sp, #0x10]
00000000002ef054	add	x29, sp, #0x10
00000000002ef058	mov	x19, x0
00000000002ef05c	ldr	x0, [x0]
00000000002ef060	cbz	x0, 0x2ef09c
00000000002ef064	ldr	w20, [x19, #0x8]
00000000002ef068	tbnz	w20, #0x1f, 0x2ef09c
00000000002ef06c	ldr	x8, [x0]
00000000002ef070	ldr	x8, [x8, #0x130]
00000000002ef074	blr	x8
00000000002ef078	cmp	w0, w20
00000000002ef07c	b.le	0x2ef09c
00000000002ef080	ldr	x0, [x19]
00000000002ef084	ldr	w1, [x19, #0x8]
00000000002ef088	ldr	x8, [x0]
00000000002ef08c	ldr	x2, [x8, #0x190]
00000000002ef090	ldp	x29, x30, [sp, #0x10]
00000000002ef094	ldp	x20, x19, [sp], #0x20
00000000002ef098	br	x2
00000000002ef09c	mov	x0, #0x0
00000000002ef0a0	ldp	x29, x30, [sp, #0x10]
00000000002ef0a4	ldp	x20, x19, [sp], #0x20
00000000002ef0a8	ret
```

### `ccComponentAtom::GetAtom()`

- **符号原名**：`__ZN15ccComponentAtom7GetAtomEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
00000000002ef0ac	stp	x20, x19, [sp, #-0x20]!
00000000002ef0b0	stp	x29, x30, [sp, #0x10]
00000000002ef0b4	add	x29, sp, #0x10
00000000002ef0b8	mov	x19, x0
00000000002ef0bc	ldr	x0, [x0]
00000000002ef0c0	cbz	x0, 0x2ef0fc
00000000002ef0c4	ldr	w20, [x19, #0x8]
00000000002ef0c8	tbnz	w20, #0x1f, 0x2ef0fc
00000000002ef0cc	ldr	x8, [x0]
00000000002ef0d0	ldr	x8, [x8, #0x130]
00000000002ef0d4	blr	x8
00000000002ef0d8	cmp	w0, w20
00000000002ef0dc	b.le	0x2ef0fc
00000000002ef0e0	ldr	x0, [x19]
00000000002ef0e4	ldr	w1, [x19, #0x8]
00000000002ef0e8	ldr	x8, [x0]
00000000002ef0ec	ldr	x2, [x8, #0x190]
00000000002ef0f0	ldp	x29, x30, [sp, #0x10]
00000000002ef0f4	ldp	x20, x19, [sp], #0x20
00000000002ef0f8	br	x2
00000000002ef0fc	mov	x0, #0x0
00000000002ef100	ldp	x29, x30, [sp, #0x10]
00000000002ef104	ldp	x20, x19, [sp], #0x20
00000000002ef108	ret
```

### `ccComponentAtom::IsLegal() const`

- **符号原名**：`__ZNK15ccComponentAtom7IsLegalEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
00000000002ef000	stp	x20, x19, [sp, #-0x20]!
00000000002ef004	stp	x29, x30, [sp, #0x10]
00000000002ef008	add	x29, sp, #0x10
00000000002ef00c	mov	x8, x0
00000000002ef010	ldr	x0, [x0]
00000000002ef014	cbz	x0, 0x2ef040
00000000002ef018	ldr	w19, [x8, #0x8]
00000000002ef01c	tbnz	w19, #0x1f, 0x2ef03c
00000000002ef020	ldr	x8, [x0]
00000000002ef024	ldr	x8, [x8, #0x130]
00000000002ef028	blr	x8
00000000002ef02c	cmp	w0, w19
00000000002ef030	b.le	0x2ef03c
00000000002ef034	mov	w0, #0x1
00000000002ef038	b	0x2ef040
00000000002ef03c	mov	w0, #0x0
00000000002ef040	ldp	x29, x30, [sp, #0x10]
00000000002ef044	ldp	x20, x19, [sp], #0x20
00000000002ef048	ret
```


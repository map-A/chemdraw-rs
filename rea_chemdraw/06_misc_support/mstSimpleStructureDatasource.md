# 类反汇编规范：`mstSimpleStructureDatasource`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：20

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `mstSimpleStructureDatasource::GetNumStructures() const` | 4 | Trivial/Inline |
| `mstSimpleStructureDatasource::GetStructure(int, ccErr**) const` | 3 | Trivial/Inline |
| `mstSimpleStructureDatasource::GetDatabaseFilename() const` | 4 | Trivial/Inline |
| `mstSimpleStructureDatasource::IsViable() const` | 6 | Medium |
| `mstSimpleStructureDatasource::IsReadOnly() const` | 7 | Medium |
| `mstSimpleStructureDatasource::mstSimpleStructureDatasource()` | 10 | Medium |
| `mstSimpleStructureDatasource::mstSimpleStructureDatasource()` | 10 | Medium |
| `mstSimpleStructureDatasource::mstSimpleStructureDatasource(MolDB_Mst&, bool, TransferOwnership, ccErr**)` | 30 | Medium |
| `mstSimpleStructureDatasource::Attach(MolDB_Mst&, bool)` | 26 | Medium |
| `mstSimpleStructureDatasource::mstSimpleStructureDatasource(MolDB_Mst&, bool, TransferOwnership, ccErr**)` | 1 | Trivial/Inline |
| `mstSimpleStructureDatasource::mstSimpleStructureDatasource(MolDB_Mst const&, bool, TransferOwnership, ccErr**)` | 19 | Medium |
| `mstSimpleStructureDatasource::Attach(MolDB_Mst const&, bool)` | 18 | Medium |
| `mstSimpleStructureDatasource::mstSimpleStructureDatasource(MolDB_Mst const&, bool, TransferOwnership, ccErr**)` | 19 | Medium |
| `mstSimpleStructureDatasource::mstSimpleStructureDatasource(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool, TransferOwnership, ccErr**)` | 27 | Medium |
| `mstSimpleStructureDatasource::Attach(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool, ccErr**)` | 60 | Complex |
| `mstSimpleStructureDatasource::mstSimpleStructureDatasource(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool, TransferOwnership, ccErr**)` | 1 | Trivial/Inline |
| `mstSimpleStructureDatasource::~mstSimpleStructureDatasource()` | 19 | Medium |
| `mstSimpleStructureDatasource::Detach()` | 15 | Medium |
| `mstSimpleStructureDatasource::~mstSimpleStructureDatasource()` | 1 | Trivial/Inline |
| `mstSimpleStructureDatasource::~mstSimpleStructureDatasource()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `mstSimpleStructureDatasource::Attach(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool, ccErr**)`

- **符号原名**：`__ZN28mstSimpleStructureDatasource6AttachERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：60 行

```asm
000000000050efbc	sub	sp, sp, #0x50
000000000050efc0	stp	x24, x23, [sp, #0x10]
000000000050efc4	stp	x22, x21, [sp, #0x20]
000000000050efc8	stp	x20, x19, [sp, #0x30]
000000000050efcc	stp	x29, x30, [sp, #0x40]
000000000050efd0	add	x29, sp, #0x40
000000000050efd4	mov	x21, x3
000000000050efd8	mov	x19, x2
000000000050efdc	mov	x22, x1
000000000050efe0	mov	x20, x0
000000000050efe4	ldrb	w8, [x0, #0x20]
000000000050efe8	cbz	w8, 0x50f000
000000000050efec	ldr	x0, [x20, #0x18]
000000000050eff0	cbz	x0, 0x50f000
000000000050eff4	ldr	x8, [x0]
000000000050eff8	ldr	x8, [x8, #0x8]
000000000050effc	blr	x8
000000000050f000	str	xzr, [x20, #0x18]
000000000050f004	mov	w0, #0xb8
000000000050f008	bl	0x889298 ; symbol stub for: __Znwm
000000000050f00c	mov	x23, x0
000000000050f010	bl	__ZN9MolDB_MstC1Ev
000000000050f014	str	x23, [x20, #0x18]
000000000050f018	ldrb	w24, [x20, #0x21]
000000000050f01c	mov	x0, sp
000000000050f020	mov	x1, #0x0
000000000050f024	mov	x2, #0x0
000000000050f028	bl	__ZN11MstSecurityC1EPKcS1_
000000000050f02c	ldr	x8, [x23]
000000000050f030	ldr	x8, [x8, #0x18]
000000000050f034	mov	x5, sp
000000000050f038	mov	x0, x23
000000000050f03c	mov	x1, x22
000000000050f040	mov	x2, x21
000000000050f044	mov	x3, x24
000000000050f048	mov	w4, #0x0
000000000050f04c	blr	x8
000000000050f050	mov	x21, x0
000000000050f054	mov	x0, sp
000000000050f058	bl	__ZN11MstSecurityD1Ev
000000000050f05c	tbz	w21, #0x0, 0x50f06c
000000000050f060	mov	w8, #0x1
000000000050f064	strb	w8, [x20, #0x20]
000000000050f068	strb	w19, [x20, #0x21]
000000000050f06c	mov	x0, x21
000000000050f070	ldp	x29, x30, [sp, #0x40]
000000000050f074	ldp	x20, x19, [sp, #0x30]
000000000050f078	ldp	x22, x21, [sp, #0x20]
000000000050f07c	ldp	x24, x23, [sp, #0x10]
000000000050f080	add	sp, sp, #0x50
000000000050f084	ret
000000000050f088	mov	x19, x0
000000000050f08c	mov	x0, sp
000000000050f090	bl	__ZN11MstSecurityD1Ev
000000000050f094	b	0x50f0a4
000000000050f098	mov	x19, x0
000000000050f09c	mov	x0, x23
000000000050f0a0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000050f0a4	mov	x0, x19
000000000050f0a8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `mstSimpleStructureDatasource::mstSimpleStructureDatasource(MolDB_Mst&, bool, TransferOwnership, ccErr**)`

- **符号原名**：`__ZN28mstSimpleStructureDatasourceC2ER9MolDB_Mstb17TransferOwnershipPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
000000000050ed8c	stp	x22, x21, [sp, #-0x30]!
000000000050ed90	stp	x20, x19, [sp, #0x10]
000000000050ed94	stp	x29, x30, [sp, #0x20]
000000000050ed98	add	x29, sp, #0x20
000000000050ed9c	mov	x20, x3
000000000050eda0	mov	x21, x2
000000000050eda4	mov	x22, x1
000000000050eda8	mov	x19, x0
000000000050edac	bl	__ZN8ccObjectC2Ev
000000000050edb0	adrp	x8, 1212 ; 0x9ca000
000000000050edb4	add	x8, x8, #0xf28
000000000050edb8	str	x8, [x0]
000000000050edbc	str	xzr, [x0, #0x18]
000000000050edc0	mov	x1, x22
000000000050edc4	mov	x2, x21
000000000050edc8	bl	__ZN28mstSimpleStructureDatasource6AttachER9MolDB_Mstb
000000000050edcc	cmp	w20, #0x1
000000000050edd0	b.ne	0x50eddc
000000000050edd4	mov	w8, #0x1
000000000050edd8	strb	w8, [x19, #0x20]
000000000050eddc	mov	x0, x19
000000000050ede0	ldp	x29, x30, [sp, #0x20]
000000000050ede4	ldp	x20, x19, [sp, #0x10]
000000000050ede8	ldp	x22, x21, [sp], #0x30
000000000050edec	ret
000000000050edf0	mov	x20, x0
000000000050edf4	mov	x0, x19
000000000050edf8	bl	__ZN8ccObjectD2Ev
000000000050edfc	mov	x0, x20
000000000050ee00	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `mstSimpleStructureDatasource::mstSimpleStructureDatasource(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool, TransferOwnership, ccErr**)`

- **符号原名**：`__ZN28mstSimpleStructureDatasourceC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEb17TransferOwnershipPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
000000000050ef50	stp	x22, x21, [sp, #-0x30]!
000000000050ef54	stp	x20, x19, [sp, #0x10]
000000000050ef58	stp	x29, x30, [sp, #0x20]
000000000050ef5c	add	x29, sp, #0x20
000000000050ef60	mov	x20, x4
000000000050ef64	mov	x21, x2
000000000050ef68	mov	x22, x1
000000000050ef6c	mov	x19, x0
000000000050ef70	bl	__ZN8ccObjectC2Ev
000000000050ef74	adrp	x8, 1212 ; 0x9ca000
000000000050ef78	add	x8, x8, #0xf28
000000000050ef7c	str	x8, [x0]
000000000050ef80	str	xzr, [x0, #0x18]
000000000050ef84	mov	x1, x22
000000000050ef88	mov	x2, x21
000000000050ef8c	mov	x3, x20
000000000050ef90	bl	__ZN28mstSimpleStructureDatasource6AttachERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbPP5ccErr
000000000050ef94	mov	x0, x19
000000000050ef98	ldp	x29, x30, [sp, #0x20]
000000000050ef9c	ldp	x20, x19, [sp, #0x10]
000000000050efa0	ldp	x22, x21, [sp], #0x30
000000000050efa4	ret
000000000050efa8	mov	x20, x0
000000000050efac	mov	x0, x19
000000000050efb0	bl	__ZN8ccObjectD2Ev
000000000050efb4	mov	x0, x20
000000000050efb8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `mstSimpleStructureDatasource::Attach(MolDB_Mst&, bool)`

- **符号原名**：`__ZN28mstSimpleStructureDatasource6AttachER9MolDB_Mstb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：26 行

```asm
000000000050ee04	stp	x22, x21, [sp, #-0x30]!
000000000050ee08	stp	x20, x19, [sp, #0x10]
000000000050ee0c	stp	x29, x30, [sp, #0x20]
000000000050ee10	add	x29, sp, #0x20
000000000050ee14	mov	x19, x2
000000000050ee18	mov	x21, x1
000000000050ee1c	mov	x20, x0
000000000050ee20	ldrb	w8, [x0, #0x20]
000000000050ee24	cbz	w8, 0x50ee3c
000000000050ee28	ldr	x0, [x20, #0x18]
000000000050ee2c	cbz	x0, 0x50ee3c
000000000050ee30	ldr	x8, [x0]
000000000050ee34	ldr	x8, [x8, #0x8]
000000000050ee38	blr	x8
000000000050ee3c	str	x21, [x20, #0x18]
000000000050ee40	strb	wzr, [x20, #0x20]
000000000050ee44	ldr	x8, [x21]
000000000050ee48	ldr	x8, [x8, #0x38]
000000000050ee4c	mov	x0, x21
000000000050ee50	blr	x8
000000000050ee54	orr	w8, w0, w19
000000000050ee58	strb	w8, [x20, #0x21]
000000000050ee5c	ldp	x29, x30, [sp, #0x20]
000000000050ee60	ldp	x20, x19, [sp, #0x10]
000000000050ee64	ldp	x22, x21, [sp], #0x30
000000000050ee68	ret
```

### `mstSimpleStructureDatasource::mstSimpleStructureDatasource(MolDB_Mst const&, bool, TransferOwnership, ccErr**)`

- **符号原名**：`__ZN28mstSimpleStructureDatasourceC2ERK9MolDB_Mstb17TransferOwnershipPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
000000000050ee70	stp	x20, x19, [sp, #-0x20]!
000000000050ee74	stp	x29, x30, [sp, #0x10]
000000000050ee78	add	x29, sp, #0x10
000000000050ee7c	mov	x19, x3
000000000050ee80	mov	x20, x1
000000000050ee84	bl	__ZN8ccObjectC2Ev
000000000050ee88	adrp	x8, 1212 ; 0x9ca000
000000000050ee8c	add	x8, x8, #0xf28
000000000050ee90	str	x8, [x0]
000000000050ee94	str	x20, [x0, #0x18]
000000000050ee98	mov	w8, #0x100
000000000050ee9c	strh	w8, [x0, #0x20]
000000000050eea0	cmp	w19, #0x1
000000000050eea4	b.ne	0x50eeb0
000000000050eea8	mov	w8, #0x1
000000000050eeac	strb	w8, [x0, #0x20]
000000000050eeb0	ldp	x29, x30, [sp, #0x10]
000000000050eeb4	ldp	x20, x19, [sp], #0x20
000000000050eeb8	ret
```

### `mstSimpleStructureDatasource::mstSimpleStructureDatasource(MolDB_Mst const&, bool, TransferOwnership, ccErr**)`

- **符号原名**：`__ZN28mstSimpleStructureDatasourceC1ERK9MolDB_Mstb17TransferOwnershipPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
000000000050ef04	stp	x20, x19, [sp, #-0x20]!
000000000050ef08	stp	x29, x30, [sp, #0x10]
000000000050ef0c	add	x29, sp, #0x10
000000000050ef10	mov	x19, x3
000000000050ef14	mov	x20, x1
000000000050ef18	bl	__ZN8ccObjectC2Ev
000000000050ef1c	adrp	x8, 1212 ; 0x9ca000
000000000050ef20	add	x8, x8, #0xf28
000000000050ef24	str	x8, [x0]
000000000050ef28	str	x20, [x0, #0x18]
000000000050ef2c	mov	w8, #0x100
000000000050ef30	strh	w8, [x0, #0x20]
000000000050ef34	cmp	w19, #0x1
000000000050ef38	b.ne	0x50ef44
000000000050ef3c	mov	w8, #0x1
000000000050ef40	strb	w8, [x0, #0x20]
000000000050ef44	ldp	x29, x30, [sp, #0x10]
000000000050ef48	ldp	x20, x19, [sp], #0x20
000000000050ef4c	ret
```

### `mstSimpleStructureDatasource::~mstSimpleStructureDatasource()`

- **符号原名**：`__ZN28mstSimpleStructureDatasourceD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
000000000050f0b0	stp	x20, x19, [sp, #-0x20]!
000000000050f0b4	stp	x29, x30, [sp, #0x10]
000000000050f0b8	add	x29, sp, #0x10
000000000050f0bc	mov	x19, x0
000000000050f0c0	adrp	x8, 1211 ; 0x9ca000
000000000050f0c4	add	x8, x8, #0xf28
000000000050f0c8	str	x8, [x0]
000000000050f0cc	ldrb	w8, [x0, #0x20]
000000000050f0d0	cbz	w8, 0x50f0e8
000000000050f0d4	ldr	x0, [x19, #0x18]
000000000050f0d8	cbz	x0, 0x50f0e8
000000000050f0dc	ldr	x8, [x0]
000000000050f0e0	ldr	x8, [x8, #0x8]
000000000050f0e4	blr	x8
000000000050f0e8	str	xzr, [x19, #0x18]
000000000050f0ec	mov	x0, x19
000000000050f0f0	ldp	x29, x30, [sp, #0x10]
000000000050f0f4	ldp	x20, x19, [sp], #0x20
000000000050f0f8	b	__ZN8ccObjectD2Ev
```

### `mstSimpleStructureDatasource::Attach(MolDB_Mst const&, bool)`

- **符号原名**：`__ZN28mstSimpleStructureDatasource6AttachERK9MolDB_Mstb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
000000000050eebc	stp	x20, x19, [sp, #-0x20]!
000000000050eec0	stp	x29, x30, [sp, #0x10]
000000000050eec4	add	x29, sp, #0x10
000000000050eec8	mov	x20, x1
000000000050eecc	mov	x19, x0
000000000050eed0	ldrb	w8, [x0, #0x20]
000000000050eed4	cbz	w8, 0x50eeec
000000000050eed8	ldr	x0, [x19, #0x18]
000000000050eedc	cbz	x0, 0x50eeec
000000000050eee0	ldr	x8, [x0]
000000000050eee4	ldr	x8, [x8, #0x8]
000000000050eee8	blr	x8
000000000050eeec	str	x20, [x19, #0x18]
000000000050eef0	mov	w8, #0x100
000000000050eef4	strh	w8, [x19, #0x20]
000000000050eef8	ldp	x29, x30, [sp, #0x10]
000000000050eefc	ldp	x20, x19, [sp], #0x20
000000000050ef00	ret
```

### `mstSimpleStructureDatasource::Detach()`

- **符号原名**：`__ZN28mstSimpleStructureDatasource6DetachEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
000000000050f0fc	stp	x20, x19, [sp, #-0x20]!
000000000050f100	stp	x29, x30, [sp, #0x10]
000000000050f104	add	x29, sp, #0x10
000000000050f108	mov	x19, x0
000000000050f10c	ldrb	w8, [x0, #0x20]
000000000050f110	cbz	w8, 0x50f128
000000000050f114	ldr	x0, [x19, #0x18]
000000000050f118	cbz	x0, 0x50f128
000000000050f11c	ldr	x8, [x0]
000000000050f120	ldr	x8, [x8, #0x8]
000000000050f124	blr	x8
000000000050f128	str	xzr, [x19, #0x18]
000000000050f12c	ldp	x29, x30, [sp, #0x10]
000000000050f130	ldp	x20, x19, [sp], #0x20
000000000050f134	ret
```

### `mstSimpleStructureDatasource::mstSimpleStructureDatasource()`

- **符号原名**：`__ZN28mstSimpleStructureDatasourceC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
000000000050ed3c	stp	x29, x30, [sp, #-0x10]!
000000000050ed40	mov	x29, sp
000000000050ed44	bl	__ZN8ccObjectC2Ev
000000000050ed48	adrp	x8, 1212 ; 0x9ca000
000000000050ed4c	add	x8, x8, #0xf28
000000000050ed50	str	x8, [x0]
000000000050ed54	str	xzr, [x0, #0x18]
000000000050ed58	strh	wzr, [x0, #0x20]
000000000050ed5c	ldp	x29, x30, [sp], #0x10
000000000050ed60	ret
```

### `mstSimpleStructureDatasource::mstSimpleStructureDatasource()`

- **符号原名**：`__ZN28mstSimpleStructureDatasourceC1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
000000000050ed64	stp	x29, x30, [sp, #-0x10]!
000000000050ed68	mov	x29, sp
000000000050ed6c	bl	__ZN8ccObjectC2Ev
000000000050ed70	adrp	x8, 1212 ; 0x9ca000
000000000050ed74	add	x8, x8, #0xf28
000000000050ed78	str	x8, [x0]
000000000050ed7c	str	xzr, [x0, #0x18]
000000000050ed80	strh	wzr, [x0, #0x20]
000000000050ed84	ldp	x29, x30, [sp], #0x10
000000000050ed88	ret
```

### `mstSimpleStructureDatasource::IsReadOnly() const`

- **符号原名**：`__ZNK28mstSimpleStructureDatasource10IsReadOnlyEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
000000000050ed20	ldr	x0, [x0, #0x18]
000000000050ed24	cbz	x0, 0x50ed34
000000000050ed28	ldr	x8, [x0]
000000000050ed2c	ldr	x1, [x8, #0x38]
000000000050ed30	br	x1
000000000050ed34	mov	w0, #0x1
000000000050ed38	ret
```

### `mstSimpleStructureDatasource::IsViable() const`

- **符号原名**：`__ZNK28mstSimpleStructureDatasource8IsViableEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：6 行

```asm
000000000050ed08	ldr	x0, [x0, #0x18]
000000000050ed0c	cbz	x0, 0x50ed1c
000000000050ed10	ldr	x8, [x0]
000000000050ed14	ldr	x1, [x8, #0x30]
000000000050ed18	br	x1
000000000050ed1c	ret
```

### `mstSimpleStructureDatasource::~mstSimpleStructureDatasource()`

- **符号原名**：`__ZN28mstSimpleStructureDatasourceD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000050f13c	stp	x29, x30, [sp, #-0x10]!
000000000050f140	mov	x29, sp
000000000050f144	bl	__ZN28mstSimpleStructureDatasourceD2Ev
000000000050f148	ldp	x29, x30, [sp], #0x10
000000000050f14c	b	0x889280 ; symbol stub for: __ZdlPv
```


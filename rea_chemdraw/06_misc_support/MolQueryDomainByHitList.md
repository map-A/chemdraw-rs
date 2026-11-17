# 类反汇编规范：`MolQueryDomainByHitList`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：11

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MolQueryDomainByHitList::~MolQueryDomainByHitList()` | 16 | Medium |
| `MolQueryDomainByHitList::~MolQueryDomainByHitList()` | 16 | Medium |
| `MolQueryDomainByHitList::Clone() const` | 22 | Medium |
| `MolQueryDomainByHitList::IsEmpty() const` | 4 | Trivial/Inline |
| `MolQueryDomainByHitList::Size() const` | 4 | Trivial/Inline |
| `MolQueryDomainByHitList::ApplyToHitList(HitList&) const` | 4 | Trivial/Inline |
| `MolQueryDomainByHitList::IsHitList(HitList const&) const` | 4 | Trivial/Inline |
| `MolQueryDomainByHitList::FirstMem() const` | 7 | Medium |
| `MolQueryDomainByHitList::LoopBegin() const` | 8 | Medium |
| `MolQueryDomainByHitList::LoopNext(int) const` | 14 | Medium |
| `MolQueryDomainByHitList::Dump() const` | 12 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MolQueryDomainByHitList::Clone() const`

- **符号原名**：`__ZNK23MolQueryDomainByHitList5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
00000000002bacd4	stp	x20, x19, [sp, #-0x20]!
00000000002bacd8	stp	x29, x30, [sp, #0x10]
00000000002bacdc	add	x29, sp, #0x10
00000000002bace0	mov	x20, x0
00000000002bace4	mov	w0, #0x38
00000000002bace8	bl	0x889298 ; symbol stub for: __Znwm
00000000002bacec	mov	x19, x0
00000000002bacf0	adrp	x8, 1801 ; 0x9c3000
00000000002bacf4	add	x8, x8, #0xb00
00000000002bacf8	add	x8, x8, #0x10
00000000002bacfc	str	x8, [x0], #0x8
00000000002bad00	add	x1, x20, #0x8
00000000002bad04	bl	__ZN11csSetVectorC1ERKS_
00000000002bad08	mov	x0, x19
00000000002bad0c	ldp	x29, x30, [sp, #0x10]
00000000002bad10	ldp	x20, x19, [sp], #0x20
00000000002bad14	ret
00000000002bad18	mov	x20, x0
00000000002bad1c	mov	x0, x19
00000000002bad20	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bad24	mov	x0, x20
00000000002bad28	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MolQueryDomainByHitList::~MolQueryDomainByHitList()`

- **符号原名**：`__ZN23MolQueryDomainByHitListD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000002bac54	stp	x20, x19, [sp, #-0x20]!
00000000002bac58	stp	x29, x30, [sp, #0x10]
00000000002bac5c	add	x29, sp, #0x10
00000000002bac60	mov	x19, x0
00000000002bac64	adrp	x8, 1801 ; 0x9c3000
00000000002bac68	add	x8, x8, #0xb00
00000000002bac6c	add	x8, x8, #0x10
00000000002bac70	str	x8, [x0]
00000000002bac74	ldr	x0, [x0, #0x10]
00000000002bac78	cbz	x0, 0x2bac84
00000000002bac7c	str	x0, [x19, #0x18]
00000000002bac80	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bac84	mov	x0, x19
00000000002bac88	ldp	x29, x30, [sp, #0x10]
00000000002bac8c	ldp	x20, x19, [sp], #0x20
00000000002bac90	ret
```

### `MolQueryDomainByHitList::~MolQueryDomainByHitList()`

- **符号原名**：`__ZN23MolQueryDomainByHitListD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000002bac94	stp	x20, x19, [sp, #-0x20]!
00000000002bac98	stp	x29, x30, [sp, #0x10]
00000000002bac9c	add	x29, sp, #0x10
00000000002baca0	mov	x19, x0
00000000002baca4	adrp	x8, 1801 ; 0x9c3000
00000000002baca8	add	x8, x8, #0xb00
00000000002bacac	add	x8, x8, #0x10
00000000002bacb0	str	x8, [x0]
00000000002bacb4	ldr	x0, [x0, #0x10]
00000000002bacb8	cbz	x0, 0x2bacc4
00000000002bacbc	str	x0, [x19, #0x18]
00000000002bacc0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bacc4	mov	x0, x19
00000000002bacc8	ldp	x29, x30, [sp, #0x10]
00000000002baccc	ldp	x20, x19, [sp], #0x20
00000000002bacd0	b	0x889280 ; symbol stub for: __ZdlPv
```

### `MolQueryDomainByHitList::LoopNext(int) const`

- **符号原名**：`__ZNK23MolQueryDomainByHitList8LoopNextEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
00000000002bada8	ldr	x8, [x0, #0x18]
00000000002badac	ldr	x9, [x0, #0x28]
00000000002badb0	cmp	x9, x8
00000000002badb4	b.eq	0x2badc0
00000000002badb8	add	x9, x9, #0x4
00000000002badbc	b	0x2badc4
00000000002badc0	ldr	x9, [x0, #0x10]
00000000002badc4	str	x9, [x0, #0x28]
00000000002badc8	cmp	x9, x8
00000000002badcc	b.eq	0x2badd8
00000000002badd0	ldr	w0, [x9]
00000000002badd4	ret
00000000002badd8	mov	w0, #-0x1
00000000002baddc	ret
```

### `MolQueryDomainByHitList::Dump() const`

- **符号原名**：`__ZNK23MolQueryDomainByHitList4DumpEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
00000000002bade0	ldp	x9, x8, [x0, #0x10]
00000000002bade4	sub	x8, x8, x9
00000000002bade8	lsr	x8, x8, #2
00000000002badec	cmp	w8, #0x63
00000000002badf0	b.gt	0x2badfc
00000000002badf4	add	x0, x0, #0x8
00000000002badf8	b	__ZNK7HitList4DumpEv
00000000002badfc	adrp	x0, 1851 ; 0x9f5000
00000000002bae00	add	x0, x0, #0x968
00000000002bae04	adrp	x1, 1638 ; 0x920000
00000000002bae08	add	x1, x1, #0x8df ; literal pool for: " (more than 100)"
00000000002bae0c	b	__ZN8ccOutputlsEPKc
```

### `MolQueryDomainByHitList::LoopBegin() const`

- **符号原名**：`__ZNK23MolQueryDomainByHitList9LoopBeginEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
00000000002bad88	ldp	x8, x9, [x0, #0x10]
00000000002bad8c	str	x8, [x0, #0x28]
00000000002bad90	cmp	x8, x9
00000000002bad94	b.eq	0x2bada0
00000000002bad98	ldr	w0, [x8]
00000000002bad9c	ret
00000000002bada0	mov	w0, #-0x1
00000000002bada4	ret
```

### `MolQueryDomainByHitList::FirstMem() const`

- **符号原名**：`__ZNK23MolQueryDomainByHitList8FirstMemEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
00000000002bad6c	ldp	x8, x9, [x0, #0x10]
00000000002bad70	cmp	x8, x9
00000000002bad74	b.eq	0x2bad80
00000000002bad78	ldr	w0, [x8]
00000000002bad7c	ret
00000000002bad80	mov	w0, #-0x1
00000000002bad84	ret
```


# 类反汇编规范：`HitList`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `HitList::~HitList()` | 12 | Medium |
| `HitList::operator==(HitList const&) const` | 15 | Medium |
| `HitList::operator!=(HitList const&) const` | 15 | Medium |
| `HitList::operator+(HitList const&) const` | 21 | Medium |
| `HitList::operator-(HitList const&) const` | 21 | Medium |
| `HitList::Find(int)` | 1 | Trivial/Inline |
| `HitList::Dump() const` | 4 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `HitList::operator+(HitList const&) const`

- **符号原名**：`__ZNK7HitListplERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
0000000000057398	stp	x20, x19, [sp, #-0x20]!
000000000005739c	stp	x29, x30, [sp, #0x10]
00000000000573a0	add	x29, sp, #0x10
00000000000573a4	mov	x20, x1
00000000000573a8	mov	x1, x0
00000000000573ac	mov	x19, x8
00000000000573b0	mov	x0, x8
00000000000573b4	bl	__ZN11csSetVectorC1ERKS_
00000000000573b8	mov	x0, x19
00000000000573bc	mov	x1, x20
00000000000573c0	bl	__ZN11csSetVectoroRERKS_
00000000000573c4	ldp	x29, x30, [sp, #0x10]
00000000000573c8	ldp	x20, x19, [sp], #0x20
00000000000573cc	ret
00000000000573d0	mov	x20, x0
00000000000573d4	ldr	x0, [x19, #0x8]
00000000000573d8	cbz	x0, 0x573e4
00000000000573dc	str	x0, [x19, #0x10]
00000000000573e0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000573e4	mov	x0, x20
00000000000573e8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `HitList::operator-(HitList const&) const`

- **符号原名**：`__ZNK7HitListmiERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
00000000000573ec	stp	x20, x19, [sp, #-0x20]!
00000000000573f0	stp	x29, x30, [sp, #0x10]
00000000000573f4	add	x29, sp, #0x10
00000000000573f8	mov	x20, x1
00000000000573fc	mov	x1, x0
0000000000057400	mov	x19, x8
0000000000057404	mov	x0, x8
0000000000057408	bl	__ZN11csSetVectorC1ERKS_
000000000005740c	mov	x0, x19
0000000000057410	mov	x1, x20
0000000000057414	bl	__ZN11csSetVectormIERKS_
0000000000057418	ldp	x29, x30, [sp, #0x10]
000000000005741c	ldp	x20, x19, [sp], #0x20
0000000000057420	ret
0000000000057424	mov	x20, x0
0000000000057428	ldr	x0, [x19, #0x8]
000000000005742c	cbz	x0, 0x57438
0000000000057430	str	x0, [x19, #0x10]
0000000000057434	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000057438	mov	x0, x20
000000000005743c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `HitList::operator==(HitList const&) const`

- **符号原名**：`__ZNK7HitListeqERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
0000000000057320	stp	x29, x30, [sp, #-0x10]!
0000000000057324	mov	x29, sp
0000000000057328	ldp	x0, x8, [x0, #0x8]
000000000005732c	sub	x2, x8, x0
0000000000057330	ldp	x1, x8, [x1, #0x8]
0000000000057334	sub	x8, x8, x1
0000000000057338	cmp	x2, x8
000000000005733c	b.ne	0x57350
0000000000057340	bl	0x88967c ; symbol stub for: _memcmp
0000000000057344	cmp	w0, #0x0
0000000000057348	cset	w0, eq
000000000005734c	b	0x57354
0000000000057350	mov	w0, #0x0
0000000000057354	ldp	x29, x30, [sp], #0x10
0000000000057358	ret
```

### `HitList::operator!=(HitList const&) const`

- **符号原名**：`__ZNK7HitListneERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
000000000005735c	stp	x29, x30, [sp, #-0x10]!
0000000000057360	mov	x29, sp
0000000000057364	ldp	x0, x8, [x0, #0x8]
0000000000057368	sub	x2, x8, x0
000000000005736c	ldp	x1, x8, [x1, #0x8]
0000000000057370	sub	x8, x8, x1
0000000000057374	cmp	x2, x8
0000000000057378	b.ne	0x5738c
000000000005737c	bl	0x88967c ; symbol stub for: _memcmp
0000000000057380	cmp	w0, #0x0
0000000000057384	cset	w0, ne
0000000000057388	b	0x57390
000000000005738c	mov	w0, #0x1
0000000000057390	ldp	x29, x30, [sp], #0x10
0000000000057394	ret
```

### `HitList::~HitList()`

- **符号原名**：`__ZN7HitListD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
00000000000572f0	stp	x20, x19, [sp, #-0x20]!
00000000000572f4	stp	x29, x30, [sp, #0x10]
00000000000572f8	add	x29, sp, #0x10
00000000000572fc	mov	x19, x0
0000000000057300	ldr	x0, [x0, #0x8]
0000000000057304	cbz	x0, 0x57310
0000000000057308	str	x0, [x19, #0x10]
000000000005730c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000057310	mov	x0, x19
0000000000057314	ldp	x29, x30, [sp, #0x10]
0000000000057318	ldp	x20, x19, [sp], #0x20
000000000005731c	ret
```


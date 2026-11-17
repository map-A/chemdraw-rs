# 类反汇编规范：`FingerprintFamily`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `FingerprintFamily::CalcSimilarity(ccSet const&) const` | 43 | Complex |
| `FingerprintFamily::CalcSimilarity_2(ccSet const&) const` | 21 | Medium |
| `FingerprintFamily::AddFingerprint(ccSet const&)` | 36 | Complex |
| `FingerprintFamily::RemoveFingerprint(ccSet const&)` | 26 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `FingerprintFamily::CalcSimilarity(ccSet const&) const`

- **符号原名**：`__ZNK17FingerprintFamily14CalcSimilarityERK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：43 行

```asm
000000000054b2f4	stp	d11, d10, [sp, #-0x50]!
000000000054b2f8	stp	d9, d8, [sp, #0x10]
000000000054b2fc	stp	x22, x21, [sp, #0x20]
000000000054b300	stp	x20, x19, [sp, #0x30]
000000000054b304	stp	x29, x30, [sp, #0x40]
000000000054b308	add	x29, sp, #0x40
000000000054b30c	ldp	x9, x8, [x0]
000000000054b310	sub	x8, x8, x9
000000000054b314	lsr	x9, x8, #2
000000000054b318	cmp	w9, #0x1
000000000054b31c	b.lt	0x54b380
000000000054b320	mov	x19, x1
000000000054b324	mov	x20, x0
000000000054b328	mov	x21, #0x0
000000000054b32c	ubfx	x22, x8, #2, #32
000000000054b330	movi	d8, #0000000000000000
000000000054b334	fmov	d9, #-1.00000000
000000000054b338	ldr	x8, [x20]
000000000054b33c	ldr	w8, [x8, x21, lsl #2]
000000000054b340	scvtf	d0, w8
000000000054b344	ldr	w8, [x20, #0x18]
000000000054b348	scvtf	d1, w8
000000000054b34c	fdiv	d10, d0, d1
000000000054b350	mov	x0, x19
000000000054b354	mov	x1, x21
000000000054b358	bl	__ZNK5ccSet5IsMemEi
000000000054b35c	fadd	d0, d10, d9
000000000054b360	fabs	d0, d0
000000000054b364	cmp	w0, #0x0
000000000054b368	fcsel	d0, d0, d10, ne
000000000054b36c	fadd	d8, d8, d0
000000000054b370	add	x21, x21, #0x1
000000000054b374	cmp	x22, x21
000000000054b378	b.ne	0x54b338
000000000054b37c	b	0x54b384
000000000054b380	movi	d8, #0000000000000000
000000000054b384	fmov	d0, d8
000000000054b388	ldp	x29, x30, [sp, #0x40]
000000000054b38c	ldp	x20, x19, [sp, #0x30]
000000000054b390	ldp	x22, x21, [sp, #0x20]
000000000054b394	ldp	d9, d8, [sp, #0x10]
000000000054b398	ldp	d11, d10, [sp], #0x50
000000000054b39c	ret
```

### `FingerprintFamily::AddFingerprint(ccSet const&)`

- **符号原名**：`__ZN17FingerprintFamily14AddFingerprintERK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
000000000054b3f4	sub	sp, sp, #0x30
000000000054b3f8	stp	x20, x19, [sp, #0x10]
000000000054b3fc	stp	x29, x30, [sp, #0x20]
000000000054b400	add	x29, sp, #0x20
000000000054b404	mov	x20, x1
000000000054b408	mov	x19, x0
000000000054b40c	ldp	x8, x9, [x0]
000000000054b410	cmp	x8, x9
000000000054b414	b.ne	0x54b42c
000000000054b418	ldrsw	x1, [x20, #0x48]
000000000054b41c	str	wzr, [sp, #0xc]
000000000054b420	add	x2, sp, #0xc
000000000054b424	mov	x0, x19
000000000054b428	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEmRKi
000000000054b42c	mov	x0, x20
000000000054b430	mov	w1, #-0x1
000000000054b434	bl	__ZNK5ccSet7NextMemEi
000000000054b438	cmn	w0, #0x1
000000000054b43c	b.eq	0x54b468
000000000054b440	mov	x1, x0
000000000054b444	ldr	x8, [x19]
000000000054b448	ldr	w9, [x8, w1, sxtw #2]
000000000054b44c	add	w9, w9, #0x1
000000000054b450	str	w9, [x8, w1, sxtw #2]
000000000054b454	mov	x0, x20
000000000054b458	bl	__ZNK5ccSet7NextMemEi
000000000054b45c	mov	x1, x0
000000000054b460	cmn	w0, #0x1
000000000054b464	b.ne	0x54b444
000000000054b468	ldr	w8, [x19, #0x18]
000000000054b46c	add	w8, w8, #0x1
000000000054b470	str	w8, [x19, #0x18]
000000000054b474	ldp	x29, x30, [sp, #0x20]
000000000054b478	ldp	x20, x19, [sp, #0x10]
000000000054b47c	add	sp, sp, #0x30
000000000054b480	ret
```

### `FingerprintFamily::RemoveFingerprint(ccSet const&)`

- **符号原名**：`__ZN17FingerprintFamily17RemoveFingerprintERK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：26 行

```asm
000000000054b484	stp	x20, x19, [sp, #-0x20]!
000000000054b488	stp	x29, x30, [sp, #0x10]
000000000054b48c	add	x29, sp, #0x10
000000000054b490	mov	x20, x1
000000000054b494	mov	x19, x0
000000000054b498	mov	x0, x1
000000000054b49c	mov	w1, #-0x1
000000000054b4a0	bl	__ZNK5ccSet7NextMemEi
000000000054b4a4	cmn	w0, #0x1
000000000054b4a8	b.eq	0x54b4d4
000000000054b4ac	mov	x1, x0
000000000054b4b0	ldr	x8, [x19]
000000000054b4b4	ldr	w9, [x8, w1, sxtw #2]
000000000054b4b8	sub	w9, w9, #0x1
000000000054b4bc	str	w9, [x8, w1, sxtw #2]
000000000054b4c0	mov	x0, x20
000000000054b4c4	bl	__ZNK5ccSet7NextMemEi
000000000054b4c8	mov	x1, x0
000000000054b4cc	cmn	w0, #0x1
000000000054b4d0	b.ne	0x54b4b0
000000000054b4d4	ldr	w8, [x19, #0x18]
000000000054b4d8	sub	w8, w8, #0x1
000000000054b4dc	str	w8, [x19, #0x18]
000000000054b4e0	ldp	x29, x30, [sp, #0x10]
000000000054b4e4	ldp	x20, x19, [sp], #0x20
000000000054b4e8	ret
```

### `FingerprintFamily::CalcSimilarity_2(ccSet const&) const`

- **符号原名**：`__ZNK17FingerprintFamily16CalcSimilarity_2ERK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
000000000054b3a0	stp	x20, x19, [sp, #-0x20]!
000000000054b3a4	stp	x29, x30, [sp, #0x10]
000000000054b3a8	add	x29, sp, #0x10
000000000054b3ac	ldp	x9, x8, [x0]
000000000054b3b0	sub	x8, x8, x9
000000000054b3b4	tst	x8, #0x3fffffffc
000000000054b3b8	b.eq	0x54b3e4
000000000054b3bc	mov	x19, x1
000000000054b3c0	bl	__ZNK17FingerprintFamily14CalcSimilarityERK5ccSet
000000000054b3c4	ldr	w8, [x19, #0x48]
000000000054b3c8	scvtf	d1, w8
000000000054b3cc	fmov	d2, #1.00000000
000000000054b3d0	fadd	d0, d0, d2
000000000054b3d4	fdiv	d0, d1, d0
000000000054b3d8	fmov	d1, #-1.00000000
000000000054b3dc	fadd	d0, d0, d1
000000000054b3e0	b	0x54b3e8
000000000054b3e4	movi	d0, #0000000000000000
000000000054b3e8	ldp	x29, x30, [sp, #0x10]
000000000054b3ec	ldp	x20, x19, [sp], #0x20
000000000054b3f0	ret
```


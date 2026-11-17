# 类反汇编规范：`ccPathEnumerator_Impl`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccPathEnumerator_Impl::ccPathEnumerator_Impl(ccMolecule const&)` | 1 | Trivial/Inline |
| `ccPathEnumerator_Impl::MaxPathLength() const` | 14 | Medium |
| `ccPathEnumerator_Impl::Begin(int)` | 5 | Medium |
| `ccPathEnumerator_Impl::Next()` | 107 | Complex |
| `ccPathEnumerator_Impl::Enumerate(int, bool (*)(std::__1::vector<int, std::__1::allocator<int>> const&, void*), void*)` | 35 | Complex |
| `ccPathEnumerator_Impl::ccPathEnumerator_Impl(ccMolecule const&)` | 39 | Complex |
| `ccPathEnumerator_Impl::RunCallback()` | 19 | Medium |
| `ccPathEnumerator_Impl::Recurse(int)` | 70 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccPathEnumerator_Impl::Next()`

- **符号原名**：`__ZN21ccPathEnumerator_Impl4NextEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：107 行

```asm
000000000002faf8	stp	x28, x27, [sp, #-0x60]!
000000000002fafc	stp	x26, x25, [sp, #0x10]
000000000002fb00	stp	x24, x23, [sp, #0x20]
000000000002fb04	stp	x22, x21, [sp, #0x30]
000000000002fb08	stp	x20, x19, [sp, #0x40]
000000000002fb0c	stp	x29, x30, [sp, #0x50]
000000000002fb10	add	x29, sp, #0x50
000000000002fb14	mov	x19, x0
000000000002fb18	ldr	w8, [x0, #0x20]
000000000002fb1c	cmp	w8, #0x1
000000000002fb20	b.ne	0x2fb30
000000000002fb24	mov	x21, x19
000000000002fb28	ldrb	w8, [x21, #0x24]!
000000000002fb2c	cbnz	w8, 0x2fc78
000000000002fb30	ldr	w20, [x19]
000000000002fb34	cmp	w20, #0x2
000000000002fb38	b.lt	0x2fc1c
000000000002fb3c	add	x21, x19, #0x24
000000000002fb40	ldr	x8, [x19, #0x48]
000000000002fb44	sub	w22, w20, #0x1
000000000002fb48	mov	w23, #0x38
000000000002fb4c	sub	w9, w20, #0x2
000000000002fb50	ldr	x10, [x19, #0x8]
000000000002fb54	ldrsw	x25, [x10, w9, uxtw #2]
000000000002fb58	sub	x24, x20, #0x1
000000000002fb5c	ldr	x9, [x8, #0x38]
000000000002fb60	smull	x10, w25, w23
000000000002fb64	ldr	w10, [x9, x10]
000000000002fb68	cmp	w10, #0x1
000000000002fb6c	b.lt	0x2fc0c
000000000002fb70	mov	x26, #0x0
000000000002fb74	ubfiz	x27, x22, #2, #32
000000000002fb78	and	x28, x24, #0xffffffff
000000000002fb7c	smaddl	x9, w25, w23, x9
000000000002fb80	ldr	x9, [x9, #0x28]
000000000002fb84	ldr	w9, [x9, x26, lsl #2]
000000000002fb88	ldr	x11, [x19, #0x8]
000000000002fb8c	add	x10, x11, x28, lsl #2
000000000002fb90	ldr	w12, [x10]
000000000002fb94	cmp	w9, w12
000000000002fb98	b.le	0x2fbf4
000000000002fb9c	mov	x13, x27
000000000002fba0	mov	x12, x11
000000000002fba4	ldr	w14, [x12]
000000000002fba8	cmp	w14, w9
000000000002fbac	b.eq	0x2fbc0
000000000002fbb0	add	x12, x12, #0x4
000000000002fbb4	subs	x13, x13, #0x4
000000000002fbb8	b.ne	0x2fba4
000000000002fbbc	mov	x12, x10
000000000002fbc0	sub	x11, x12, x11
000000000002fbc4	cmp	x28, x11, asr #2
000000000002fbc8	b.ne	0x2fbf4
000000000002fbcc	str	w9, [x10]
000000000002fbd0	ldrsw	x8, [x19]
000000000002fbd4	cmp	x20, x8
000000000002fbd8	b.ge	0x2fc70
000000000002fbdc	mov	x0, x19
000000000002fbe0	mov	x1, x20
000000000002fbe4	bl	__ZN21ccPathEnumerator_Impl7RecurseEi
000000000002fbe8	ldrb	w8, [x19, #0x24]
000000000002fbec	cbnz	w8, 0x2fc78
000000000002fbf0	ldr	x8, [x19, #0x48]
000000000002fbf4	add	x26, x26, #0x1
000000000002fbf8	ldr	x9, [x8, #0x38]
000000000002fbfc	smull	x10, w25, w23
000000000002fc00	ldrsw	x10, [x9, x10]
000000000002fc04	cmp	x26, x10
000000000002fc08	b.lt	0x2fb7c
000000000002fc0c	sub	w22, w22, #0x1
000000000002fc10	cmp	x20, #0x2
000000000002fc14	mov	x20, x24
000000000002fc18	b.gt	0x2fb4c
000000000002fc1c	add	x21, x19, #0x24
000000000002fc20	ldr	x9, [x19, #0x8]
000000000002fc24	ldr	w8, [x9]
000000000002fc28	add	w8, w8, #0x1
000000000002fc2c	str	w8, [x9]
000000000002fc30	ldr	w10, [x19, #0x50]
000000000002fc34	sub	w11, w10, #0x1
000000000002fc38	ldr	w9, [x19]
000000000002fc3c	cmp	w8, w11
000000000002fc40	b.lt	0x2fc50
000000000002fc44	cmp	w9, #0x1
000000000002fc48	ccmp	w8, w10, #0x4, le
000000000002fc4c	b.eq	0x2fc9c
000000000002fc50	cmp	w9, #0x1
000000000002fc54	b.eq	0x2fc70
000000000002fc58	mov	x0, x19
000000000002fc5c	mov	w1, #0x1
000000000002fc60	bl	__ZN21ccPathEnumerator_Impl7RecurseEi
000000000002fc64	ldrb	w8, [x19, #0x24]
000000000002fc68	cbz	w8, 0x2fc20
000000000002fc6c	b	0x2fc78
000000000002fc70	mov	x0, x19
000000000002fc74	bl	__ZN21ccPathEnumerator_Impl11RunCallbackEv
000000000002fc78	strb	wzr, [x21]
000000000002fc7c	mov	w0, #0x1
000000000002fc80	ldp	x29, x30, [sp, #0x50]
000000000002fc84	ldp	x20, x19, [sp, #0x40]
000000000002fc88	ldp	x22, x21, [sp, #0x30]
000000000002fc8c	ldp	x24, x23, [sp, #0x20]
000000000002fc90	ldp	x26, x25, [sp, #0x10]
000000000002fc94	ldp	x28, x27, [sp], #0x60
000000000002fc98	ret
000000000002fc9c	mov	w0, #0x0
000000000002fca0	b	0x2fc80
```

### `ccPathEnumerator_Impl::Recurse(int)`

- **符号原名**：`__ZN21ccPathEnumerator_Impl7RecurseEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：70 行

```asm
000000000002fe70	stp	x26, x25, [sp, #-0x50]!
000000000002fe74	stp	x24, x23, [sp, #0x10]
000000000002fe78	stp	x22, x21, [sp, #0x20]
000000000002fe7c	stp	x20, x19, [sp, #0x30]
000000000002fe80	stp	x29, x30, [sp, #0x40]
000000000002fe84	add	x29, sp, #0x40
000000000002fe88	ldr	x8, [x0, #0x8]
000000000002fe8c	add	x8, x8, w1, sxtw #2
000000000002fe90	ldursw	x22, [x8, #-0x4]
000000000002fe94	ldr	x8, [x0, #0x48]
000000000002fe98	ldr	x8, [x8, #0x38]
000000000002fe9c	mov	w9, #0x38
000000000002fea0	smull	x9, w22, w9
000000000002fea4	ldr	w9, [x8, x9]
000000000002fea8	cmp	w9, #0x1
000000000002feac	b.lt	0x2ff64
000000000002feb0	mov	x19, x1
000000000002feb4	mov	x20, x0
000000000002feb8	mov	x23, #0x0
000000000002febc	sxtw	x24, w19
000000000002fec0	add	w21, w1, #0x1
000000000002fec4	lsl	x9, x24, #2
000000000002fec8	sub	x25, x9, #0x4
000000000002fecc	mov	w26, #0x38
000000000002fed0	smaddl	x8, w22, w26, x8
000000000002fed4	ldr	x8, [x8, #0x28]
000000000002fed8	ldr	w8, [x8, x23, lsl #2]
000000000002fedc	ldr	x10, [x20, #0x8]
000000000002fee0	add	x9, x10, x24, lsl #2
000000000002fee4	sub	x11, x9, #0x4
000000000002fee8	cmp	x10, x11
000000000002feec	b.eq	0x2ff10
000000000002fef0	mov	x12, x25
000000000002fef4	ldr	w13, [x10]
000000000002fef8	cmp	w13, w8
000000000002fefc	b.eq	0x2ff10
000000000002ff00	add	x10, x10, #0x4
000000000002ff04	subs	x12, x12, #0x4
000000000002ff08	b.ne	0x2fef4
000000000002ff0c	mov	x10, x11
000000000002ff10	cmp	x10, x11
000000000002ff14	b.ne	0x2ff48
000000000002ff18	str	w8, [x9]
000000000002ff1c	ldr	w8, [x20]
000000000002ff20	sub	w8, w8, #0x1
000000000002ff24	mov	x0, x20
000000000002ff28	cmp	w8, w19
000000000002ff2c	b.ne	0x2ff3c
000000000002ff30	bl	__ZN21ccPathEnumerator_Impl11RunCallbackEv
000000000002ff34	tbnz	w0, #0x0, 0x2ff48
000000000002ff38	b	0x2ff80
000000000002ff3c	mov	x1, x21
000000000002ff40	bl	__ZN21ccPathEnumerator_Impl7RecurseEi
000000000002ff44	cbz	w0, 0x2ff68
000000000002ff48	add	x23, x23, #0x1
000000000002ff4c	ldr	x8, [x20, #0x48]
000000000002ff50	ldr	x8, [x8, #0x38]
000000000002ff54	smull	x9, w22, w26
000000000002ff58	ldrsw	x9, [x8, x9]
000000000002ff5c	cmp	x23, x9
000000000002ff60	b.lt	0x2fed0
000000000002ff64	mov	w0, #0x1
000000000002ff68	ldp	x29, x30, [sp, #0x40]
000000000002ff6c	ldp	x20, x19, [sp, #0x30]
000000000002ff70	ldp	x22, x21, [sp, #0x20]
000000000002ff74	ldp	x24, x23, [sp, #0x10]
000000000002ff78	ldp	x26, x25, [sp], #0x50
000000000002ff7c	ret
000000000002ff80	mov	w0, #0x0
000000000002ff84	b	0x2ff68
```

### `ccPathEnumerator_Impl::ccPathEnumerator_Impl(ccMolecule const&)`

- **符号原名**：`__ZN21ccPathEnumerator_ImplC2ERK10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：39 行

```asm
000000000002fd5c	stp	x22, x21, [sp, #-0x30]!
000000000002fd60	stp	x20, x19, [sp, #0x10]
000000000002fd64	stp	x29, x30, [sp, #0x20]
000000000002fd68	add	x29, sp, #0x20
000000000002fd6c	mov	x20, x1
000000000002fd70	mov	x19, x0
000000000002fd74	str	wzr, [x0]
000000000002fd78	mov	x21, x0
000000000002fd7c	str	xzr, [x21, #0x8]!
000000000002fd80	stp	xzr, xzr, [x0, #0x10]
000000000002fd84	stur	xzr, [x0, #0x1d]
000000000002fd88	stp	xzr, xzr, [x0, #0x28]
000000000002fd8c	mov	w8, #-0x1
000000000002fd90	str	w8, [x0, #0x38]
000000000002fd94	str	x1, [x0, #0x40]
000000000002fd98	mov	x0, x1
000000000002fd9c	mov	w1, #0x20
000000000002fda0	mov	w2, #0x10
000000000002fda4	mov	w3, #0x0
000000000002fda8	mov	x4, #0x0
000000000002fdac	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000002fdb0	str	x0, [x19, #0x48]
000000000002fdb4	ldr	x8, [x20]
000000000002fdb8	ldr	x8, [x8, #0x130]
000000000002fdbc	mov	x0, x20
000000000002fdc0	blr	x8
000000000002fdc4	str	w0, [x19, #0x50]
000000000002fdc8	mov	x0, x19
000000000002fdcc	ldp	x29, x30, [sp, #0x20]
000000000002fdd0	ldp	x20, x19, [sp, #0x10]
000000000002fdd4	ldp	x22, x21, [sp], #0x30
000000000002fdd8	ret
000000000002fddc	mov	x20, x0
000000000002fde0	ldr	x0, [x21]
000000000002fde4	cbz	x0, 0x2fdf0
000000000002fde8	str	x0, [x19, #0x10]
000000000002fdec	bl	0x889280 ; symbol stub for: __ZdlPv
000000000002fdf0	mov	x0, x20
000000000002fdf4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccPathEnumerator_Impl::Enumerate(int, bool (*)(std::__1::vector<int, std::__1::allocator<int>> const&, void*), void*)`

- **符号原名**：`__ZN21ccPathEnumerator_Impl9EnumerateEiPFbRKNSt3__16vectorIiNS0_9allocatorIiEEEEPvES7_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
000000000002fcac	stp	x20, x19, [sp, #-0x20]!
000000000002fcb0	stp	x29, x30, [sp, #0x10]
000000000002fcb4	add	x29, sp, #0x10
000000000002fcb8	str	w1, [x0]
000000000002fcbc	stp	x2, x3, [x0, #0x28]
000000000002fcc0	cmp	w1, #0x1
000000000002fcc4	b.lt	0x2fd2c
000000000002fcc8	mov	x19, x0
000000000002fccc	add	x0, x0, #0x8
000000000002fcd0	mov	w1, w1
000000000002fcd4	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEm
000000000002fcd8	str	wzr, [x19, #0x20]
000000000002fcdc	ldr	w8, [x19, #0x50]
000000000002fce0	cmp	w8, #0x1
000000000002fce4	b.lt	0x2fd2c
000000000002fce8	mov	w20, #0x0
000000000002fcec	ldr	x8, [x19, #0x8]
000000000002fcf0	str	w20, [x8]
000000000002fcf4	ldr	w8, [x19]
000000000002fcf8	mov	x0, x19
000000000002fcfc	cmp	w8, #0x1
000000000002fd00	b.ne	0x2fd10
000000000002fd04	bl	__ZN21ccPathEnumerator_Impl11RunCallbackEv
000000000002fd08	tbnz	w0, #0x0, 0x2fd1c
000000000002fd0c	b	0x2fd2c
000000000002fd10	mov	w1, #0x1
000000000002fd14	bl	__ZN21ccPathEnumerator_Impl7RecurseEi
000000000002fd18	cbz	w0, 0x2fd2c
000000000002fd1c	add	w20, w20, #0x1
000000000002fd20	ldr	w8, [x19, #0x50]
000000000002fd24	cmp	w20, w8
000000000002fd28	b.lt	0x2fcec
000000000002fd2c	ldp	x29, x30, [sp, #0x10]
000000000002fd30	ldp	x20, x19, [sp], #0x20
000000000002fd34	ret
```

### `ccPathEnumerator_Impl::RunCallback()`

- **符号原名**：`__ZN21ccPathEnumerator_Impl11RunCallbackEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
000000000002fe24	ldr	w8, [x0]
000000000002fe28	cmp	w8, #0x2
000000000002fe2c	b.lt	0x2fe4c
000000000002fe30	ldp	x8, x9, [x0, #0x8]
000000000002fe34	ldr	w8, [x8]
000000000002fe38	ldur	w9, [x9, #-0x4]
000000000002fe3c	cmp	w8, w9
000000000002fe40	b.le	0x2fe4c
000000000002fe44	mov	w0, #0x1
000000000002fe48	ret
000000000002fe4c	ldr	w8, [x0, #0x20]
000000000002fe50	add	w8, w8, #0x1
000000000002fe54	str	w8, [x0, #0x20]
000000000002fe58	mov	w8, #0x1
000000000002fe5c	strb	w8, [x0, #0x24]
000000000002fe60	add	x8, x0, #0x8
000000000002fe64	ldp	x2, x1, [x0, #0x28]
000000000002fe68	mov	x0, x8
000000000002fe6c	br	x2
```

### `ccPathEnumerator_Impl::MaxPathLength() const`

- **符号原名**：`__ZNK21ccPathEnumerator_Impl13MaxPathLengthEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
000000000002fa8c	stp	x20, x19, [sp, #-0x20]!
000000000002fa90	stp	x29, x30, [sp, #0x10]
000000000002fa94	add	x29, sp, #0x10
000000000002fa98	mov	x19, x0
000000000002fa9c	ldr	w0, [x0, #0x38]
000000000002faa0	tbz	w0, #0x1f, 0x2fab8
000000000002faa4	ldr	x0, [x19, #0x40]
000000000002faa8	ldr	x8, [x0]
000000000002faac	ldr	x8, [x8, #0x130]
000000000002fab0	blr	x8
000000000002fab4	str	w0, [x19, #0x38]
000000000002fab8	ldp	x29, x30, [sp, #0x10]
000000000002fabc	ldp	x20, x19, [sp], #0x20
000000000002fac0	ret
```

### `ccPathEnumerator_Impl::Begin(int)`

- **符号原名**：`__ZN21ccPathEnumerator_Impl5BeginEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000002fadc	strb	wzr, [x0, #0x24]
000000000002fae0	adrp	x2, 0 ; 0x2f000
000000000002fae4	add	x2, x2, #0xf88
000000000002fae8	mov	x3, x0
000000000002faec	b	__ZN21ccPathEnumerator_Impl9EnumerateEiPFbRKNSt3__16vectorIiNS0_9allocatorIiEEEEPvES7_
```


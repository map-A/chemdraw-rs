# 类反汇编规范：`AtomTypeMap`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `AtomTypeMap::~AtomTypeMap()` | 12 | Medium |
| `AtomTypeMap::AtomTypeMap()` | 131 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `AtomTypeMap::AtomTypeMap()`

- **符号原名**：`__ZN11AtomTypeMapC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：131 行

```asm
000000000006fc44	stp	x22, x21, [sp, #-0x30]!
000000000006fc48	stp	x20, x19, [sp, #0x10]
000000000006fc4c	stp	x29, x30, [sp, #0x20]
000000000006fc50	add	x29, sp, #0x20
000000000006fc54	mov	x19, x0
000000000006fc58	stp	xzr, xzr, [x0]
000000000006fc5c	mov	x20, x0
000000000006fc60	str	xzr, [x20, #0x10]!
000000000006fc64	mov	x0, x20
000000000006fc68	mov	w1, #0x1
000000000006fc6c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000006fc70	mov	x8, x0
000000000006fc74	ldp	x0, x11, [x19]
000000000006fc78	add	x9, x8, x1, lsl #2
000000000006fc7c	mov	w12, #0x6
000000000006fc80	mov	x10, x8
000000000006fc84	str	w12, [x10], #0x4
000000000006fc88	cmp	x11, x0
000000000006fc8c	b.eq	0x6fc9c
000000000006fc90	ldr	w12, [x11, #-0x4]!
000000000006fc94	str	w12, [x8, #-0x4]!
000000000006fc98	b	0x6fc88
000000000006fc9c	stp	x8, x10, [x19]
000000000006fca0	str	x9, [x19, #0x10]
000000000006fca4	cbz	x0, 0x6fcb0
000000000006fca8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000006fcac	ldp	x10, x9, [x19, #0x8]
000000000006fcb0	cmp	x10, x9
000000000006fcb4	b.hs	0x6fccc
000000000006fcb8	mov	w8, #0x7
000000000006fcbc	str	w8, [x10], #0x4
000000000006fcc0	str	x10, [x19, #0x8]
000000000006fcc4	mov	x11, x10
000000000006fcc8	b	0x6fd5c
000000000006fccc	ldr	x0, [x19]
000000000006fcd0	sub	x8, x10, x0
000000000006fcd4	asr	x21, x8, #2
000000000006fcd8	add	x8, x21, #0x1
000000000006fcdc	lsr	x11, x8, #62
000000000006fce0	cbnz	x11, 0x6fe14
000000000006fce4	mov	x11, #0x7ffffffffffffffc
000000000006fce8	sub	x9, x9, x0
000000000006fcec	asr	x12, x9, #1
000000000006fcf0	cmp	x12, x8
000000000006fcf4	csel	x8, x12, x8, hi
000000000006fcf8	cmp	x9, x11
000000000006fcfc	mov	x9, #0x3fffffffffffffff
000000000006fd00	csel	x1, x8, x9, lo
000000000006fd04	cbz	x1, 0x6fd1c
000000000006fd08	mov	x0, x20
000000000006fd0c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000006fd10	mov	x8, x0
000000000006fd14	ldp	x0, x10, [x19]
000000000006fd18	b	0x6fd20
000000000006fd1c	mov	x8, #0x0
000000000006fd20	add	x12, x8, x21, lsl #2
000000000006fd24	add	x9, x8, x1, lsl #2
000000000006fd28	mov	w8, #0x7
000000000006fd2c	mov	x11, x12
000000000006fd30	str	w8, [x11], #0x4
000000000006fd34	cmp	x10, x0
000000000006fd38	b.eq	0x6fd48
000000000006fd3c	ldr	w8, [x10, #-0x4]!
000000000006fd40	str	w8, [x12, #-0x4]!
000000000006fd44	b	0x6fd34
000000000006fd48	stp	x12, x11, [x19]
000000000006fd4c	str	x9, [x19, #0x10]
000000000006fd50	cbz	x0, 0x6fd5c
000000000006fd54	bl	0x889280 ; symbol stub for: __ZdlPv
000000000006fd58	ldp	x11, x9, [x19, #0x8]
000000000006fd5c	cmp	x11, x9
000000000006fd60	b.hs	0x6fd74
000000000006fd64	mov	w8, #0x8
000000000006fd68	str	w8, [x11], #0x4
000000000006fd6c	str	x11, [x19, #0x8]
000000000006fd70	b	0x6fe00
000000000006fd74	ldr	x0, [x19]
000000000006fd78	sub	x8, x11, x0
000000000006fd7c	asr	x21, x8, #2
000000000006fd80	add	x8, x21, #0x1
000000000006fd84	lsr	x10, x8, #62
000000000006fd88	cbnz	x10, 0x6fe20
000000000006fd8c	mov	x10, #0x7ffffffffffffffc
000000000006fd90	sub	x9, x9, x0
000000000006fd94	asr	x12, x9, #1
000000000006fd98	cmp	x12, x8
000000000006fd9c	csel	x8, x12, x8, hi
000000000006fda0	cmp	x9, x10
000000000006fda4	mov	x9, #0x3fffffffffffffff
000000000006fda8	csel	x1, x8, x9, lo
000000000006fdac	cbz	x1, 0x6fdc4
000000000006fdb0	mov	x0, x20
000000000006fdb4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000006fdb8	mov	x8, x0
000000000006fdbc	ldp	x0, x11, [x19]
000000000006fdc0	b	0x6fdc8
000000000006fdc4	mov	x8, #0x0
000000000006fdc8	add	x9, x8, x21, lsl #2
000000000006fdcc	add	x8, x8, x1, lsl #2
000000000006fdd0	mov	w12, #0x8
000000000006fdd4	mov	x10, x9
000000000006fdd8	str	w12, [x10], #0x4
000000000006fddc	cmp	x11, x0
000000000006fde0	b.eq	0x6fdf0
000000000006fde4	ldr	w12, [x11, #-0x4]!
000000000006fde8	str	w12, [x9, #-0x4]!
000000000006fdec	b	0x6fddc
000000000006fdf0	stp	x9, x10, [x19]
000000000006fdf4	str	x8, [x19, #0x10]
000000000006fdf8	cbz	x0, 0x6fe00
000000000006fdfc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000006fe00	mov	x0, x19
000000000006fe04	ldp	x29, x30, [sp, #0x20]
000000000006fe08	ldp	x20, x19, [sp, #0x10]
000000000006fe0c	ldp	x22, x21, [sp], #0x30
000000000006fe10	ret
000000000006fe14	mov	x0, x19
000000000006fe18	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
000000000006fe1c	b	0x6fe28
000000000006fe20	mov	x0, x19
000000000006fe24	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
000000000006fe28	brk	#0x1
000000000006fe2c	b	0x6fe34
000000000006fe30	b	0x6fe34
000000000006fe34	mov	x20, x0
000000000006fe38	ldr	x0, [x19]
000000000006fe3c	cbz	x0, 0x6fe48
000000000006fe40	str	x0, [x19, #0x8]
000000000006fe44	bl	0x889280 ; symbol stub for: __ZdlPv
000000000006fe48	mov	x0, x20
000000000006fe4c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `AtomTypeMap::~AtomTypeMap()`

- **符号原名**：`__ZN11AtomTypeMapD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
000000000006a1d8	stp	x20, x19, [sp, #-0x20]!
000000000006a1dc	stp	x29, x30, [sp, #0x10]
000000000006a1e0	add	x29, sp, #0x10
000000000006a1e4	mov	x19, x0
000000000006a1e8	ldr	x0, [x0]
000000000006a1ec	cbz	x0, 0x6a1f8
000000000006a1f0	str	x0, [x19, #0x8]
000000000006a1f4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000006a1f8	mov	x0, x19
000000000006a1fc	ldp	x29, x30, [sp, #0x10]
000000000006a200	ldp	x20, x19, [sp], #0x20
000000000006a204	ret
```


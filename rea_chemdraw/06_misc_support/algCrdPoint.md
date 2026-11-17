# 类反汇编规范：`algCrdPoint`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `algCrdPoint::Merge(algPoint*, algPointParams*)` | 56 | Complex |
| `algCrdPoint::~algCrdPoint()` | 15 | Medium |
| `algCrdPoint::~algCrdPoint()` | 15 | Medium |
| `algCrdPoint::ComputeDistance(algPoint*, algPointParams*)` | 21 | Medium |
| `algCrdPoint::Dump(std::__1::basic_ostream<char, std::__1::char_traits<char>>&)` | 31 | Medium |
| `algCrdPoint::algCrdPoint(std::__1::vector<double, std::__1::allocator<double>>&)` | 23 | Medium |
| `algCrdPoint::Init(std::__1::vector<double, std::__1::allocator<double>>&)` | 71 | Complex |
| `algCrdPoint::algCrdPoint(algCrdPoint*)` | 25 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `algCrdPoint::Init(std::__1::vector<double, std::__1::allocator<double>>&)`

- **符号原名**：`__ZN11algCrdPoint4InitERNSt3__16vectorIdNS0_9allocatorIdEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：71 行

```asm
00000000003a6ad4	stp	x26, x25, [sp, #-0x50]!
00000000003a6ad8	stp	x24, x23, [sp, #0x10]
00000000003a6adc	stp	x22, x21, [sp, #0x20]
00000000003a6ae0	stp	x20, x19, [sp, #0x30]
00000000003a6ae4	stp	x29, x30, [sp, #0x40]
00000000003a6ae8	add	x29, sp, #0x40
00000000003a6aec	mov	x19, x1
00000000003a6af0	mov	x20, x0
00000000003a6af4	ldp	x9, x8, [x1]
00000000003a6af8	sub	x8, x8, x9
00000000003a6afc	asr	x1, x8, #3
00000000003a6b00	mov	x0, x19
00000000003a6b04	bl	__ZNSt3__16vectorIdNS_9allocatorIdEEE6resizeEm
00000000003a6b08	ldp	x23, x8, [x19]
00000000003a6b0c	cmp	x23, x8
00000000003a6b10	b.eq	0x3a6bd0
00000000003a6b14	add	x21, x20, #0x8
00000000003a6b18	add	x22, x20, #0x18
00000000003a6b1c	mov	x24, #0x7ffffffffffffff8
00000000003a6b20	mov	x25, #0x1fffffffffffffff
00000000003a6b24	ldp	x9, x8, [x20, #0x10]
00000000003a6b28	cmp	x9, x8
00000000003a6b2c	b.eq	0x3a6b40
00000000003a6b30	ldr	d0, [x23]
00000000003a6b34	str	d0, [x9], #0x8
00000000003a6b38	str	x9, [x20, #0x10]
00000000003a6b3c	b	0x3a6bc0
00000000003a6b40	ldr	x0, [x21]
00000000003a6b44	sub	x8, x9, x0
00000000003a6b48	asr	x26, x8, #3
00000000003a6b4c	add	x10, x26, #0x1
00000000003a6b50	lsr	x11, x10, #61
00000000003a6b54	cbnz	x11, 0x3a6be8
00000000003a6b58	asr	x11, x8, #2
00000000003a6b5c	cmp	x11, x10
00000000003a6b60	csel	x10, x11, x10, hi
00000000003a6b64	cmp	x8, x24
00000000003a6b68	csel	x1, x10, x25, lo
00000000003a6b6c	cbz	x1, 0x3a6b84
00000000003a6b70	mov	x0, x22
00000000003a6b74	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIdEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000003a6b78	mov	x8, x0
00000000003a6b7c	ldp	x0, x9, [x20, #0x8]
00000000003a6b80	b	0x3a6b88
00000000003a6b84	mov	x8, #0x0
00000000003a6b88	add	x10, x8, x26, lsl #3
00000000003a6b8c	ldr	d0, [x23]
00000000003a6b90	mov	x11, x10
00000000003a6b94	str	d0, [x11], #0x8
00000000003a6b98	cmp	x9, x0
00000000003a6b9c	b.eq	0x3a6bac
00000000003a6ba0	ldr	d0, [x9, #-0x8]!
00000000003a6ba4	str	d0, [x10, #-0x8]!
00000000003a6ba8	b	0x3a6b98
00000000003a6bac	add	x8, x8, x1, lsl #3
00000000003a6bb0	stp	x10, x11, [x20, #0x8]
00000000003a6bb4	str	x8, [x20, #0x18]
00000000003a6bb8	cbz	x0, 0x3a6bc0
00000000003a6bbc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a6bc0	add	x23, x23, #0x8
00000000003a6bc4	ldr	x8, [x19, #0x8]
00000000003a6bc8	cmp	x23, x8
00000000003a6bcc	b.ne	0x3a6b24
00000000003a6bd0	ldp	x29, x30, [sp, #0x40]
00000000003a6bd4	ldp	x20, x19, [sp, #0x30]
00000000003a6bd8	ldp	x22, x21, [sp, #0x20]
00000000003a6bdc	ldp	x24, x23, [sp, #0x10]
00000000003a6be0	ldp	x26, x25, [sp], #0x50
00000000003a6be4	ret
00000000003a6be8	mov	x0, x21
00000000003a6bec	bl	__ZNKSt3__16vectorIdNS_9allocatorIdEEE20__throw_length_errorB8ue170006Ev
```

### `algCrdPoint::Merge(algPoint*, algPointParams*)`

- **符号原名**：`__ZN11algCrdPoint5MergeEP8algPointP14algPointParams`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：56 行

```asm
00000000003a64d0	sub	sp, sp, #0x60
00000000003a64d4	stp	x24, x23, [sp, #0x20]
00000000003a64d8	stp	x22, x21, [sp, #0x30]
00000000003a64dc	stp	x20, x19, [sp, #0x40]
00000000003a64e0	stp	x29, x30, [sp, #0x50]
00000000003a64e4	add	x29, sp, #0x50
00000000003a64e8	mov	x20, x1
00000000003a64ec	mov	x21, x0
00000000003a64f0	ldp	x23, x22, [x0, #0x8]
00000000003a64f4	subs	x8, x22, x23
00000000003a64f8	asr	x19, x8, #3
00000000003a64fc	add	x0, sp, #0x8
00000000003a6500	mov	x1, x19
00000000003a6504	bl	__ZNSt3__16vectorIdNS_9allocatorIdEEEC2Em
00000000003a6508	cmp	x22, x23
00000000003a650c	b.eq	0x3a6544
00000000003a6510	mov	x8, #0x0
00000000003a6514	ldr	x9, [x21, #0x8]
00000000003a6518	ldr	x10, [x20, #0x8]
00000000003a651c	fmov	d0, #0.50000000
00000000003a6520	ldr	x11, [sp, #0x8]
00000000003a6524	ldr	d1, [x9, x8, lsl #3]
00000000003a6528	ldr	d2, [x10, x8, lsl #3]
00000000003a652c	fadd	d1, d1, d2
00000000003a6530	fmul	d1, d1, d0
00000000003a6534	str	d1, [x11, x8, lsl #3]
00000000003a6538	add	w8, w8, #0x1
00000000003a653c	cmp	x19, x8
00000000003a6540	b.hi	0x3a6524
00000000003a6544	mov	w0, #0x20
00000000003a6548	bl	0x889298 ; symbol stub for: __Znwm
00000000003a654c	mov	x19, x0
00000000003a6550	add	x1, sp, #0x8
00000000003a6554	bl	__ZN11algCrdPointC2ERNSt3__16vectorIdNS0_9allocatorIdEEEE
00000000003a6558	ldr	x0, [sp, #0x8]
00000000003a655c	cbz	x0, 0x3a6568
00000000003a6560	str	x0, [sp, #0x10]
00000000003a6564	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a6568	mov	x0, x19
00000000003a656c	ldp	x29, x30, [sp, #0x50]
00000000003a6570	ldp	x20, x19, [sp, #0x40]
00000000003a6574	ldp	x22, x21, [sp, #0x30]
00000000003a6578	ldp	x24, x23, [sp, #0x20]
00000000003a657c	add	sp, sp, #0x60
00000000003a6580	ret
00000000003a6584	mov	x20, x0
00000000003a6588	mov	x0, x19
00000000003a658c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a6590	b	0x3a6598
00000000003a6594	mov	x20, x0
00000000003a6598	ldr	x0, [sp, #0x8]
00000000003a659c	cbz	x0, 0x3a65a8
00000000003a65a0	str	x0, [sp, #0x10]
00000000003a65a4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a65a8	mov	x0, x20
00000000003a65ac	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `algCrdPoint::Dump(std::__1::basic_ostream<char, std::__1::char_traits<char>>&)`

- **符号原名**：`__ZN11algCrdPoint4DumpERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：31 行

```asm
00000000003a679c	stp	x22, x21, [sp, #-0x30]!
00000000003a67a0	stp	x20, x19, [sp, #0x10]
00000000003a67a4	stp	x29, x30, [sp, #0x20]
00000000003a67a8	add	x29, sp, #0x20
00000000003a67ac	ldp	x9, x8, [x0, #0x8]
00000000003a67b0	sub	x8, x8, x9
00000000003a67b4	lsr	x9, x8, #3
00000000003a67b8	cmp	w9, #0x1
00000000003a67bc	b.lt	0x3a6808
00000000003a67c0	mov	x19, x1
00000000003a67c4	mov	x20, x0
00000000003a67c8	ubfx	x8, x8, #3, #32
00000000003a67cc	sub	x22, x8, #0x1
00000000003a67d0	adrp	x21, 1391 ; 0x915000
00000000003a67d4	add	x21, x21, #0x6c1 ; literal pool for: " "
00000000003a67d8	ldr	x8, [x20, #0x8]
00000000003a67dc	ldr	d0, [x8, w22, uxtw #3]
00000000003a67e0	mov	x0, x19
00000000003a67e4	bl	0x888f68 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000003a67e8	cbz	x22, 0x3a6808
00000000003a67ec	mov	x0, x19
00000000003a67f0	mov	x1, x21
00000000003a67f4	mov	w2, #0x1
00000000003a67f8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000003a67fc	sub	x22, x22, #0x1
00000000003a6800	cmn	x22, #0x2
00000000003a6804	b.ne	0x3a67d8
00000000003a6808	ldp	x29, x30, [sp, #0x20]
00000000003a680c	ldp	x20, x19, [sp, #0x10]
00000000003a6810	ldp	x22, x21, [sp], #0x30
00000000003a6814	ret
```

### `algCrdPoint::algCrdPoint(algCrdPoint*)`

- **符号原名**：`__ZN11algCrdPointC2EPS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
0000000000705e94	stp	x20, x19, [sp, #-0x20]!
0000000000705e98	stp	x29, x30, [sp, #0x10]
0000000000705e9c	add	x29, sp, #0x10
0000000000705ea0	mov	x19, x0
0000000000705ea4	adrp	x8, 706 ; 0x9c7000
0000000000705ea8	add	x8, x8, #0xab0
0000000000705eac	add	x8, x8, #0x10
0000000000705eb0	str	x8, [x0]
0000000000705eb4	mov	x20, x0
0000000000705eb8	str	xzr, [x20, #0x8]!
0000000000705ebc	stp	xzr, xzr, [x0, #0x10]
0000000000705ec0	add	x1, x1, #0x8
0000000000705ec4	bl	__ZN11algCrdPoint4InitERNSt3__16vectorIdNS0_9allocatorIdEEEE
0000000000705ec8	mov	x0, x19
0000000000705ecc	ldp	x29, x30, [sp, #0x10]
0000000000705ed0	ldp	x20, x19, [sp], #0x20
0000000000705ed4	ret
0000000000705ed8	mov	x8, x20
0000000000705edc	mov	x20, x0
0000000000705ee0	ldr	x0, [x8]
0000000000705ee4	cbz	x0, 0x705ef0
0000000000705ee8	str	x0, [x19, #0x10]
0000000000705eec	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000705ef0	mov	x0, x20
0000000000705ef4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `algCrdPoint::algCrdPoint(std::__1::vector<double, std::__1::allocator<double>>&)`

- **符号原名**：`__ZN11algCrdPointC2ERNSt3__16vectorIdNS0_9allocatorIdEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
00000000003a6a78	stp	x20, x19, [sp, #-0x20]!
00000000003a6a7c	stp	x29, x30, [sp, #0x10]
00000000003a6a80	add	x29, sp, #0x10
00000000003a6a84	mov	x19, x0
00000000003a6a88	adrp	x8, 1569 ; 0x9c7000
00000000003a6a8c	add	x8, x8, #0xac0
00000000003a6a90	str	x8, [x0]
00000000003a6a94	mov	x20, x0
00000000003a6a98	str	xzr, [x20, #0x8]!
00000000003a6a9c	stp	xzr, xzr, [x0, #0x10]
00000000003a6aa0	bl	__ZN11algCrdPoint4InitERNSt3__16vectorIdNS0_9allocatorIdEEEE
00000000003a6aa4	mov	x0, x19
00000000003a6aa8	ldp	x29, x30, [sp, #0x10]
00000000003a6aac	ldp	x20, x19, [sp], #0x20
00000000003a6ab0	ret
00000000003a6ab4	mov	x8, x20
00000000003a6ab8	mov	x20, x0
00000000003a6abc	ldr	x0, [x8]
00000000003a6ac0	cbz	x0, 0x3a6acc
00000000003a6ac4	str	x0, [x19, #0x10]
00000000003a6ac8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a6acc	mov	x0, x20
00000000003a6ad0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `algCrdPoint::ComputeDistance(algPoint*, algPointParams*)`

- **符号原名**：`__ZN11algCrdPoint15ComputeDistanceEP8algPointP14algPointParams`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
00000000003a6740	ldp	x8, x9, [x0, #0x8]
00000000003a6744	sub	x10, x9, x8
00000000003a6748	lsr	x9, x10, #3
00000000003a674c	cmp	w9, #0x1
00000000003a6750	b.lt	0x3a6788
00000000003a6754	ldr	x9, [x1, #0x8]
00000000003a6758	ubfx	x10, x10, #3, #32
00000000003a675c	add	x10, x10, #0x1
00000000003a6760	movi	d0, #0000000000000000
00000000003a6764	sub	w11, w10, #0x2
00000000003a6768	ldr	d1, [x8, w11, uxtw #3]
00000000003a676c	ldr	d2, [x9, w11, uxtw #3]
00000000003a6770	fsub	d1, d1, d2
00000000003a6774	fmadd	d0, d1, d1, d0
00000000003a6778	sub	x10, x10, #0x1
00000000003a677c	cmp	x10, #0x1
00000000003a6780	b.hi	0x3a6764
00000000003a6784	b	0x3a678c
00000000003a6788	movi	d0, #0000000000000000
00000000003a678c	fsqrt	d0, d0
00000000003a6790	ret
```

### `algCrdPoint::~algCrdPoint()`

- **符号原名**：`__ZN11algCrdPointD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
00000000003a66c8	stp	x20, x19, [sp, #-0x20]!
00000000003a66cc	stp	x29, x30, [sp, #0x10]
00000000003a66d0	add	x29, sp, #0x10
00000000003a66d4	mov	x19, x0
00000000003a66d8	adrp	x8, 1569 ; 0x9c7000
00000000003a66dc	add	x8, x8, #0xac0
00000000003a66e0	str	x8, [x0]
00000000003a66e4	ldr	x0, [x0, #0x8]
00000000003a66e8	cbz	x0, 0x3a66f4
00000000003a66ec	str	x0, [x19, #0x10]
00000000003a66f0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a66f4	mov	x0, x19
00000000003a66f8	ldp	x29, x30, [sp, #0x10]
00000000003a66fc	ldp	x20, x19, [sp], #0x20
00000000003a6700	ret
```

### `algCrdPoint::~algCrdPoint()`

- **符号原名**：`__ZN11algCrdPointD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
00000000003a6704	stp	x20, x19, [sp, #-0x20]!
00000000003a6708	stp	x29, x30, [sp, #0x10]
00000000003a670c	add	x29, sp, #0x10
00000000003a6710	mov	x19, x0
00000000003a6714	adrp	x8, 1569 ; 0x9c7000
00000000003a6718	add	x8, x8, #0xac0
00000000003a671c	str	x8, [x0]
00000000003a6720	ldr	x0, [x0, #0x8]
00000000003a6724	cbz	x0, 0x3a6730
00000000003a6728	str	x0, [x19, #0x10]
00000000003a672c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003a6730	mov	x0, x19
00000000003a6734	ldp	x29, x30, [sp, #0x10]
00000000003a6738	ldp	x20, x19, [sp], #0x20
00000000003a673c	b	0x889280 ; symbol stub for: __ZdlPv
```


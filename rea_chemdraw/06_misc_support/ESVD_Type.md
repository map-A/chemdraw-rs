# 类反汇编规范：`ESVD_Type`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ESVD_Type::MakeEsvdBitmask()` | 33 | Complex |
| `ESVD_Type::Text(bool) const` | 153 | Complex |
| `ESVD_Type::ESVD_Type(CompactType const&)` | 19 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ESVD_Type::Text(bool) const`

- **符号原名**：`__ZNK9ESVD_Type4TextEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：153 行

```asm
00000000006a5428	sub	sp, sp, #0x70
00000000006a542c	stp	x22, x21, [sp, #0x40]
00000000006a5430	stp	x20, x19, [sp, #0x50]
00000000006a5434	stp	x29, x30, [sp, #0x60]
00000000006a5438	add	x29, sp, #0x60
00000000006a543c	mov	x21, x1
00000000006a5440	mov	x20, x0
00000000006a5444	mov	x19, x8
00000000006a5448	adrp	x1, 626 ; 0x917000
00000000006a544c	add	x1, x1, #0x84f ; literal pool for: "["
00000000006a5450	mov	x0, x8
00000000006a5454	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006a5458	cbz	w21, 0x6a548c
00000000006a545c	ldr	w1, [x20]
00000000006a5460	adrp	x0, 848 ; 0x9f5000
00000000006a5464	add	x0, x0, #0x780
00000000006a5468	bl	__ZNK15ccPeriodicTable9GetSymbolEi
00000000006a546c	ldrb	w8, [x0, #0x17]
00000000006a5470	sxtb	w9, w8
00000000006a5474	ldp	x10, x11, [x0]
00000000006a5478	cmp	w9, #0x0
00000000006a547c	csel	x1, x10, x0, lt
00000000006a5480	csel	x2, x11, x8, lt
00000000006a5484	mov	x0, x19
00000000006a5488	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000006a548c	ldr	w0, [x20, #0xc]
00000000006a5490	mov	w1, #0x0
00000000006a5494	bl	__Z14ccBondTypeChar10ccBondCodeb
00000000006a5498	mov	x1, x0
00000000006a549c	mov	x0, x19
00000000006a54a0	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000006a54a4	ldr	w0, [x20, #0x10]
00000000006a54a8	mov	w1, #0x0
00000000006a54ac	bl	__Z14ccBondTypeChar10ccBondCodeb
00000000006a54b0	mov	x1, x0
00000000006a54b4	mov	x0, x19
00000000006a54b8	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000006a54bc	ldr	w0, [x20, #0x14]
00000000006a54c0	add	x22, sp, #0x20
00000000006a54c4	add	x8, sp, #0x20
00000000006a54c8	mov	x1, #0x0
00000000006a54cc	bl	__ZN2cs8NumToStrEiPKc
00000000006a54d0	ldrb	w8, [sp, #0x37]
00000000006a54d4	sxtb	w9, w8
00000000006a54d8	ldp	x10, x11, [sp, #0x20]
00000000006a54dc	cmp	w9, #0x0
00000000006a54e0	csel	x1, x10, x22, lt
00000000006a54e4	csel	x2, x11, x8, lt
00000000006a54e8	mov	x0, x19
00000000006a54ec	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000006a54f0	ldrsb	w8, [sp, #0x37]
00000000006a54f4	tbz	w8, #0x1f, 0x6a5500
00000000006a54f8	ldr	x0, [sp, #0x20]
00000000006a54fc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006a5500	ldr	w8, [x20, #0x8]
00000000006a5504	cbnz	w8, 0x6a5510
00000000006a5508	ldr	w9, [x20, #0x4]
00000000006a550c	cbz	w9, 0x6a5600
00000000006a5510	cbz	w21, 0x6a5524
00000000006a5514	mov	x0, x19
00000000006a5518	mov	w1, #0x28
00000000006a551c	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000006a5520	ldr	w8, [x20, #0x8]
00000000006a5524	cbz	w8, 0x6a5534
00000000006a5528	mov	x0, x19
00000000006a552c	mov	w1, #0x2a
00000000006a5530	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000006a5534	ldr	w8, [x20, #0x4]
00000000006a5538	cmp	w8, #0x1
00000000006a553c	b.lt	0x6a5550
00000000006a5540	mov	x0, x19
00000000006a5544	mov	w1, #0x2b
00000000006a5548	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000006a554c	ldr	w8, [x20, #0x4]
00000000006a5550	tbz	w8, #0x1f, 0x6a5560
00000000006a5554	mov	x0, x19
00000000006a5558	mov	w1, #0x2d
00000000006a555c	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000006a5560	cbz	w21, 0x6a5604
00000000006a5564	mov	x0, x19
00000000006a5568	mov	w1, #0x29
00000000006a556c	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000006a5570	ldr	w0, [x20, #0x18]
00000000006a5574	add	x20, sp, #0x8
00000000006a5578	add	x8, sp, #0x8
00000000006a557c	mov	x1, #0x0
00000000006a5580	bl	__ZN2cs8NumToStrEiPKc
00000000006a5584	ldrsb	w8, [sp, #0x1f]
00000000006a5588	ldr	x9, [sp, #0x8]
00000000006a558c	cmp	w8, #0x0
00000000006a5590	csel	x1, x9, x20, lt
00000000006a5594	add	x0, sp, #0x8
00000000006a5598	mov	w2, #0x2f
00000000006a559c	bl	0x888d1c ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertENS_11__wrap_iterIPKcEEc
00000000006a55a0	ldr	x8, [sp, #0x18]
00000000006a55a4	str	x8, [sp, #0x30]
00000000006a55a8	ldur	q0, [sp, #0x8]
00000000006a55ac	str	q0, [sp, #0x20]
00000000006a55b0	stp	xzr, xzr, [sp, #0x10]
00000000006a55b4	str	xzr, [sp, #0x8]
00000000006a55b8	lsr	x8, x8, #56
00000000006a55bc	sxtb	w9, w8
00000000006a55c0	ldp	x10, x11, [sp, #0x20]
00000000006a55c4	cmp	w9, #0x0
00000000006a55c8	add	x9, sp, #0x20
00000000006a55cc	csel	x1, x10, x9, lt
00000000006a55d0	csel	x2, x11, x8, lt
00000000006a55d4	mov	x0, x19
00000000006a55d8	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000006a55dc	ldrsb	w8, [sp, #0x37]
00000000006a55e0	tbz	w8, #0x1f, 0x6a55ec
00000000006a55e4	ldr	x0, [sp, #0x20]
00000000006a55e8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006a55ec	ldrsb	w8, [sp, #0x1f]
00000000006a55f0	tbz	w8, #0x1f, 0x6a5604
00000000006a55f4	ldr	x0, [sp, #0x8]
00000000006a55f8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006a55fc	b	0x6a5604
00000000006a5600	cbnz	w21, 0x6a5570
00000000006a5604	mov	x0, x19
00000000006a5608	mov	w1, #0x5d
00000000006a560c	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000006a5610	ldp	x29, x30, [sp, #0x60]
00000000006a5614	ldp	x20, x19, [sp, #0x50]
00000000006a5618	ldp	x22, x21, [sp, #0x40]
00000000006a561c	add	sp, sp, #0x70
00000000006a5620	ret
00000000006a5624	mov	x20, x0
00000000006a5628	ldrsb	w8, [sp, #0x37]
00000000006a562c	tbz	w8, #0x1f, 0x6a5640
00000000006a5630	ldr	x0, [sp, #0x20]
00000000006a5634	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006a5638	b	0x6a5640
00000000006a563c	mov	x20, x0
00000000006a5640	ldrsb	w8, [sp, #0x1f]
00000000006a5644	tbz	w8, #0x1f, 0x6a5674
00000000006a5648	ldr	x0, [sp, #0x8]
00000000006a564c	b	0x6a5664
00000000006a5650	b	0x6a5670
00000000006a5654	mov	x20, x0
00000000006a5658	ldrsb	w8, [sp, #0x37]
00000000006a565c	tbz	w8, #0x1f, 0x6a5674
00000000006a5660	ldr	x0, [sp, #0x20]
00000000006a5664	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006a5668	b	0x6a5674
00000000006a566c	b	0x6a5670
00000000006a5670	mov	x20, x0
00000000006a5674	ldrsb	w8, [x19, #0x17]
00000000006a5678	tbz	w8, #0x1f, 0x6a5684
00000000006a567c	ldr	x0, [x19]
00000000006a5680	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006a5684	mov	x0, x20
00000000006a5688	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ESVD_Type::MakeEsvdBitmask()`

- **符号原名**：`__ZN9ESVD_Type15MakeEsvdBitmaskEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：33 行

```asm
00000000006a4b5c	ldr	w8, [x0, #0x4]
00000000006a4b60	add	w8, w8, #0x1
00000000006a4b64	cmp	w8, #0x2
00000000006a4b68	b.hi	0x6a4b7c
00000000006a4b6c	adrp	x9, 709 ; 0x969000
00000000006a4b70	add	x9, x9, #0xf8c
00000000006a4b74	ldr	w8, [x9, w8, sxtw #2]
00000000006a4b78	b	0x6a4b80
00000000006a4b7c	mov	w8, #0x0
00000000006a4b80	ldp	w9, w10, [x0, #0x8]
00000000006a4b84	cmp	w10, #0x2
00000000006a4b88	b.ne	0x6a4b94
00000000006a4b8c	mov	w10, #0xc
00000000006a4b90	b	0x6a4ba8
00000000006a4b94	ldr	w10, [x0, #0x10]
00000000006a4b98	mov	w11, #0x5
00000000006a4b9c	mov	w12, #0x3
00000000006a4ba0	cmp	w10, #0x1
00000000006a4ba4	csel	w10, w12, w11, eq
00000000006a4ba8	mov	w11, #0x2000
00000000006a4bac	mov	w12, #0x4000
00000000006a4bb0	cmp	w9, #0x0
00000000006a4bb4	csel	w9, w12, w11, eq
00000000006a4bb8	orr	w8, w8, w9
00000000006a4bbc	orr	w8, w8, w10
00000000006a4bc0	ldr	w9, [x0, #0x14]
00000000006a4bc4	mov	w10, #0x10
00000000006a4bc8	mov	w11, #0x20
00000000006a4bcc	cmp	w9, #0x0
00000000006a4bd0	csel	w9, w11, w10, eq
00000000006a4bd4	orr	w8, w8, w9
00000000006a4bd8	str	w8, [x0, #0x1c]
00000000006a4bdc	ret
```

### `ESVD_Type::ESVD_Type(CompactType const&)`

- **符号原名**：`__ZN9ESVD_TypeC2ERK11CompactType`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
00000000006a5c78	stp	x20, x19, [sp, #-0x20]!
00000000006a5c7c	stp	x29, x30, [sp, #0x10]
00000000006a5c80	add	x29, sp, #0x10
00000000006a5c84	mov	x19, x0
00000000006a5c88	ldp	w8, w9, [x1]
00000000006a5c8c	str	w8, [x0]
00000000006a5c90	adrp	x8, 708 ; 0x969000
00000000006a5c94	add	x8, x8, #0xc44
00000000006a5c98	mov	w10, #0x1c
00000000006a5c9c	madd	x8, x9, x10, x8
00000000006a5ca0	ldur	q0, [x8, #0x4]
00000000006a5ca4	stur	q0, [x0, #0x4]
00000000006a5ca8	ldur	d0, [x8, #0x14]
00000000006a5cac	stur	d0, [x0, #0x14]
00000000006a5cb0	bl	__ZN9ESVD_Type15MakeEsvdBitmaskEv
00000000006a5cb4	mov	x0, x19
00000000006a5cb8	ldp	x29, x30, [sp, #0x10]
00000000006a5cbc	ldp	x20, x19, [sp], #0x20
00000000006a5cc0	ret
```


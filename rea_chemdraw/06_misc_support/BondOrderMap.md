# 类反汇编规范：`BondOrderMap`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `BondOrderMap::Erase(int)` | 30 | Medium |
| `BondOrderMap::AddAttachment(int, short, bool)` | 64 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `BondOrderMap::AddAttachment(int, short, bool)`

- **符号原名**：`__ZN12BondOrderMap13AddAttachmentEisb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：64 行

```asm
0000000000211e04	sub	sp, sp, #0x30
0000000000211e08	stp	x20, x19, [sp, #0x10]
0000000000211e0c	stp	x29, x30, [sp, #0x20]
0000000000211e10	add	x29, sp, #0x20
0000000000211e14	mov	x19, x0
0000000000211e18	str	w1, [sp, #0x8]
0000000000211e1c	strh	w2, [sp, #0xc]
0000000000211e20	cbz	w3, 0x211e38
0000000000211e24	ldr	x1, [x19]
0000000000211e28	add	x2, sp, #0x8
0000000000211e2c	mov	x0, x19
0000000000211e30	bl	__ZNSt3__16vectorINS_4pairIisEENS_9allocatorIS2_EEE6insertENS_11__wrap_iterIPKS2_EERS7_
0000000000211e34	b	0x211e58
0000000000211e38	mov	x0, x19
0000000000211e3c	ldr	x9, [x0, #0x10]!
0000000000211e40	ldur	x8, [x0, #-0x8]
0000000000211e44	cmp	x8, x9
0000000000211e48	b.eq	0x211e68
0000000000211e4c	ldr	x9, [sp, #0x8]
0000000000211e50	str	x9, [x8], #0x8
0000000000211e54	str	x8, [x19, #0x8]
0000000000211e58	ldp	x29, x30, [sp, #0x20]
0000000000211e5c	ldp	x20, x19, [sp, #0x10]
0000000000211e60	add	sp, sp, #0x30
0000000000211e64	ret
0000000000211e68	ldr	x9, [x19]
0000000000211e6c	sub	x8, x8, x9
0000000000211e70	asr	x20, x8, #3
0000000000211e74	add	x9, x20, #0x1
0000000000211e78	lsr	x10, x9, #61
0000000000211e7c	cbnz	x10, 0x211efc
0000000000211e80	asr	x10, x8, #2
0000000000211e84	cmp	x10, x9
0000000000211e88	csel	x9, x10, x9, hi
0000000000211e8c	mov	x10, #0x7ffffffffffffff8
0000000000211e90	mov	x11, #0x1fffffffffffffff
0000000000211e94	cmp	x8, x10
0000000000211e98	csel	x1, x9, x11, lo
0000000000211e9c	cbz	x1, 0x211ea8
0000000000211ea0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_4pairIisEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000211ea4	b	0x211eac
0000000000211ea8	mov	x0, #0x0
0000000000211eac	add	x9, x0, x20, lsl #3
0000000000211eb0	add	x8, x0, x1, lsl #3
0000000000211eb4	ldr	x11, [sp, #0x8]
0000000000211eb8	mov	x10, x9
0000000000211ebc	str	x11, [x10], #0x8
0000000000211ec0	ldp	x11, x0, [x19]
0000000000211ec4	cmp	x0, x11
0000000000211ec8	b.eq	0x211ee0
0000000000211ecc	ldr	x12, [x0, #-0x8]!
0000000000211ed0	str	x12, [x9, #-0x8]!
0000000000211ed4	cmp	x0, x11
0000000000211ed8	b.ne	0x211ecc
0000000000211edc	ldr	x0, [x19]
0000000000211ee0	stp	x9, x10, [x19]
0000000000211ee4	str	x8, [x19, #0x10]
0000000000211ee8	cbz	x0, 0x211e58
0000000000211eec	ldp	x29, x30, [sp, #0x20]
0000000000211ef0	ldp	x20, x19, [sp, #0x10]
0000000000211ef4	add	sp, sp, #0x30
0000000000211ef8	b	0x889280 ; symbol stub for: __ZdlPv
0000000000211efc	mov	x0, x19
0000000000211f00	bl	__ZNKSt3__16vectorINS_4pairIisEENS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
```

### `BondOrderMap::Erase(int)`

- **符号原名**：`__ZN12BondOrderMap5EraseEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
00000000001fa590	cmn	w1, #0x1
00000000001fa594	b.eq	0x1fa5c4
00000000001fa598	ldp	x9, x8, [x0]
00000000001fa59c	cmp	x9, x8
00000000001fa5a0	b.eq	0x1fa5c4
00000000001fa5a4	mov	x10, #0x0
00000000001fa5a8	ldr	w11, [x9, x10]
00000000001fa5ac	cmp	w11, w1
00000000001fa5b0	b.eq	0x1fa5cc
00000000001fa5b4	add	x10, x10, #0x8
00000000001fa5b8	add	x11, x9, x10
00000000001fa5bc	cmp	x11, x8
00000000001fa5c0	b.ne	0x1fa5a8
00000000001fa5c4	mov	w0, #0x0
00000000001fa5c8	ret
00000000001fa5cc	add	x10, x9, x10
00000000001fa5d0	add	x9, x10, #0x8
00000000001fa5d4	cmp	x9, x8
00000000001fa5d8	b.eq	0x1fa5fc
00000000001fa5dc	ldr	w10, [x9]
00000000001fa5e0	stur	w10, [x9, #-0x8]
00000000001fa5e4	ldrh	w10, [x9, #0x4]
00000000001fa5e8	sturh	w10, [x9, #-0x4]
00000000001fa5ec	add	x9, x9, #0x8
00000000001fa5f0	cmp	x9, x8
00000000001fa5f4	b.ne	0x1fa5dc
00000000001fa5f8	sub	x10, x9, #0x8
00000000001fa5fc	str	x10, [x0, #0x8]
00000000001fa600	mov	w0, #0x1
00000000001fa604	ret
```


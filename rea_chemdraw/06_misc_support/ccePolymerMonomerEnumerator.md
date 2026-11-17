# 类反汇编规范：`ccePolymerMonomerEnumerator`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccePolymerMonomerEnumerator::ccePolymerMonomerEnumerator(ccePolymer const&, ccePolymerMonomerEnumerator::ccePMEAmbiguityType, ccePolymerMonomerEnumerator::ccePMERepeatCountExpandType)` | 58 | Complex |
| `ccePolymerMonomerEnumerator::ccePolymerMonomerEnumerator(ccePolymer const&, ccePolymerMonomerEnumerator::ccePMEAmbiguityType, ccePolymerMonomerEnumerator::ccePMERepeatCountExpandType)` | 1 | Trivial/Inline |
| `ccePolymerMonomerEnumerator::~ccePolymerMonomerEnumerator()` | 17 | Medium |
| `ccePolymerMonomerEnumerator::~ccePolymerMonomerEnumerator()` | 1 | Trivial/Inline |
| `ccePolymerMonomerEnumerator::PrepareForMonomerReturn(unsigned long, cceMonomer*, cceMonomer*&)` | 85 | Complex |
| `ccePolymerMonomerEnumerator::Next(unsigned long&, cceMonomer*&, cceMonomer*&, unsigned long&)` | 267 | Complex |
| `ccePolymerMonomerEnumerator::GetMonomerOptions()` | 3 | Trivial/Inline |
| `ccePolymerMonomerEnumerator::SpecifyMonomer(cceMonomer*)` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccePolymerMonomerEnumerator::Next(unsigned long&, cceMonomer*&, cceMonomer*&, unsigned long&)`

- **符号原名**：`__ZN27ccePolymerMonomerEnumerator4NextERmRP10cceMonomerS3_S0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：267 行

```asm
0000000000304cd4	sub	sp, sp, #0xa0
0000000000304cd8	stp	x28, x27, [sp, #0x40]
0000000000304cdc	stp	x26, x25, [sp, #0x50]
0000000000304ce0	stp	x24, x23, [sp, #0x60]
0000000000304ce4	stp	x22, x21, [sp, #0x70]
0000000000304ce8	stp	x20, x19, [sp, #0x80]
0000000000304cec	stp	x29, x30, [sp, #0x90]
0000000000304cf0	add	x29, sp, #0x90
0000000000304cf4	mov	x22, x4
0000000000304cf8	mov	x28, x3
0000000000304cfc	stp	x2, x1, [sp, #0x10]
0000000000304d00	mov	x21, x0
0000000000304d04	add	x26, x0, #0x10
0000000000304d08	ldp	x9, x8, [x0, #0x30]
0000000000304d0c	add	x8, x8, x9
0000000000304d10	sub	x8, x8, #0x1
0000000000304d14	ldr	x9, [x0, #0x18]
0000000000304d18	lsr	x10, x8, #6
0000000000304d1c	and	x10, x10, #0x3fffffffffffff8
0000000000304d20	ldr	x9, [x9, x10]
0000000000304d24	and	x8, x8, #0x1ff
0000000000304d28	ldr	x20, [x9, x8, lsl #3]
0000000000304d2c	ldp	x9, x8, [x0, #0x90]
0000000000304d30	add	x8, x8, x9
0000000000304d34	sub	x8, x8, #0x1
0000000000304d38	ldr	x9, [x0, #0x78]
0000000000304d3c	lsr	x10, x8, #6
0000000000304d40	and	x10, x10, #0x3fffffffffffff8
0000000000304d44	ldr	x9, [x9, x10]
0000000000304d48	and	x8, x8, #0x1ff
0000000000304d4c	ldr	x19, [x9, x8, lsl #3]
0000000000304d50	add	x25, x0, #0x70
0000000000304d54	str	x19, [sp, #0x30]
0000000000304d58	add	x24, x0, #0x40
0000000000304d5c	ldp	x9, x8, [x0, #0x60]
0000000000304d60	add	x8, x8, x9
0000000000304d64	sub	x8, x8, #0x1
0000000000304d68	ldr	x9, [x0, #0x48]
0000000000304d6c	lsr	x10, x8, #6
0000000000304d70	and	x10, x10, #0x3fffffffffffff8
0000000000304d74	ldr	x9, [x9, x10]
0000000000304d78	and	x8, x8, #0x1ff
0000000000304d7c	ldr	x23, [x9, x8, lsl #3]
0000000000304d80	ldr	x0, [x20, #0x68]
0000000000304d84	ldr	x8, [x0]
0000000000304d88	ldr	x8, [x8, #0x10]
0000000000304d8c	blr	x8
0000000000304d90	cmp	x19, x0
0000000000304d94	b.hs	0x304f14
0000000000304d98	str	x19, [sp, #0x38]
0000000000304d9c	ldr	x0, [x20, #0x68]
0000000000304da0	ldr	x8, [x0]
0000000000304da4	ldr	x8, [x8, #0x40]
0000000000304da8	add	x1, sp, #0x38
0000000000304dac	blr	x8
0000000000304db0	cbz	x0, 0x304de4
0000000000304db4	adrp	x1, 1722 ; 0x9be000
0000000000304db8	add	x1, x1, #0xd60
0000000000304dbc	adrp	x2, 1724 ; 0x9c0000
0000000000304dc0	add	x2, x2, #0xf78
0000000000304dc4	mov	x3, #0x0
0000000000304dc8	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000304dcc	str	x0, [sp, #0x20]
0000000000304dd0	cbz	x0, 0x304de4
0000000000304dd4	mov	x27, x0
0000000000304dd8	ldrsw	x8, [x0, #0x78]
0000000000304ddc	cmp	x23, x8
0000000000304de0	b.lo	0x304e90
0000000000304de4	str	x22, [sp, #0x8]
0000000000304de8	mov	x22, x28
0000000000304dec	add	x23, x19, #0x1
0000000000304df0	adrp	x28, 1722 ; 0x9be000
0000000000304df4	add	x28, x28, #0xd60
0000000000304df8	adrp	x19, 1724 ; 0x9c0000
0000000000304dfc	add	x19, x19, #0xf78
0000000000304e00	str	x23, [sp, #0x30]
0000000000304e04	ldr	x0, [x20, #0x68]
0000000000304e08	ldr	x8, [x0]
0000000000304e0c	ldr	x8, [x8, #0x10]
0000000000304e10	blr	x8
0000000000304e14	cmp	x23, x0
0000000000304e18	b.hs	0x304f98
0000000000304e1c	str	x23, [sp, #0x38]
0000000000304e20	ldr	x0, [x20, #0x68]
0000000000304e24	ldr	x8, [x0]
0000000000304e28	ldr	x8, [x8, #0x40]
0000000000304e2c	add	x1, sp, #0x38
0000000000304e30	blr	x8
0000000000304e34	cbz	x0, 0x304e50
0000000000304e38	mov	x1, x28
0000000000304e3c	mov	x2, x19
0000000000304e40	mov	x3, #0x0
0000000000304e44	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000304e48	mov	x27, x0
0000000000304e4c	b	0x304e54
0000000000304e50	mov	x27, #0x0
0000000000304e54	str	x27, [sp, #0x20]
0000000000304e58	add	x23, x23, #0x1
0000000000304e5c	cbz	x27, 0x304e00
0000000000304e60	ldr	x8, [x21, #0x98]
0000000000304e64	sub	x8, x8, #0x1
0000000000304e68	str	x8, [x21, #0x98]
0000000000304e6c	mov	x0, x25
0000000000304e70	mov	w1, #0x1
0000000000304e74	bl	__ZNSt3__15dequeImNS_9allocatorImEEE25__maybe_remove_back_spareB8ue170006Eb
0000000000304e78	add	x1, sp, #0x30
0000000000304e7c	mov	x0, x25
0000000000304e80	bl	__ZNSt3__15dequeImNS_9allocatorImEEE9push_backERKm
0000000000304e84	mov	x23, #0x0
0000000000304e88	mov	x28, x22
0000000000304e8c	ldr	x22, [sp, #0x8]
0000000000304e90	add	x8, x23, #0x1
0000000000304e94	str	x8, [sp, #0x28]
0000000000304e98	ldr	x8, [x21, #0x68]
0000000000304e9c	sub	x8, x8, #0x1
0000000000304ea0	str	x8, [x21, #0x68]
0000000000304ea4	mov	x0, x24
0000000000304ea8	mov	w1, #0x1
0000000000304eac	bl	__ZNSt3__15dequeImNS_9allocatorImEEE25__maybe_remove_back_spareB8ue170006Eb
0000000000304eb0	add	x1, sp, #0x28
0000000000304eb4	mov	x0, x24
0000000000304eb8	bl	__ZNSt3__15dequeImNS_9allocatorImEEE9push_backERKm
0000000000304ebc	ldr	x8, [x27]
0000000000304ec0	ldr	x8, [x8, #0x10]
0000000000304ec4	mov	x0, x27
0000000000304ec8	blr	x8
0000000000304ecc	cmp	w0, #0x8, lsl #12
0000000000304ed0	b.ne	0x305000
0000000000304ed4	ldr	x8, [sp, #0x10]
0000000000304ed8	str	x27, [x8]
0000000000304edc	ldr	x8, [x21, #0xa0]
0000000000304ee0	add	x9, x8, #0x1
0000000000304ee4	str	x9, [x21, #0xa0]
0000000000304ee8	ldr	x9, [sp, #0x18]
0000000000304eec	str	x8, [x9]
0000000000304ef0	ldr	x8, [x27, #0x60]
0000000000304ef4	str	x8, [x22]
0000000000304ef8	ldr	x1, [x9]
0000000000304efc	mov	x0, x21
0000000000304f00	mov	x2, x27
0000000000304f04	mov	x3, x28
0000000000304f08	bl	__ZN27ccePolymerMonomerEnumerator23PrepareForMonomerReturnEmP10cceMonomerRS1_
0000000000304f0c	mov	w27, #0x0
0000000000304f10	b	0x3050dc
0000000000304f14	ldr	x8, [x21, #0x38]
0000000000304f18	sub	x8, x8, #0x1
0000000000304f1c	str	x8, [x21, #0x38]
0000000000304f20	mov	w27, #0x1
0000000000304f24	mov	x0, x26
0000000000304f28	mov	w1, #0x1
0000000000304f2c	bl	__ZNSt3__15dequeIP8cceGroupNS_9allocatorIS2_EEE25__maybe_remove_back_spareB8ue170006Eb
0000000000304f30	ldr	x8, [x21, #0x98]
0000000000304f34	sub	x8, x8, #0x1
0000000000304f38	str	x8, [x21, #0x98]
0000000000304f3c	mov	x0, x25
0000000000304f40	mov	w1, #0x1
0000000000304f44	bl	__ZNSt3__15dequeImNS_9allocatorImEEE25__maybe_remove_back_spareB8ue170006Eb
0000000000304f48	ldr	x8, [x21, #0x68]
0000000000304f4c	sub	x8, x8, #0x1
0000000000304f50	str	x8, [x21, #0x68]
0000000000304f54	mov	x0, x24
0000000000304f58	mov	w1, #0x1
0000000000304f5c	bl	__ZNSt3__15dequeImNS_9allocatorImEEE25__maybe_remove_back_spareB8ue170006Eb
0000000000304f60	ldr	x8, [x21, #0x38]
0000000000304f64	cbz	x8, 0x3050dc
0000000000304f68	mov	x0, x21
0000000000304f6c	ldp	x2, x1, [sp, #0x10]
0000000000304f70	mov	x3, x28
0000000000304f74	mov	x4, x22
0000000000304f78	ldp	x29, x30, [sp, #0x90]
0000000000304f7c	ldp	x20, x19, [sp, #0x80]
0000000000304f80	ldp	x22, x21, [sp, #0x70]
0000000000304f84	ldp	x24, x23, [sp, #0x60]
0000000000304f88	ldp	x26, x25, [sp, #0x50]
0000000000304f8c	ldp	x28, x27, [sp, #0x40]
0000000000304f90	add	sp, sp, #0xa0
0000000000304f94	b	__ZN27ccePolymerMonomerEnumerator4NextERmRP10cceMonomerS3_S0_
0000000000304f98	ldr	x8, [x21, #0x38]
0000000000304f9c	sub	x8, x8, #0x1
0000000000304fa0	str	x8, [x21, #0x38]
0000000000304fa4	mov	w27, #0x1
0000000000304fa8	mov	x0, x26
0000000000304fac	mov	w1, #0x1
0000000000304fb0	bl	__ZNSt3__15dequeIP8cceGroupNS_9allocatorIS2_EEE25__maybe_remove_back_spareB8ue170006Eb
0000000000304fb4	ldr	x8, [x21, #0x98]
0000000000304fb8	sub	x8, x8, #0x1
0000000000304fbc	str	x8, [x21, #0x98]
0000000000304fc0	mov	x0, x25
0000000000304fc4	mov	w1, #0x1
0000000000304fc8	bl	__ZNSt3__15dequeImNS_9allocatorImEEE25__maybe_remove_back_spareB8ue170006Eb
0000000000304fcc	ldr	x8, [x21, #0x68]
0000000000304fd0	sub	x8, x8, #0x1
0000000000304fd4	str	x8, [x21, #0x68]
0000000000304fd8	mov	x0, x24
0000000000304fdc	mov	w1, #0x1
0000000000304fe0	bl	__ZNSt3__15dequeImNS_9allocatorImEEE25__maybe_remove_back_spareB8ue170006Eb
0000000000304fe4	ldr	x8, [x21, #0x38]
0000000000304fe8	cbz	x8, 0x3050dc
0000000000304fec	mov	x0, x21
0000000000304ff0	ldp	x2, x1, [sp, #0x10]
0000000000304ff4	mov	x3, x22
0000000000304ff8	ldr	x4, [sp, #0x8]
0000000000304ffc	b	0x3050d4
0000000000305000	ldr	x8, [x27]
0000000000305004	ldr	x8, [x8, #0x10]
0000000000305008	mov	x0, x27
000000000030500c	blr	x8
0000000000305010	cmp	w0, #0x20, lsl #12
0000000000305014	b.ne	0x305098
0000000000305018	ldr	x0, [x27, #0x68]
000000000030501c	ldr	x8, [x0]
0000000000305020	ldr	x8, [x8, #0x10]
0000000000305024	blr	x8
0000000000305028	cbz	x0, 0x304f0c
000000000030502c	str	xzr, [sp, #0x38]
0000000000305030	ldr	x0, [x27, #0x68]
0000000000305034	ldr	x8, [x0]
0000000000305038	ldr	x8, [x8, #0x40]
000000000030503c	add	x1, sp, #0x38
0000000000305040	blr	x8
0000000000305044	cbz	x0, 0x304f0c
0000000000305048	adrp	x1, 1721 ; 0x9be000
000000000030504c	add	x1, x1, #0xd60
0000000000305050	adrp	x2, 1722 ; 0x9bf000
0000000000305054	add	x2, x2, #0x680
0000000000305058	mov	x3, #0x0
000000000030505c	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000305060	cbz	x0, 0x304f0c
0000000000305064	mov	x2, x0
0000000000305068	ldr	x8, [sp, #0x10]
000000000030506c	str	x0, [x8]
0000000000305070	ldr	x8, [x21, #0xa0]
0000000000305074	add	x9, x8, #0x1
0000000000305078	str	x9, [x21, #0xa0]
000000000030507c	ldr	x9, [sp, #0x18]
0000000000305080	str	x8, [x9]
0000000000305084	ldr	x8, [x27, #0x60]
0000000000305088	str	x8, [x22]
000000000030508c	ldr	x1, [x9]
0000000000305090	mov	x0, x21
0000000000305094	b	0x304f04
0000000000305098	add	x1, sp, #0x20
000000000030509c	mov	x0, x26
00000000003050a0	bl	__ZNSt3__15dequeIP8cceGroupNS_9allocatorIS2_EEE9push_backERKS2_
00000000003050a4	str	xzr, [sp, #0x38]
00000000003050a8	add	x1, sp, #0x38
00000000003050ac	mov	x0, x25
00000000003050b0	bl	__ZNSt3__15dequeImNS_9allocatorImEEE9push_backEOm
00000000003050b4	str	xzr, [sp, #0x38]
00000000003050b8	add	x1, sp, #0x38
; ... (truncated 17 instructions)
```

### `ccePolymerMonomerEnumerator::PrepareForMonomerReturn(unsigned long, cceMonomer*, cceMonomer*&)`

- **符号原名**：`__ZN27ccePolymerMonomerEnumerator23PrepareForMonomerReturnEmP10cceMonomerRS1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：85 行

```asm
0000000000304b80	sub	sp, sp, #0x70
0000000000304b84	stp	x28, x27, [sp, #0x10]
0000000000304b88	stp	x26, x25, [sp, #0x20]
0000000000304b8c	stp	x24, x23, [sp, #0x30]
0000000000304b90	stp	x22, x21, [sp, #0x40]
0000000000304b94	stp	x20, x19, [sp, #0x50]
0000000000304b98	stp	x29, x30, [sp, #0x60]
0000000000304b9c	add	x29, sp, #0x60
0000000000304ba0	mov	x19, x3
0000000000304ba4	mov	x20, x2
0000000000304ba8	mov	x22, x0
0000000000304bac	add	x0, x0, #0xa8
0000000000304bb0	stp	x2, x1, [sp]
0000000000304bb4	mov	x1, sp
0000000000304bb8	mov	x2, sp
0000000000304bbc	bl	__ZNSt3__16__treeINS_12__value_typeIP10cceMonomermEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JNS_4pairIS3_mEEEEENSD_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000304bc0	mov	x21, x20
0000000000304bc4	ldp	x8, x9, [x21, #0x48]!
0000000000304bc8	str	xzr, [x19]
0000000000304bcc	subs	x8, x9, x8
0000000000304bd0	b.eq	0x304cac
0000000000304bd4	mov	x27, #0x0
0000000000304bd8	mov	x25, #0x0
0000000000304bdc	asr	x8, x8, #3
0000000000304be0	add	x26, x22, #0xb0
0000000000304be4	cmp	x8, #0x1
0000000000304be8	csinc	x28, x8, xzr, hi
0000000000304bec	adrp	x22, 1722 ; 0x9be000
0000000000304bf0	add	x22, x22, #0xd60
0000000000304bf4	adrp	x23, 1723 ; 0x9bf000
0000000000304bf8	add	x23, x23, #0x680
0000000000304bfc	ldp	x8, x9, [x20, #0x48]
0000000000304c00	sub	x9, x9, x8
0000000000304c04	cmp	x25, x9, asr #3
0000000000304c08	b.hs	0x304ccc
0000000000304c0c	ldr	x8, [x8, x25, lsl #3]
0000000000304c10	ldp	x9, x8, [x8, #0x28]
0000000000304c14	cmp	x8, x20
0000000000304c18	csel	x10, x9, xzr, eq
0000000000304c1c	cmp	x9, x20
0000000000304c20	csel	x24, x8, x10, eq
0000000000304c24	ldr	x8, [x24]
0000000000304c28	ldr	x8, [x8, #0x10]
0000000000304c2c	mov	x0, x24
0000000000304c30	blr	x8
0000000000304c34	cmp	w0, #0x8, lsl #12
0000000000304c38	b.ne	0x304ca0
0000000000304c3c	mov	x0, x24
0000000000304c40	mov	x1, x22
0000000000304c44	mov	x2, x23
0000000000304c48	mov	x3, #0x0
0000000000304c4c	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000304c50	ldr	x9, [x26]
0000000000304c54	cbz	x9, 0x304ca0
0000000000304c58	mov	x8, x26
0000000000304c5c	ldr	x10, [x9, #0x20]
0000000000304c60	add	x11, x9, #0x8
0000000000304c64	cmp	x10, x0
0000000000304c68	csel	x10, x11, x9, lo
0000000000304c6c	csel	x8, x8, x9, lo
0000000000304c70	ldr	x9, [x10]
0000000000304c74	cbnz	x9, 0x304c5c
0000000000304c78	cmp	x8, x26
0000000000304c7c	b.eq	0x304ca0
0000000000304c80	ldr	x9, [x8, #0x20]
0000000000304c84	cmp	x0, x9
0000000000304c88	b.lo	0x304ca0
0000000000304c8c	ldr	x8, [x8, #0x28]
0000000000304c90	cmp	x8, x27
0000000000304c94	b.lo	0x304ca0
0000000000304c98	str	x9, [x19]
0000000000304c9c	mov	x27, x8
0000000000304ca0	add	x25, x25, #0x1
0000000000304ca4	cmp	x25, x28
0000000000304ca8	b.ne	0x304bfc
0000000000304cac	ldp	x29, x30, [sp, #0x60]
0000000000304cb0	ldp	x20, x19, [sp, #0x50]
0000000000304cb4	ldp	x22, x21, [sp, #0x40]
0000000000304cb8	ldp	x24, x23, [sp, #0x30]
0000000000304cbc	ldp	x26, x25, [sp, #0x20]
0000000000304cc0	ldp	x28, x27, [sp, #0x10]
0000000000304cc4	add	sp, sp, #0x70
0000000000304cc8	ret
0000000000304ccc	mov	x0, x21
0000000000304cd0	bl	__ZNKSt3__16vectorIP7cceEdgeNS_9allocatorIS2_EEE20__throw_out_of_rangeB8ue170006Ev
```

### `ccePolymerMonomerEnumerator::ccePolymerMonomerEnumerator(ccePolymer const&, ccePolymerMonomerEnumerator::ccePMEAmbiguityType, ccePolymerMonomerEnumerator::ccePMERepeatCountExpandType)`

- **符号原名**：`__ZN27ccePolymerMonomerEnumeratorC2ERK10ccePolymerNS_19ccePMEAmbiguityTypeENS_27ccePMERepeatCountExpandTypeE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：58 行

```asm
0000000000304a4c	sub	sp, sp, #0x50
0000000000304a50	stp	x24, x23, [sp, #0x10]
0000000000304a54	stp	x22, x21, [sp, #0x20]
0000000000304a58	stp	x20, x19, [sp, #0x30]
0000000000304a5c	stp	x29, x30, [sp, #0x40]
0000000000304a60	add	x29, sp, #0x40
0000000000304a64	mov	x23, x0
0000000000304a68	stp	w2, w3, [x0]
0000000000304a6c	str	x1, [x0, #0x8]
0000000000304a70	movi.2d	v0, #0000000000000000
0000000000304a74	mov	x19, x0
0000000000304a78	str	q0, [x19, #0x10]!
0000000000304a7c	mov	x20, x0
0000000000304a80	str	q0, [x20, #0x40]!
0000000000304a84	mov	x21, x0
0000000000304a88	str	q0, [x21, #0x70]!
0000000000304a8c	mov	x24, x0
0000000000304a90	str	xzr, [x24, #0xb0]!
0000000000304a94	mov	x22, x0
0000000000304a98	str	x24, [x22, #0xa8]!
0000000000304a9c	str	xzr, [x0, #0xb8]
0000000000304aa0	stp	q0, q0, [x0, #0x20]
0000000000304aa4	stp	q0, q0, [x0, #0x50]
0000000000304aa8	stp	q0, q0, [x0, #0x80]
0000000000304aac	str	xzr, [x0, #0xa0]
0000000000304ab0	str	x1, [sp, #0x8]
0000000000304ab4	add	x1, sp, #0x8
0000000000304ab8	mov	x0, x19
0000000000304abc	bl	__ZNSt3__15dequeIP8cceGroupNS_9allocatorIS2_EEE9push_backEOS2_
0000000000304ac0	str	xzr, [sp, #0x8]
0000000000304ac4	add	x1, sp, #0x8
0000000000304ac8	mov	x0, x21
0000000000304acc	bl	__ZNSt3__15dequeImNS_9allocatorImEEE9push_backEOm
0000000000304ad0	str	xzr, [sp, #0x8]
0000000000304ad4	add	x1, sp, #0x8
0000000000304ad8	mov	x0, x20
0000000000304adc	bl	__ZNSt3__15dequeImNS_9allocatorImEEE9push_backEOm
0000000000304ae0	mov	x0, x23
0000000000304ae4	ldp	x29, x30, [sp, #0x40]
0000000000304ae8	ldp	x20, x19, [sp, #0x30]
0000000000304aec	ldp	x22, x21, [sp, #0x20]
0000000000304af0	ldp	x24, x23, [sp, #0x10]
0000000000304af4	add	sp, sp, #0x50
0000000000304af8	ret
0000000000304afc	b	0x304b04
0000000000304b00	b	0x304b04
0000000000304b04	mov	x23, x0
0000000000304b08	ldr	x1, [x24]
0000000000304b0c	mov	x0, x22
0000000000304b10	bl	__ZNSt3__16__treeINS_12__value_typeIP10cceMonomermEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
0000000000304b14	mov	x0, x21
0000000000304b18	bl	__ZNSt3__15dequeImNS_9allocatorImEEED2B8ue170006Ev
0000000000304b1c	mov	x0, x20
0000000000304b20	bl	__ZNSt3__15dequeImNS_9allocatorImEEED2B8ue170006Ev
0000000000304b24	mov	x0, x19
0000000000304b28	bl	__ZNSt3__15dequeIP8cceGroupNS_9allocatorIS2_EEED2B8ue170006Ev
0000000000304b2c	mov	x0, x23
0000000000304b30	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccePolymerMonomerEnumerator::~ccePolymerMonomerEnumerator()`

- **符号原名**：`__ZN27ccePolymerMonomerEnumeratorD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
0000000000304b38	stp	x20, x19, [sp, #-0x20]!
0000000000304b3c	stp	x29, x30, [sp, #0x10]
0000000000304b40	add	x29, sp, #0x10
0000000000304b44	mov	x19, x0
0000000000304b48	add	x0, x0, #0xa8
0000000000304b4c	ldr	x1, [x19, #0xb0]
0000000000304b50	bl	__ZNSt3__16__treeINS_12__value_typeIP10cceMonomermEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
0000000000304b54	add	x0, x19, #0x70
0000000000304b58	bl	__ZNSt3__15dequeImNS_9allocatorImEEED2B8ue170006Ev
0000000000304b5c	add	x0, x19, #0x40
0000000000304b60	bl	__ZNSt3__15dequeImNS_9allocatorImEEED2B8ue170006Ev
0000000000304b64	add	x0, x19, #0x10
0000000000304b68	bl	__ZNSt3__15dequeIP8cceGroupNS_9allocatorIS2_EEED2B8ue170006Ev
0000000000304b6c	mov	x0, x19
0000000000304b70	ldp	x29, x30, [sp, #0x10]
0000000000304b74	ldp	x20, x19, [sp], #0x20
0000000000304b78	ret
```


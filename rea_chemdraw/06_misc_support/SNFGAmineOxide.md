# 类反汇编规范：`SNFGAmineOxide`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNFGAmineOxide::GetParentSuffixName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 171 | Complex |
| `SNFGAmineOxide::GetParentSuffixSymmetryName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 4 | Trivial/Inline |
| `SNFGAmineOxide::UseSpaceSeparator(std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 33 | Complex |
| `SNFGAmineOxide::~SNFGAmineOxide()` | 1 | Trivial/Inline |
| `SNFGAmineOxide::~SNFGAmineOxide()` | 1 | Trivial/Inline |
| `SNFGAmineOxide::AllowedCharge(int, int) const` | 16 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNFGAmineOxide::GetParentSuffixName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const`

- **符号原名**：`__ZNK14SNFGAmineOxide19GetParentSuffixNameERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：171 行

```asm
0000000000645d28	sub	sp, sp, #0xd0
0000000000645d2c	stp	x24, x23, [sp, #0x90]
0000000000645d30	stp	x22, x21, [sp, #0xa0]
0000000000645d34	stp	x20, x19, [sp, #0xb0]
0000000000645d38	stp	x29, x30, [sp, #0xc0]
0000000000645d3c	add	x29, sp, #0xc0
0000000000645d40	mov	x22, x2
0000000000645d44	mov	x20, x1
0000000000645d48	mov	x19, x8
0000000000645d4c	ldr	x8, [x2]
0000000000645d50	add	x1, x8, #0x10
0000000000645d54	add	x0, sp, #0x38
0000000000645d58	bl	__ZN5ccSetC1ERKS_
0000000000645d5c	ldr	w0, [sp, #0x8c]
0000000000645d60	tbz	w0, #0x1f, 0x645d70
0000000000645d64	add	x0, sp, #0x38
0000000000645d68	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000645d6c	str	w0, [sp, #0x8c]
0000000000645d70	cmp	w0, #0x1
0000000000645d74	b.ne	0x645dd8
0000000000645d78	ldr	x8, [x20]
0000000000645d7c	ldr	x8, [x8, #0x20]
0000000000645d80	mov	x0, x20
0000000000645d84	blr	x8
0000000000645d88	mov	x20, x0
0000000000645d8c	add	x0, sp, #0x38
0000000000645d90	mov	w1, #-0x1
0000000000645d94	bl	__ZNK5ccSet7NextMemEi
0000000000645d98	mov	x1, x0
0000000000645d9c	ldr	x8, [x20]
0000000000645da0	ldr	x8, [x8, #0x198]
0000000000645da4	mov	x0, x20
0000000000645da8	blr	x8
0000000000645dac	ldr	w8, [x0, #0x14]
0000000000645db0	str	w8, [sp, #0x20]
0000000000645db4	add	x0, sp, #0x20
0000000000645db8	bl	__Z31GetChalcogenFunctionalClassNameRKi
0000000000645dbc	ldrsb	w8, [x0, #0x17]
0000000000645dc0	tbnz	w8, #0x1f, 0x645f40
0000000000645dc4	ldr	q0, [x0]
0000000000645dc8	ldr	x8, [x0, #0x10]
0000000000645dcc	str	x8, [x19, #0x10]
0000000000645dd0	str	q0, [x19]
0000000000645dd4	b	0x645f60
0000000000645dd8	add	x0, sp, #0x38
0000000000645ddc	mov	w1, #-0x1
0000000000645de0	bl	__ZNK5ccSet7NextMemEi
0000000000645de4	mov	x21, x0
0000000000645de8	mov	w23, #0x1
0000000000645dec	mov	x24, #0x100
0000000000645df0	movk	x24, #0x1, lsl #16
0000000000645df4	movk	x24, #0x4, lsl #32
0000000000645df8	movk	x24, #0x10, lsl #48
0000000000645dfc	cmn	w21, #0x1
0000000000645e00	b.eq	0x645f50
0000000000645e04	bl	__Z11csGetPTablev
0000000000645e08	ldr	x8, [x20]
0000000000645e0c	ldr	x8, [x8, #0x20]
0000000000645e10	mov	x0, x20
0000000000645e14	blr	x8
0000000000645e18	ldr	x8, [x0]
0000000000645e1c	ldr	x8, [x8, #0x198]
0000000000645e20	mov	x1, x21
0000000000645e24	blr	x8
0000000000645e28	ldr	w8, [x0, #0x14]
0000000000645e2c	cmp	w8, #0x34
0000000000645e30	lsl	x9, x23, x8
0000000000645e34	and	x9, x9, x24
0000000000645e38	ccmp	x9, #0x0, #0x4, ls
0000000000645e3c	b.ne	0x645e5c
0000000000645e40	cmp	w8, #0x54
0000000000645e44	b.eq	0x645e5c
0000000000645e48	add	x0, sp, #0x38
0000000000645e4c	mov	x1, x21
0000000000645e50	bl	__ZNK5ccSet7NextMemEi
0000000000645e54	mov	x21, x0
0000000000645e58	b	0x645dfc
0000000000645e5c	ldp	x9, x8, [x22]
0000000000645e60	sub	x8, x8, x9
0000000000645e64	lsr	x8, x8, #3
0000000000645e68	mov	w9, #0x4ec5
0000000000645e6c	movk	w9, #0xc4ec, lsl #16
0000000000645e70	mul	w8, w8, w9
0000000000645e74	str	w8, [sp, #0x4]
0000000000645e78	add	x8, sp, #0x8
0000000000645e7c	add	x0, sp, #0x4
0000000000645e80	mov	w1, #0x0
0000000000645e84	bl	__Z21GetMultiplicityPrefixRKib
0000000000645e88	adrp	x2, 756 ; 0x939000
0000000000645e8c	add	x2, x2, #0xca2 ; literal pool for: "amine "
0000000000645e90	add	x0, sp, #0x8
0000000000645e94	mov	x1, #0x0
0000000000645e98	bl	0x888d28 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
0000000000645e9c	ldr	q0, [x0]
0000000000645ea0	ldr	x8, [x0, #0x10]
0000000000645ea4	str	x8, [sp, #0x30]
0000000000645ea8	str	q0, [sp, #0x20]
0000000000645eac	stp	xzr, xzr, [x0, #0x8]
0000000000645eb0	str	xzr, [x0]
0000000000645eb4	ldr	x8, [x20]
0000000000645eb8	ldr	x8, [x8, #0x20]
0000000000645ebc	mov	x0, x20
0000000000645ec0	blr	x8
0000000000645ec4	ldr	x8, [x0]
0000000000645ec8	ldr	x8, [x8, #0x198]
0000000000645ecc	mov	x1, x21
0000000000645ed0	blr	x8
0000000000645ed4	ldr	w8, [x0, #0x14]
0000000000645ed8	str	w8, [sp]
0000000000645edc	mov	x0, sp
0000000000645ee0	bl	__Z31GetChalcogenFunctionalClassNameRKi
0000000000645ee4	ldrb	w8, [x0, #0x17]
0000000000645ee8	sxtb	w9, w8
0000000000645eec	ldp	x10, x11, [x0]
0000000000645ef0	cmp	w9, #0x0
0000000000645ef4	csel	x1, x10, x0, lt
0000000000645ef8	csel	x2, x11, x8, lt
0000000000645efc	add	x0, sp, #0x20
0000000000645f00	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000645f04	ldr	q0, [x0]
0000000000645f08	ldr	x8, [x0, #0x10]
0000000000645f0c	str	x8, [x19, #0x10]
0000000000645f10	str	q0, [x19]
0000000000645f14	stp	xzr, xzr, [x0, #0x8]
0000000000645f18	str	xzr, [x0]
0000000000645f1c	ldrsb	w8, [sp, #0x37]
0000000000645f20	tbz	w8, #0x1f, 0x645f2c
0000000000645f24	ldr	x0, [sp, #0x20]
0000000000645f28	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000645f2c	ldrsb	w8, [sp, #0x1f]
0000000000645f30	tbz	w8, #0x1f, 0x645f60
0000000000645f34	ldr	x0, [sp, #0x8]
0000000000645f38	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000645f3c	b	0x645f60
0000000000645f40	ldp	x1, x2, [x0]
0000000000645f44	mov	x0, x19
0000000000645f48	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000645f4c	b	0x645f60
0000000000645f50	adrp	x1, 720 ; 0x915000
0000000000645f54	add	x1, x1, #0x2f9 ; literal pool for: ""
0000000000645f58	mov	x0, x19
0000000000645f5c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000645f60	add	x0, sp, #0x38
0000000000645f64	bl	__ZN5ccSetD1Ev
0000000000645f68	ldp	x29, x30, [sp, #0xc0]
0000000000645f6c	ldp	x20, x19, [sp, #0xb0]
0000000000645f70	ldp	x22, x21, [sp, #0xa0]
0000000000645f74	ldp	x24, x23, [sp, #0x90]
0000000000645f78	add	sp, sp, #0xd0
0000000000645f7c	ret
0000000000645f80	mov	x19, x0
0000000000645f84	b	0x645fa8
0000000000645f88	b	0x645fc0
0000000000645f8c	b	0x645fc0
0000000000645f90	b	0x645fc0
0000000000645f94	mov	x19, x0
0000000000645f98	ldrsb	w8, [sp, #0x37]
0000000000645f9c	tbz	w8, #0x1f, 0x645fa8
0000000000645fa0	ldr	x0, [sp, #0x20]
0000000000645fa4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000645fa8	ldrsb	w8, [sp, #0x1f]
0000000000645fac	tbz	w8, #0x1f, 0x645fc4
0000000000645fb0	ldr	x0, [sp, #0x8]
0000000000645fb4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000645fb8	b	0x645fc4
0000000000645fbc	b	0x645fc0
0000000000645fc0	mov	x19, x0
0000000000645fc4	add	x0, sp, #0x38
0000000000645fc8	bl	__ZN5ccSetD1Ev
0000000000645fcc	mov	x0, x19
0000000000645fd0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNFGAmineOxide::UseSpaceSeparator(std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const`

- **符号原名**：`__ZNK14SNFGAmineOxide17UseSpaceSeparatorERKNSt3__16vectorI22SNFunctionalGroupMatchNS0_9allocatorIS2_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：33 行

```asm
0000000000645fe4	sub	sp, sp, #0x80
0000000000645fe8	stp	x20, x19, [sp, #0x60]
0000000000645fec	stp	x29, x30, [sp, #0x70]
0000000000645ff0	add	x29, sp, #0x70
0000000000645ff4	ldp	x8, x9, [x1]
0000000000645ff8	cmp	x8, x9
0000000000645ffc	b.ne	0x646010
0000000000646000	mov	x19, x1
0000000000646004	mov	w0, #0x3f5
0000000000646008	bl	__Z16ThrowSNExceptioni
000000000064600c	ldr	x8, [x19]
0000000000646010	add	x1, x8, #0x10
0000000000646014	add	x0, sp, #0x8
0000000000646018	bl	__ZN5ccSetC1ERKS_
000000000064601c	ldr	w0, [sp, #0x5c]
0000000000646020	tbz	w0, #0x1f, 0x646030
0000000000646024	add	x0, sp, #0x8
0000000000646028	bl	__ZNK5ccSet14CountTotalBitsEv
000000000064602c	str	w0, [sp, #0x5c]
0000000000646030	cmp	w0, #0x1
0000000000646034	cset	w19, eq
0000000000646038	add	x0, sp, #0x8
000000000064603c	bl	__ZN5ccSetD1Ev
0000000000646040	mov	x0, x19
0000000000646044	ldp	x29, x30, [sp, #0x70]
0000000000646048	ldp	x20, x19, [sp, #0x60]
000000000064604c	add	sp, sp, #0x80
0000000000646050	ret
0000000000646054	mov	x19, x0
0000000000646058	add	x0, sp, #0x8
000000000064605c	bl	__ZN5ccSetD1Ev
0000000000646060	mov	x0, x19
0000000000646064	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNFGAmineOxide::AllowedCharge(int, int) const`

- **符号原名**：`__ZNK14SNFGAmineOxide13AllowedChargeEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
000000000066d4d0	cmn	w2, #0x1
000000000066d4d4	b.ne	0x66d4f8
000000000066d4d8	sub	w8, w1, #0x8
000000000066d4dc	cmp	w8, #0x2d
000000000066d4e0	b.hs	0x66d4f8
000000000066d4e4	mov	x9, #0x101
000000000066d4e8	movk	x9, #0x400, lsl #16
000000000066d4ec	movk	x9, #0x1000, lsl #32
000000000066d4f0	lsr	x8, x9, x8
000000000066d4f4	tbnz	w8, #0x0, 0x66d508
000000000066d4f8	cmp	w1, #0x7
000000000066d4fc	ccmp	w2, #0x1, #0x0, eq
000000000066d500	cset	w0, eq
000000000066d504	ret
000000000066d508	mov	w0, #0x1
000000000066d50c	ret
```


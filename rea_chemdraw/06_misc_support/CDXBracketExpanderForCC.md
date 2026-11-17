# 类反汇编规范：`CDXBracketExpanderForCC`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：13

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXBracketExpanderForCC::CDXBracketExpanderForCC(ccMolecule&, CDXObject const*, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, bool, csTimeout const&)` | 200 | Complex |
| `CDXBracketExpanderForCC::CDXBracketExpanderForCC(ccMolecule&, CDXObject const*, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, bool, csTimeout const&)` | 1 | Trivial/Inline |
| `CDXBracketExpanderForCC::~CDXBracketExpanderForCC()` | 47 | Complex |
| `CDXBracketExpanderForCC::~CDXBracketExpanderForCC()` | 1 | Trivial/Inline |
| `CDXBracketExpanderForCC::~CDXBracketExpanderForCC()` | 5 | Medium |
| `CDXBracketExpanderForCC::DuplicateAtom(int)` | 23 | Medium |
| `CDXBracketExpanderForCC::DuplicateBond(int, int, int)` | 53 | Complex |
| `CDXBracketExpanderForCC::DuplicateBonds(std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>> const&)` | 99 | Complex |
| `CDXBracketExpanderForCC::GetAtoms(int, int&, int&)` | 32 | Medium |
| `CDXBracketExpanderForCC::SetAtoms(int, int, int)` | 41 | Complex |
| `CDXBracketExpanderForCC::CleanupAfterExpansionOneRepeat(std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>> const&)` | 750 | Complex |
| `CDXBracketExpanderForCC::CleanupAfterExpansionFinal()` | 55 | Complex |
| `CDXBracketExpanderForCC::UnsupportedType(char const*)` | 6 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXBracketExpanderForCC::CleanupAfterExpansionOneRepeat(std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>> const&)`

- **符号原名**：`__ZN23CDXBracketExpanderForCC30CleanupAfterExpansionOneRepeatERKNSt3__13mapIiiNS0_4lessIiEENS0_9allocatorINS0_4pairIKiiEEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：750 行

```asm
0000000000719bbc	sub	sp, sp, #0x110
0000000000719bc0	stp	x28, x27, [sp, #0xb0]
0000000000719bc4	stp	x26, x25, [sp, #0xc0]
0000000000719bc8	stp	x24, x23, [sp, #0xd0]
0000000000719bcc	stp	x22, x21, [sp, #0xe0]
0000000000719bd0	stp	x20, x19, [sp, #0xf0]
0000000000719bd4	stp	x29, x30, [sp, #0x100]
0000000000719bd8	add	x29, sp, #0x100
0000000000719bdc	mov	x27, x1
0000000000719be0	mov	x19, x0
0000000000719be4	adrp	x8, 651 ; 0x9a4000
0000000000719be8	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000719bec	ldr	x8, [x8]
0000000000719bf0	stur	x8, [x29, #-0x60]
0000000000719bf4	ldr	w8, [x0, #0x15c]
0000000000719bf8	cbz	w8, 0x71a5b4
0000000000719bfc	ldr	x26, [x19, #0x1b8]
0000000000719c00	add	x20, x19, #0x1c0
0000000000719c04	cmp	x26, x20
0000000000719c08	b.eq	0x719ed0
0000000000719c0c	add	x24, x27, #0x8
0000000000719c10	add	x25, sp, #0x48
0000000000719c14	ldr	w22, [x26, #0x20]
0000000000719c18	ldr	x0, [x19, #0x80]
0000000000719c1c	ldr	x8, [x0]
0000000000719c20	ldr	x8, [x8, #0x190]
0000000000719c24	mov	x1, x22
0000000000719c28	blr	x8
0000000000719c2c	ldr	x8, [x24]
0000000000719c30	cbz	x8, 0x719e98
0000000000719c34	mov	x23, x0
0000000000719c38	ldr	x21, [x26, #0x28]
0000000000719c3c	mov	x9, x24
0000000000719c40	mov	x10, x8
0000000000719c44	ldr	w11, [x10, #0x1c]
0000000000719c48	add	x12, x10, #0x8
0000000000719c4c	cmp	w11, w22
0000000000719c50	csel	x11, x12, x10, lt
0000000000719c54	csel	x9, x9, x10, lt
0000000000719c58	ldr	x10, [x11]
0000000000719c5c	cbnz	x10, 0x719c44
0000000000719c60	cmp	x9, x24
0000000000719c64	b.eq	0x719c74
0000000000719c68	ldr	w9, [x9, #0x1c]
0000000000719c6c	cmp	w22, w9
0000000000719c70	b.ge	0x719d64
0000000000719c74	ldr	w9, [x21, #0x8]
0000000000719c78	mov	x10, x24
0000000000719c7c	mov	x11, x8
0000000000719c80	ldr	w12, [x11, #0x1c]
0000000000719c84	add	x13, x11, #0x8
0000000000719c88	cmp	w12, w9
0000000000719c8c	csel	x12, x13, x11, lt
0000000000719c90	csel	x10, x10, x11, lt
0000000000719c94	ldr	x11, [x12]
0000000000719c98	cbnz	x11, 0x719c80
0000000000719c9c	cmp	x10, x24
0000000000719ca0	b.eq	0x719cb0
0000000000719ca4	ldr	w10, [x10, #0x1c]
0000000000719ca8	cmp	w9, w10
0000000000719cac	b.ge	0x719d64
0000000000719cb0	ldr	w9, [x21, #0xc]
0000000000719cb4	mov	x10, x24
0000000000719cb8	mov	x11, x8
0000000000719cbc	ldr	w12, [x11, #0x1c]
0000000000719cc0	add	x13, x11, #0x8
0000000000719cc4	cmp	w12, w9
0000000000719cc8	csel	x12, x13, x11, lt
0000000000719ccc	csel	x10, x10, x11, lt
0000000000719cd0	ldr	x11, [x12]
0000000000719cd4	cbnz	x11, 0x719cbc
0000000000719cd8	cmp	x10, x24
0000000000719cdc	b.eq	0x719cec
0000000000719ce0	ldr	w10, [x10, #0x1c]
0000000000719ce4	cmp	w9, w10
0000000000719ce8	b.ge	0x719d64
0000000000719cec	ldr	w9, [x21, #0x10]
0000000000719cf0	mov	x10, x24
0000000000719cf4	mov	x11, x8
0000000000719cf8	ldr	w12, [x11, #0x1c]
0000000000719cfc	add	x13, x11, #0x8
0000000000719d00	cmp	w12, w9
0000000000719d04	csel	x12, x13, x11, lt
0000000000719d08	csel	x10, x10, x11, lt
0000000000719d0c	ldr	x11, [x12]
0000000000719d10	cbnz	x11, 0x719cf8
0000000000719d14	cmp	x10, x24
0000000000719d18	b.eq	0x719d28
0000000000719d1c	ldr	w10, [x10, #0x1c]
0000000000719d20	cmp	w9, w10
0000000000719d24	b.ge	0x719d64
0000000000719d28	ldr	w9, [x21, #0x14]
0000000000719d2c	mov	x10, x24
0000000000719d30	mov	x11, x8
0000000000719d34	ldr	w12, [x11, #0x1c]
0000000000719d38	add	x13, x11, #0x8
0000000000719d3c	cmp	w12, w9
0000000000719d40	csel	x12, x13, x11, lt
0000000000719d44	csel	x10, x10, x11, lt
0000000000719d48	ldr	x11, [x12]
0000000000719d4c	cbnz	x11, 0x719d34
0000000000719d50	cmp	x10, x24
0000000000719d54	b.eq	0x719e98
0000000000719d58	ldr	w10, [x10, #0x1c]
0000000000719d5c	cmp	w9, w10
0000000000719d60	b.lt	0x719e98
0000000000719d64	mov	x9, #0x0
0000000000719d68	stp	xzr, xzr, [sp, #0x48]
0000000000719d6c	add	x10, x21, x9, lsl #2
0000000000719d70	ldr	w11, [x10, #0x8]!
0000000000719d74	str	w11, [x25, x9, lsl #2]
0000000000719d78	mov	x12, x24
0000000000719d7c	mov	x13, x8
0000000000719d80	ldr	w14, [x13, #0x1c]
0000000000719d84	add	x15, x13, #0x8
0000000000719d88	cmp	w14, w11
0000000000719d8c	csel	x14, x15, x13, lt
0000000000719d90	csel	x12, x12, x13, lt
0000000000719d94	ldr	x13, [x14]
0000000000719d98	cbnz	x13, 0x719d80
0000000000719d9c	cmp	x12, x24
0000000000719da0	b.eq	0x719df4
0000000000719da4	ldr	w12, [x12, #0x1c]
0000000000719da8	cmp	w11, w12
0000000000719dac	b.lt	0x719df4
0000000000719db0	mov	x12, x24
0000000000719db4	mov	x13, x8
0000000000719db8	ldr	w14, [x13, #0x1c]
0000000000719dbc	add	x15, x13, #0x8
0000000000719dc0	cmp	w14, w11
0000000000719dc4	csel	x14, x15, x13, lt
0000000000719dc8	csel	x12, x12, x13, lt
0000000000719dcc	ldr	x13, [x14]
0000000000719dd0	cbnz	x13, 0x719db8
0000000000719dd4	cmp	x12, x24
0000000000719dd8	b.eq	0x719de8
0000000000719ddc	ldr	w13, [x12, #0x1c]
0000000000719de0	cmp	w11, w13
0000000000719de4	b.ge	0x719dec
0000000000719de8	mov	x12, x24
0000000000719dec	ldr	w11, [x12, #0x20]
0000000000719df0	str	w11, [x10]
0000000000719df4	add	x9, x9, #0x1
0000000000719df8	cmp	x9, #0x3
0000000000719dfc	b.ne	0x719d6c
0000000000719e00	ldr	x8, [x21]
0000000000719e04	ldr	x8, [x8, #0x20]
0000000000719e08	mov	x0, x21
0000000000719e0c	blr	x8
0000000000719e10	ldr	w8, [x21, #0x20]
0000000000719e14	ldr	w9, [x23, #0x48]
0000000000719e18	and	w9, w9, #0xffffc7ff
0000000000719e1c	orr	w8, w9, w8, lsl #11
0000000000719e20	str	w8, [x23, #0x48]
0000000000719e24	ldr	x9, [x24]
0000000000719e28	cbz	x9, 0x719e88
0000000000719e2c	mov	x8, x24
0000000000719e30	ldr	w10, [x9, #0x1c]
0000000000719e34	add	x11, x9, #0x8
0000000000719e38	cmp	w10, w22
0000000000719e3c	csel	x10, x11, x9, lt
0000000000719e40	csel	x8, x8, x9, lt
0000000000719e44	ldr	x9, [x10]
0000000000719e48	cbnz	x9, 0x719e30
0000000000719e4c	cmp	x8, x24
0000000000719e50	b.eq	0x719e88
0000000000719e54	ldr	w9, [x8, #0x1c]
0000000000719e58	cmp	w22, w9
0000000000719e5c	b.lt	0x719e88
0000000000719e60	ldr	x0, [x19, #0x80]
0000000000719e64	ldr	w1, [x8, #0x20]
0000000000719e68	ldr	x8, [x0]
0000000000719e6c	ldr	x8, [x8, #0x190]
0000000000719e70	blr	x8
0000000000719e74	ldr	w8, [x21, #0x20]
0000000000719e78	ldr	w9, [x0, #0x48]
0000000000719e7c	and	w9, w9, #0xffffc7ff
0000000000719e80	orr	w8, w9, w8, lsl #11
0000000000719e84	str	w8, [x0, #0x48]
0000000000719e88	ldr	x8, [sp, #0x48]
0000000000719e8c	str	x8, [x21, #0x8]
0000000000719e90	ldr	w8, [sp, #0x50]
0000000000719e94	str	w8, [x21, #0x10]
0000000000719e98	ldr	x9, [x26, #0x8]
0000000000719e9c	cbz	x9, 0x719eb0
0000000000719ea0	mov	x8, x9
0000000000719ea4	ldr	x9, [x9]
0000000000719ea8	cbnz	x9, 0x719ea0
0000000000719eac	b	0x719ec4
0000000000719eb0	ldr	x8, [x26, #0x10]
0000000000719eb4	ldr	x9, [x8]
0000000000719eb8	cmp	x9, x26
0000000000719ebc	mov	x26, x8
0000000000719ec0	b.ne	0x719eb0
0000000000719ec4	mov	x26, x8
0000000000719ec8	cmp	x8, x20
0000000000719ecc	b.ne	0x719c14
0000000000719ed0	str	x27, [sp, #0x8]
0000000000719ed4	ldr	x28, [x19, #0x1d0]
0000000000719ed8	add	x24, x19, #0x1d8
0000000000719edc	cmp	x28, x24
0000000000719ee0	b.eq	0x71a368
0000000000719ee4	ldr	x8, [sp, #0x8]
0000000000719ee8	add	x25, x8, #0x8
0000000000719eec	add	x26, sp, #0x48
0000000000719ef0	add	x27, x26, #0x50
0000000000719ef4	add	x8, x19, #0x1a0
0000000000719ef8	str	x8, [sp, #0x10]
0000000000719efc	add	x20, x19, #0x1a8
0000000000719f00	adrp	x8, 680 ; 0x9c1000
0000000000719f04	add	x8, x8, #0x3b8
0000000000719f08	add	x8, x8, #0x10
0000000000719f0c	str	x8, [sp, #0x18]
0000000000719f10	ldr	w1, [x28, #0x20]
0000000000719f14	str	w1, [sp, #0x3c]
0000000000719f18	ldr	x0, [x19, #0x80]
0000000000719f1c	ldr	x8, [x0]
0000000000719f20	ldr	x8, [x8, #0x1a0]
0000000000719f24	blr	x8
0000000000719f28	ldr	x9, [x25]
0000000000719f2c	cbz	x9, 0x71a330
0000000000719f30	mov	x23, x0
0000000000719f34	ldr	x8, [x28, #0x28]
0000000000719f38	ldr	w21, [x8, #0x48]
0000000000719f3c	mov	x10, x25
0000000000719f40	mov	x11, x9
0000000000719f44	ldr	w12, [x11, #0x1c]
0000000000719f48	add	x13, x11, #0x8
0000000000719f4c	cmp	w12, w21
0000000000719f50	csel	x12, x13, x11, lt
0000000000719f54	csel	x10, x10, x11, lt
0000000000719f58	ldr	x11, [x12]
0000000000719f5c	cbnz	x11, 0x719f44
0000000000719f60	cmp	x10, x25
0000000000719f64	b.eq	0x719f74
0000000000719f68	ldr	w10, [x10, #0x1c]
0000000000719f6c	cmp	w21, w10
0000000000719f70	b.ge	0x71a0a0
0000000000719f74	ldr	w22, [x8, #0x4c]
0000000000719f78	mov	x10, x25
0000000000719f7c	mov	x11, x9
0000000000719f80	ldr	w12, [x11, #0x1c]
0000000000719f84	add	x13, x11, #0x8
0000000000719f88	cmp	w12, w22
0000000000719f8c	csel	x12, x13, x11, lt
0000000000719f90	csel	x10, x10, x11, lt
0000000000719f94	ldr	x11, [x12]
0000000000719f98	cbnz	x11, 0x719f80
0000000000719f9c	cmp	x10, x25
0000000000719fa0	b.eq	0x719fb0
; ... (truncated 500 instructions)
```

### `CDXBracketExpanderForCC::CDXBracketExpanderForCC(ccMolecule&, CDXObject const*, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, bool, csTimeout const&)`

- **符号原名**：`__ZN23CDXBracketExpanderForCCC2ER10ccMoleculePK9CDXObjectRNSt3__13mapIiiNS5_4lessIiEENS5_9allocatorINS5_4pairIKiiEEEEEESF_bRK9csTimeout`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：200 行

```asm
00000000007193e4	sub	sp, sp, #0x90
00000000007193e8	stp	x28, x27, [sp, #0x30]
00000000007193ec	stp	x26, x25, [sp, #0x40]
00000000007193f0	stp	x24, x23, [sp, #0x50]
00000000007193f4	stp	x22, x21, [sp, #0x60]
00000000007193f8	stp	x20, x19, [sp, #0x70]
00000000007193fc	stp	x29, x30, [sp, #0x80]
0000000000719400	add	x29, sp, #0x80
0000000000719404	mov	x22, x6
0000000000719408	mov	x23, x5
000000000071940c	mov	x25, x1
0000000000719410	mov	x19, x0
0000000000719414	stp	x2, x3, [x0, #0x8]
0000000000719418	mov	w8, #-0x1
000000000071941c	str	w8, [x0, #0x18]
0000000000719420	stp	xzr, xzr, [x0, #0x68]
0000000000719424	mov	x8, x0
0000000000719428	str	xzr, [x8, #0x60]!
000000000071942c	movi.2d	v0, #0000000000000000
0000000000719430	stp	q0, q0, [x0, #0x20]
0000000000719434	str	q0, [x0, #0x40]
0000000000719438	stp	xzr, x8, [x0, #0x50]
000000000071943c	stur	xzr, [x0, #0x75]
0000000000719440	adrp	x8, 702 ; 0x9d7000
0000000000719444	add	x8, x8, #0x340
0000000000719448	str	x8, [x0]
000000000071944c	stp	x1, x4, [x0, #0x80]
0000000000719450	mov	x20, x0
0000000000719454	str	xzr, [x20, #0x90]!
0000000000719458	add	x21, x0, #0xa8
000000000071945c	stp	xzr, xzr, [x0, #0x98]
0000000000719460	mov	x0, x21
0000000000719464	mov	w1, #-0x1
0000000000719468	bl	__ZN5ccSetC1Ei
000000000071946c	add	x26, x19, #0x100
0000000000719470	mov	x0, x26
0000000000719474	mov	w1, #-0x1
0000000000719478	bl	__ZN5ccSetC1Ei
000000000071947c	strb	w23, [x19, #0x158]
0000000000719480	str	wzr, [x19, #0x15c]
0000000000719484	add	x0, x19, #0x160
0000000000719488	strh	wzr, [x19, #0x168]
000000000071948c	stur	xzr, [x0, #0x14]
0000000000719490	stur	xzr, [x0, #0xc]
0000000000719494	stp	xzr, xzr, [x19, #0x180]
0000000000719498	str	wzr, [x19, #0x190]
000000000071949c	adrp	x27, 652 ; 0x9a5000
00000000007194a0	add	x27, x27, #0xb20
00000000007194a4	add	x8, x27, #0x10
00000000007194a8	str	x8, [x19, #0x160]
00000000007194ac	str	xzr, [x19, #0x198]
00000000007194b0	mov	x1, x22
00000000007194b4	bl	__ZN9csTimeoutaSERKS_
00000000007194b8	add	x8, x19, #0x1a8
00000000007194bc	stp	x8, xzr, [x19, #0x1a0]
00000000007194c0	add	x22, x19, #0x1b8
00000000007194c4	add	x8, x19, #0x1c0
00000000007194c8	stp	xzr, xzr, [x19, #0x1c0]
00000000007194cc	stp	xzr, x8, [x19, #0x1b0]
00000000007194d0	add	x23, x19, #0x1d0
00000000007194d4	add	x8, x19, #0x1d8
00000000007194d8	stp	xzr, xzr, [x19, #0x1d8]
00000000007194dc	str	x8, [x19, #0x1d0]
00000000007194e0	ldr	x0, [x19, #0x80]
00000000007194e4	bl	__ZNK10ccMolecule9GetStereoEv
00000000007194e8	mov	x24, x0
00000000007194ec	stp	x26, x21, [sp, #0x8]
00000000007194f0	add	x26, x0, #0x38
00000000007194f4	mov	x0, x26
00000000007194f8	mov	w1, #-0x1
00000000007194fc	bl	__ZNK5ccSet7NextMemEi
0000000000719500	mov	x1, x0
0000000000719504	add	x21, sp, #0x1c
0000000000719508	adrp	x27, 651 ; 0x9a4000
000000000071950c	ldr	x27, [x27, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000719510	str	w1, [sp, #0x1c]
0000000000719514	cmn	w1, #0x1
0000000000719518	b.eq	0x719580
000000000071951c	tbnz	w1, #0x1f, 0x71953c
0000000000719520	mov	w8, w1
0000000000719524	ldp	x9, x10, [x24, #0x8]
0000000000719528	sub	x10, x10, x9
000000000071952c	cmp	x8, x10, asr #2
0000000000719530	b.hs	0x71953c
0000000000719534	ldr	w2, [x9, x8, lsl #2]
0000000000719538	b	0x719540
000000000071953c	mov	w2, #0x4
0000000000719540	mov	x0, x25
0000000000719544	bl	__Z18GetTetModelForAtomRK10ccMoleculei12ccStereoCode
0000000000719548	mov	x28, x0
000000000071954c	str	x21, [sp, #0x28]
0000000000719550	add	x1, sp, #0x1c
0000000000719554	add	x3, sp, #0x28
0000000000719558	add	x4, sp, #0x18
000000000071955c	mov	x0, x22
0000000000719560	mov	x2, x27
0000000000719564	bl	__ZNSt3__16__treeINS_12__value_typeIiP17ccStereoModel_TetEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000719568	str	x28, [x0, #0x28]
000000000071956c	ldr	w1, [sp, #0x1c]
0000000000719570	mov	x0, x26
0000000000719574	bl	__ZNK5ccSet7NextMemEi
0000000000719578	mov	x1, x0
000000000071957c	b	0x719510
0000000000719580	add	x25, x24, #0x1c8
0000000000719584	mov	x0, x25
0000000000719588	bl	__ZNK5ccSet7NextMemEi
000000000071958c	mov	x27, x0
0000000000719590	add	x21, sp, #0x18
0000000000719594	adrp	x26, 651 ; 0x9a4000
0000000000719598	ldr	x26, [x26, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000071959c	str	w27, [sp, #0x18]
00000000007195a0	cmn	w27, #0x1
00000000007195a4	b.eq	0x71961c
00000000007195a8	mov	w0, #0x58
00000000007195ac	bl	0x889298 ; symbol stub for: __Znwm
00000000007195b0	mov	x28, x0
00000000007195b4	tbnz	w27, #0x1f, 0x7195d4
00000000007195b8	mov	w8, w27
00000000007195bc	ldp	x9, x10, [x24, #0x198]
00000000007195c0	sub	x10, x10, x9
00000000007195c4	cmp	x8, x10, asr #2
00000000007195c8	b.hs	0x7195d4
00000000007195cc	ldr	w3, [x9, x8, lsl #2]
00000000007195d0	b	0x7195d8
00000000007195d4	mov	w3, #0x4
00000000007195d8	ldr	x1, [x19, #0x80]
00000000007195dc	mov	x0, x28
00000000007195e0	mov	x2, x27
00000000007195e4	bl	__ZN12ccStereo_sp2C1ERK10ccMoleculei12ccStereoCode
00000000007195e8	str	x21, [sp, #0x28]
00000000007195ec	add	x1, sp, #0x18
00000000007195f0	add	x3, sp, #0x28
00000000007195f4	add	x4, sp, #0x20
00000000007195f8	mov	x0, x23
00000000007195fc	mov	x2, x26
0000000000719600	bl	__ZNSt3__16__treeINS_12__value_typeIiP12ccStereo_sp2EENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000719604	str	x28, [x0, #0x28]
0000000000719608	ldr	w1, [sp, #0x18]
000000000071960c	mov	x0, x25
0000000000719610	bl	__ZNK5ccSet7NextMemEi
0000000000719614	mov	x27, x0
0000000000719618	b	0x71959c
000000000071961c	mov	x0, x19
0000000000719620	ldp	x29, x30, [sp, #0x80]
0000000000719624	ldp	x20, x19, [sp, #0x70]
0000000000719628	ldp	x22, x21, [sp, #0x60]
000000000071962c	ldp	x24, x23, [sp, #0x50]
0000000000719630	ldp	x26, x25, [sp, #0x40]
0000000000719634	ldp	x28, x27, [sp, #0x30]
0000000000719638	add	sp, sp, #0x90
000000000071963c	ret
0000000000719640	b	0x71967c
0000000000719644	b	0x71967c
0000000000719648	mov	x24, x0
000000000071964c	b	0x71968c
0000000000719650	mov	x24, x0
0000000000719654	b	0x7196d4
0000000000719658	mov	x24, x0
000000000071965c	b	0x7196dc
0000000000719660	mov	x24, x0
0000000000719664	b	0x7196e4
0000000000719668	mov	x24, x0
000000000071966c	mov	x0, x28
0000000000719670	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000719674	b	0x719680
0000000000719678	b	0x71967c
000000000071967c	mov	x24, x0
0000000000719680	ldp	x26, x21, [sp, #0x8]
0000000000719684	adrp	x27, 652 ; 0x9a5000
0000000000719688	add	x27, x27, #0xb20
000000000071968c	add	x25, x19, #0x1a0
0000000000719690	ldr	x1, [x19, #0x1d8]
0000000000719694	mov	x0, x23
0000000000719698	bl	__ZNSt3__16__treeINS_12__value_typeIiP12ccStereo_sp2EENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000071969c	ldr	x1, [x19, #0x1c0]
00000000007196a0	mov	x0, x22
00000000007196a4	bl	__ZNSt3__16__treeINS_12__value_typeIiP17ccStereoModel_TetEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000007196a8	ldr	x1, [x19, #0x1a8]
00000000007196ac	mov	x0, x25
00000000007196b0	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000007196b4	add	x8, x27, #0x10
00000000007196b8	str	x8, [x19, #0x160]
00000000007196bc	ldr	x0, [x19, #0x198]
00000000007196c0	cbz	x0, 0x7196d0
00000000007196c4	ldr	x8, [x0]
00000000007196c8	ldr	x8, [x8, #0x8]
00000000007196cc	blr	x8
00000000007196d0	str	xzr, [x19, #0x198]
00000000007196d4	mov	x0, x26
00000000007196d8	bl	__ZN5ccSetD1Ev
00000000007196dc	mov	x0, x21
00000000007196e0	bl	__ZN5ccSetD1Ev
00000000007196e4	ldrsb	w8, [x19, #0xa7]
00000000007196e8	tbz	w8, #0x1f, 0x7196f4
00000000007196ec	ldr	x0, [x20]
00000000007196f0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007196f4	mov	x0, x19
00000000007196f8	bl	__ZN18CDXBracketExpanderD2Ev
00000000007196fc	mov	x0, x24
0000000000719700	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXBracketExpanderForCC::DuplicateBonds(std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>> const&)`

- **符号原名**：`__ZN23CDXBracketExpanderForCC14DuplicateBondsERKNSt3__13mapIiiNS0_4lessIiEENS0_9allocatorINS0_4pairIKiiEEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：99 行

```asm
000000000071990c	sub	sp, sp, #0x80
0000000000719910	stp	x28, x27, [sp, #0x20]
0000000000719914	stp	x26, x25, [sp, #0x30]
0000000000719918	stp	x24, x23, [sp, #0x40]
000000000071991c	stp	x22, x21, [sp, #0x50]
0000000000719920	stp	x20, x19, [sp, #0x60]
0000000000719924	stp	x29, x30, [sp, #0x70]
0000000000719928	add	x29, sp, #0x70
000000000071992c	mov	x21, x1
0000000000719930	mov	x19, x0
0000000000719934	ldr	x0, [x0, #0x80]
0000000000719938	ldr	x8, [x0]
000000000071993c	ldr	x8, [x8, #0x138]
0000000000719940	blr	x8
0000000000719944	str	wzr, [sp, #0xc]
0000000000719948	cmp	w0, #0x1
000000000071994c	b.lt	0x719a78
0000000000719950	mov	x20, x0
0000000000719954	mov	w1, #0x0
0000000000719958	add	x25, x21, #0x8
000000000071995c	add	x21, x19, #0x100
0000000000719960	add	x22, x19, #0x1a0
0000000000719964	add	x26, sp, #0xc
0000000000719968	adrp	x23, 651 ; 0x9a4000
000000000071996c	ldr	x23, [x23, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000719970	ldr	x0, [x19, #0x80]
0000000000719974	ldr	x8, [x0]
0000000000719978	ldr	x8, [x8, #0x1a0]
000000000071997c	blr	x8
0000000000719980	ldr	x8, [x25]
0000000000719984	cbz	x8, 0x7199c4
0000000000719988	ldr	w9, [x0, #0x14]
000000000071998c	mov	x24, x25
0000000000719990	mov	x10, x8
0000000000719994	ldr	w11, [x10, #0x1c]
0000000000719998	add	x12, x10, #0x8
000000000071999c	cmp	w11, w9
00000000007199a0	csel	x11, x12, x10, lt
00000000007199a4	csel	x24, x24, x10, lt
00000000007199a8	ldr	x10, [x11]
00000000007199ac	cbnz	x10, 0x719994
00000000007199b0	cmp	x24, x25
00000000007199b4	b.eq	0x7199c4
00000000007199b8	ldr	w10, [x24, #0x1c]
00000000007199bc	cmp	w9, w10
00000000007199c0	b.ge	0x7199c8
00000000007199c4	mov	x24, x25
00000000007199c8	cbz	x8, 0x719a64
00000000007199cc	ldr	w9, [x0, #0x18]
00000000007199d0	mov	x27, x25
00000000007199d4	ldr	w10, [x8, #0x1c]
00000000007199d8	add	x11, x8, #0x8
00000000007199dc	cmp	w10, w9
00000000007199e0	csel	x10, x11, x8, lt
00000000007199e4	csel	x27, x27, x8, lt
00000000007199e8	ldr	x8, [x10]
00000000007199ec	cbnz	x8, 0x7199d4
00000000007199f0	cmp	x27, x25
00000000007199f4	b.eq	0x719a64
00000000007199f8	ldr	w8, [x27, #0x1c]
00000000007199fc	cmp	w9, w8
0000000000719a00	ccmp	x24, x25, #0x4, ge
0000000000719a04	ccmp	x27, x25, #0x4, ne
0000000000719a08	b.eq	0x719a64
0000000000719a0c	ldr	x8, [x0]
0000000000719a10	ldr	x8, [x8, #0x20]
0000000000719a14	blr	x8
0000000000719a18	mov	x1, x0
0000000000719a1c	ldr	w8, [x24, #0x20]
0000000000719a20	ldr	w9, [x27, #0x20]
0000000000719a24	stp	w8, w9, [x0, #0x14]
0000000000719a28	ldr	x0, [x19, #0x80]
0000000000719a2c	bl	__ZN10ccMolecule8AddABondEP6ccBond
0000000000719a30	mov	x24, x0
0000000000719a34	mov	x0, x21
0000000000719a38	mov	x1, x24
0000000000719a3c	mov	w2, #0x1
0000000000719a40	bl	__ZN5ccSet6SetMemEib
0000000000719a44	str	x26, [sp, #0x18]
0000000000719a48	add	x1, sp, #0xc
0000000000719a4c	add	x3, sp, #0x18
0000000000719a50	add	x4, sp, #0x10
0000000000719a54	mov	x0, x22
0000000000719a58	mov	x2, x23
0000000000719a5c	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000719a60	str	w24, [x0, #0x20]
0000000000719a64	ldr	w8, [sp, #0xc]
0000000000719a68	add	w1, w8, #0x1
0000000000719a6c	str	w1, [sp, #0xc]
0000000000719a70	cmp	w1, w20
0000000000719a74	b.lt	0x719970
0000000000719a78	ldp	x29, x30, [sp, #0x70]
0000000000719a7c	ldp	x20, x19, [sp, #0x60]
0000000000719a80	ldp	x22, x21, [sp, #0x50]
0000000000719a84	ldp	x24, x23, [sp, #0x40]
0000000000719a88	ldp	x26, x25, [sp, #0x30]
0000000000719a8c	ldp	x28, x27, [sp, #0x20]
0000000000719a90	add	sp, sp, #0x80
0000000000719a94	ret
```

### `CDXBracketExpanderForCC::CleanupAfterExpansionFinal()`

- **符号原名**：`__ZN23CDXBracketExpanderForCC26CleanupAfterExpansionFinalEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：55 行

```asm
000000000071a774	sub	sp, sp, #0x30
000000000071a778	stp	x20, x19, [sp, #0x10]
000000000071a77c	stp	x29, x30, [sp, #0x20]
000000000071a780	add	x29, sp, #0x20
000000000071a784	mov	x19, x0
000000000071a788	ldr	x0, [x0, #0x80]
000000000071a78c	ldr	x8, [x0]
000000000071a790	ldr	x8, [x8, #0x28]
000000000071a794	blr	x8
000000000071a798	ldr	w8, [x19, #0xf8]
000000000071a79c	cmn	w8, #0x1
000000000071a7a0	b.eq	0x71a7b8
000000000071a7a4	adrp	x8, 731 ; 0x9f5000
000000000071a7a8	add	x8, x8, #0xbe8
000000000071a7ac	ldr	x8, [x8]
000000000071a7b0	cbnz	x8, 0x71a7d4
000000000071a7b4	b	0x71a824
000000000071a7b8	ldr	w9, [x19, #0x150]
000000000071a7bc	adrp	x8, 731 ; 0x9f5000
000000000071a7c0	add	x8, x8, #0xbe8
000000000071a7c4	ldr	x8, [x8]
000000000071a7c8	cmn	w9, #0x1
000000000071a7cc	ccmp	x8, #0x0, #0x4, ne
000000000071a7d0	b.eq	0x71a824
000000000071a7d4	ldrb	w9, [x19, #0x158]
000000000071a7d8	cbz	w9, 0x71a824
000000000071a7dc	add	x2, x19, #0xa8
000000000071a7e0	ldr	x0, [x19, #0x80]
000000000071a7e4	add	x3, x19, #0x100
000000000071a7e8	str	xzr, [sp, #0x8]
000000000071a7ec	add	x5, x19, #0x160
000000000071a7f0	add	x4, sp, #0x8
000000000071a7f4	mov	w1, #0x3
000000000071a7f8	blr	x8
000000000071a7fc	cbz	x0, 0x71a824
000000000071a800	mov	x20, x0
000000000071a804	ldr	x0, [x19, #0x80]
000000000071a808	mov	x1, x20
000000000071a80c	mov	w2, #0x0
000000000071a810	bl	__ZN10ccMolecule31SwapIncludingMoleculePropertiesERS_b
000000000071a814	ldr	x8, [x20]
000000000071a818	ldr	x8, [x8, #0x8]
000000000071a81c	mov	x0, x20
000000000071a820	blr	x8
000000000071a824	ldp	x29, x30, [sp, #0x20]
000000000071a828	ldp	x20, x19, [sp, #0x10]
000000000071a82c	add	sp, sp, #0x30
000000000071a830	ret
000000000071a834	mov	x19, x0
000000000071a838	ldr	x8, [x20]
000000000071a83c	ldr	x8, [x8, #0x8]
000000000071a840	mov	x0, x20
000000000071a844	blr	x8
000000000071a848	mov	x0, x19
000000000071a84c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXBracketExpanderForCC::DuplicateBond(int, int, int)`

- **符号原名**：`__ZN23CDXBracketExpanderForCC13DuplicateBondEiii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：53 行

```asm
0000000000719838	sub	sp, sp, #0x60
000000000071983c	stp	x24, x23, [sp, #0x20]
0000000000719840	stp	x22, x21, [sp, #0x30]
0000000000719844	stp	x20, x19, [sp, #0x40]
0000000000719848	stp	x29, x30, [sp, #0x50]
000000000071984c	add	x29, sp, #0x50
0000000000719850	mov	x19, x3
0000000000719854	mov	x20, x2
0000000000719858	mov	x21, x0
000000000071985c	str	w1, [sp, #0xc]
0000000000719860	ldr	x0, [x0, #0x88]
0000000000719864	add	x8, sp, #0xc
0000000000719868	str	x8, [sp, #0x18]
000000000071986c	adrp	x22, 651 ; 0x9a4000
0000000000719870	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000719874	add	x23, sp, #0x8
0000000000719878	add	x1, sp, #0xc
000000000071987c	add	x3, sp, #0x18
0000000000719880	add	x4, sp, #0x8
0000000000719884	mov	x2, x22
0000000000719888	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000071988c	ldr	w1, [x0, #0x20]
0000000000719890	str	w1, [sp, #0x8]
0000000000719894	ldr	x0, [x21, #0x80]
0000000000719898	ldr	x8, [x0]
000000000071989c	ldr	x8, [x8, #0x1a0]
00000000007198a0	blr	x8
00000000007198a4	ldr	x8, [x0]
00000000007198a8	ldr	x8, [x8, #0x20]
00000000007198ac	blr	x8
00000000007198b0	mov	x1, x0
00000000007198b4	stp	w20, w19, [x0, #0x14]
00000000007198b8	ldr	x0, [x21, #0x80]
00000000007198bc	bl	__ZN10ccMolecule8AddABondEP6ccBond
00000000007198c0	mov	x19, x0
00000000007198c4	add	x0, x21, #0x100
00000000007198c8	mov	x1, x19
00000000007198cc	mov	w2, #0x1
00000000007198d0	bl	__ZN5ccSet6SetMemEib
00000000007198d4	add	x0, x21, #0x1a0
00000000007198d8	str	x23, [sp, #0x18]
00000000007198dc	add	x1, sp, #0x8
00000000007198e0	add	x3, sp, #0x18
00000000007198e4	add	x4, sp, #0x10
00000000007198e8	mov	x2, x22
00000000007198ec	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000007198f0	str	w19, [x0, #0x20]
00000000007198f4	ldp	x29, x30, [sp, #0x50]
00000000007198f8	ldp	x20, x19, [sp, #0x40]
00000000007198fc	ldp	x22, x21, [sp, #0x30]
0000000000719900	ldp	x24, x23, [sp, #0x20]
0000000000719904	add	sp, sp, #0x60
0000000000719908	ret
```

### `CDXBracketExpanderForCC::~CDXBracketExpanderForCC()`

- **符号原名**：`__ZN23CDXBracketExpanderForCCD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：47 行

```asm
0000000000719708	stp	x22, x21, [sp, #-0x30]!
000000000071970c	stp	x20, x19, [sp, #0x10]
0000000000719710	stp	x29, x30, [sp, #0x20]
0000000000719714	add	x29, sp, #0x20
0000000000719718	mov	x19, x0
000000000071971c	adrp	x8, 702 ; 0x9d7000
0000000000719720	add	x8, x8, #0x340
0000000000719724	str	x8, [x0]
0000000000719728	add	x20, x0, #0x1b8
000000000071972c	mov	x0, x20
0000000000719730	bl	__Z20csEraseMapOfPointersINSt3__13mapIiP17ccStereoModel_TetNS0_4lessIiEENS0_9allocatorINS0_4pairIKiS3_EEEEEEEvRT_
0000000000719734	add	x21, x19, #0x1d0
0000000000719738	mov	x0, x21
000000000071973c	bl	__Z20csEraseMapOfPointersINSt3__13mapIiP12ccStereo_sp2NS0_4lessIiEENS0_9allocatorINS0_4pairIKiS3_EEEEEEEvRT_
0000000000719740	ldr	x1, [x19, #0x1d8]
0000000000719744	mov	x0, x21
0000000000719748	bl	__ZNSt3__16__treeINS_12__value_typeIiP12ccStereo_sp2EENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000071974c	ldr	x1, [x19, #0x1c0]
0000000000719750	mov	x0, x20
0000000000719754	bl	__ZNSt3__16__treeINS_12__value_typeIiP17ccStereoModel_TetEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
0000000000719758	add	x0, x19, #0x1a0
000000000071975c	ldr	x1, [x19, #0x1a8]
0000000000719760	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000719764	adrp	x8, 652 ; 0x9a5000
0000000000719768	add	x8, x8, #0xb20
000000000071976c	add	x8, x8, #0x10
0000000000719770	str	x8, [x19, #0x160]
0000000000719774	ldr	x0, [x19, #0x198]
0000000000719778	cbz	x0, 0x719788
000000000071977c	ldr	x8, [x0]
0000000000719780	ldr	x8, [x8, #0x8]
0000000000719784	blr	x8
0000000000719788	str	xzr, [x19, #0x198]
000000000071978c	add	x0, x19, #0x100
0000000000719790	bl	__ZN5ccSetD1Ev
0000000000719794	add	x0, x19, #0xa8
0000000000719798	bl	__ZN5ccSetD1Ev
000000000071979c	ldrsb	w8, [x19, #0xa7]
00000000007197a0	tbz	w8, #0x1f, 0x7197ac
00000000007197a4	ldr	x0, [x19, #0x90]
00000000007197a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007197ac	mov	x0, x19
00000000007197b0	ldp	x29, x30, [sp, #0x20]
00000000007197b4	ldp	x20, x19, [sp, #0x10]
00000000007197b8	ldp	x22, x21, [sp], #0x30
00000000007197bc	b	__ZN18CDXBracketExpanderD2Ev
00000000007197c0	bl	___clang_call_terminate
```

### `CDXBracketExpanderForCC::SetAtoms(int, int, int)`

- **符号原名**：`__ZN23CDXBracketExpanderForCC8SetAtomsEiii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：41 行

```asm
0000000000719b18	sub	sp, sp, #0x50
0000000000719b1c	stp	x22, x21, [sp, #0x20]
0000000000719b20	stp	x20, x19, [sp, #0x30]
0000000000719b24	stp	x29, x30, [sp, #0x40]
0000000000719b28	add	x29, sp, #0x40
0000000000719b2c	mov	x19, x3
0000000000719b30	mov	x21, x2
0000000000719b34	mov	x20, x0
0000000000719b38	str	w1, [sp, #0xc]
0000000000719b3c	ldr	x0, [x0, #0x88]
0000000000719b40	add	x8, sp, #0xc
0000000000719b44	str	x8, [sp, #0x18]
0000000000719b48	adrp	x2, 651 ; 0x9a4000
0000000000719b4c	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000719b50	add	x1, sp, #0xc
0000000000719b54	add	x3, sp, #0x18
0000000000719b58	add	x4, sp, #0x10
0000000000719b5c	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000719b60	ldr	w22, [x0, #0x20]
0000000000719b64	ldr	x0, [x20, #0x80]
0000000000719b68	ldr	x8, [x0]
0000000000719b6c	ldr	x8, [x8, #0x1a0]
0000000000719b70	mov	x1, x22
0000000000719b74	blr	x8
0000000000719b78	cbz	x0, 0x719ba8
0000000000719b7c	ldr	w8, [x0, #0x14]
0000000000719b80	cmp	w8, w21
0000000000719b84	b.ne	0x719b94
0000000000719b88	ldr	w8, [x0, #0x18]
0000000000719b8c	cmp	w8, w19
0000000000719b90	b.eq	0x719ba8
0000000000719b94	stp	w21, w19, [x0, #0x14]
0000000000719b98	add	x0, x20, #0x100
0000000000719b9c	mov	x1, x22
0000000000719ba0	mov	w2, #0x1
0000000000719ba4	bl	__ZN5ccSet6SetMemEib
0000000000719ba8	ldp	x29, x30, [sp, #0x40]
0000000000719bac	ldp	x20, x19, [sp, #0x30]
0000000000719bb0	ldp	x22, x21, [sp, #0x20]
0000000000719bb4	add	sp, sp, #0x50
0000000000719bb8	ret
```

### `CDXBracketExpanderForCC::GetAtoms(int, int&, int&)`

- **符号原名**：`__ZN23CDXBracketExpanderForCC8GetAtomsEiRiS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
0000000000719a98	sub	sp, sp, #0x50
0000000000719a9c	stp	x22, x21, [sp, #0x20]
0000000000719aa0	stp	x20, x19, [sp, #0x30]
0000000000719aa4	stp	x29, x30, [sp, #0x40]
0000000000719aa8	add	x29, sp, #0x40
0000000000719aac	mov	x19, x3
0000000000719ab0	mov	x20, x2
0000000000719ab4	str	w1, [sp, #0xc]
0000000000719ab8	ldp	x21, x0, [x0, #0x80]
0000000000719abc	add	x8, sp, #0xc
0000000000719ac0	str	x8, [sp, #0x18]
0000000000719ac4	adrp	x2, 651 ; 0x9a4000
0000000000719ac8	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000719acc	add	x1, sp, #0xc
0000000000719ad0	add	x3, sp, #0x18
0000000000719ad4	add	x4, sp, #0x10
0000000000719ad8	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000719adc	ldr	w1, [x0, #0x20]
0000000000719ae0	ldr	x8, [x21]
0000000000719ae4	ldr	x8, [x8, #0x1a0]
0000000000719ae8	mov	x0, x21
0000000000719aec	blr	x8
0000000000719af0	cbz	x0, 0x719b04
0000000000719af4	ldr	w8, [x0, #0x14]
0000000000719af8	str	w8, [x20]
0000000000719afc	ldr	w8, [x0, #0x18]
0000000000719b00	str	w8, [x19]
0000000000719b04	ldp	x29, x30, [sp, #0x40]
0000000000719b08	ldp	x20, x19, [sp, #0x30]
0000000000719b0c	ldp	x22, x21, [sp, #0x20]
0000000000719b10	add	sp, sp, #0x50
0000000000719b14	ret
```

### `CDXBracketExpanderForCC::DuplicateAtom(int)`

- **符号原名**：`__ZN23CDXBracketExpanderForCC13DuplicateAtomEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
00000000007197dc	stp	x20, x19, [sp, #-0x20]!
00000000007197e0	stp	x29, x30, [sp, #0x10]
00000000007197e4	add	x29, sp, #0x10
00000000007197e8	mov	x19, x0
00000000007197ec	ldr	x0, [x0, #0x80]
00000000007197f0	ldr	x8, [x0]
00000000007197f4	ldr	x8, [x8, #0x190]
00000000007197f8	blr	x8
00000000007197fc	ldr	x8, [x0]
0000000000719800	ldr	x8, [x8, #0x20]
0000000000719804	blr	x8
0000000000719808	mov	x1, x0
000000000071980c	ldr	x0, [x19, #0x80]
0000000000719810	bl	__ZN10ccMolecule9AddAnAtomEP6ccAtom
0000000000719814	mov	x20, x0
0000000000719818	add	x0, x19, #0xa8
000000000071981c	mov	x1, x20
0000000000719820	mov	w2, #0x1
0000000000719824	bl	__ZN5ccSet6SetMemEib
0000000000719828	mov	x0, x20
000000000071982c	ldp	x29, x30, [sp, #0x10]
0000000000719830	ldp	x20, x19, [sp], #0x20
0000000000719834	ret
```

### `CDXBracketExpanderForCC::UnsupportedType(char const*)`

- **符号原名**：`__ZN23CDXBracketExpanderForCC15UnsupportedTypeEPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：6 行

```asm
000000000071a850	add	x0, x0, #0x90
000000000071a854	adrp	x8, 566 ; 0x950000
000000000071a858	add	x8, x8, #0xbdf ; literal pool for: "Bracketed groups are not supported"
000000000071a85c	cmp	x1, #0x0
000000000071a860	csel	x1, x8, x1, eq
000000000071a864	b	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
```

### `CDXBracketExpanderForCC::~CDXBracketExpanderForCC()`

- **符号原名**：`__ZN23CDXBracketExpanderForCCD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000007197c8	stp	x29, x30, [sp, #-0x10]!
00000000007197cc	mov	x29, sp
00000000007197d0	bl	__ZN23CDXBracketExpanderForCCD2Ev
00000000007197d4	ldp	x29, x30, [sp], #0x10
00000000007197d8	b	0x889280 ; symbol stub for: __ZdlPv
```


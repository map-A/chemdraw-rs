# 类反汇编规范：`MDLSketchCountedPoints`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDLSketchCountedPoints::MDLSketchCountedPoints(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, MDLSketchFormat)` | 271 | Complex |
| `MDLSketchCountedPoints::MDLSketchCountedPoints(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, MDLSketchFormat)` | 1 | Trivial/Inline |
| `MDLSketchCountedPoints::Offset(double, double)` | 17 | Medium |
| `MDLSketchCountedPoints::Write(MDLSketchFormat, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 283 | Complex |
| `MDLSketchCountedPoints::~MDLSketchCountedPoints()` | 15 | Medium |
| `MDLSketchCountedPoints::~MDLSketchCountedPoints()` | 16 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDLSketchCountedPoints::Write(MDLSketchFormat, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK22MDLSketchCountedPoints5WriteE15MDLSketchFormatRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：283 行

```asm
0000000000756e1c	sub	sp, sp, #0xf0
0000000000756e20	stp	x26, x25, [sp, #0xa0]
0000000000756e24	stp	x24, x23, [sp, #0xb0]
0000000000756e28	stp	x22, x21, [sp, #0xc0]
0000000000756e2c	stp	x20, x19, [sp, #0xd0]
0000000000756e30	stp	x29, x30, [sp, #0xe0]
0000000000756e34	add	x29, sp, #0xe0
0000000000756e38	mov	x19, x1
0000000000756e3c	mov	x20, x0
0000000000756e40	mov	x21, x8
0000000000756e44	adrp	x8, 590 ; 0x9a4000
0000000000756e48	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000756e4c	ldr	x8, [x8]
0000000000756e50	stur	x8, [x29, #-0x48]
0000000000756e54	ldp	x9, x8, [x0, #0x30]
0000000000756e58	sub	x8, x8, x9
0000000000756e5c	lsr	x8, x8, #2
0000000000756e60	cmp	w8, #0x0
0000000000756e64	cinc	w8, w8, lt
0000000000756e68	asr	w2, w8, #1
0000000000756e6c	add	x8, sp, #0x68
0000000000756e70	bl	__ZNK12MDLSketchObj9WriteWordE15MDLSketchFormati
0000000000756e74	ldp	x23, x8, [x20, #0x30]
0000000000756e78	cbz	w19, 0x756f2c
0000000000756e7c	cmp	x23, x8
0000000000756e80	b.eq	0x7570b0
0000000000756e84	adrp	x8, 447 ; 0x915000
0000000000756e88	add	x8, x8, #0x2f9 ; literal pool for: ""
0000000000756e8c	adrp	x9, 447 ; 0x915000
0000000000756e90	add	x9, x9, #0x6c1 ; literal pool for: " "
0000000000756e94	cmp	w19, #0x2
0000000000756e98	csel	x22, x9, x8, eq
0000000000756e9c	add	x24, sp, #0x50
0000000000756ea0	ldr	w2, [x23]
0000000000756ea4	sub	x8, x29, #0x60
0000000000756ea8	mov	x1, x19
0000000000756eac	bl	__ZNK12MDLSketchObj9WriteWordE15MDLSketchFormati
0000000000756eb0	sub	x0, x29, #0x60
0000000000756eb4	mov	x1, #0x0
0000000000756eb8	mov	x2, x22
0000000000756ebc	bl	0x888d28 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
0000000000756ec0	ldr	q0, [x0]
0000000000756ec4	ldr	x8, [x0, #0x10]
0000000000756ec8	str	x8, [sp, #0x60]
0000000000756ecc	str	q0, [sp, #0x50]
0000000000756ed0	stp	xzr, xzr, [x0, #0x8]
0000000000756ed4	str	xzr, [x0]
0000000000756ed8	ldrb	w8, [sp, #0x67]
0000000000756edc	sxtb	w9, w8
0000000000756ee0	ldp	x10, x11, [sp, #0x50]
0000000000756ee4	cmp	w9, #0x0
0000000000756ee8	csel	x1, x10, x24, lt
0000000000756eec	csel	x2, x11, x8, lt
0000000000756ef0	add	x0, sp, #0x68
0000000000756ef4	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000756ef8	ldrsb	w8, [sp, #0x67]
0000000000756efc	tbz	w8, #0x1f, 0x756f08
0000000000756f00	ldr	x0, [sp, #0x50]
0000000000756f04	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000756f08	ldursb	w8, [x29, #-0x49]
0000000000756f0c	tbz	w8, #0x1f, 0x756f18
0000000000756f10	ldur	x0, [x29, #-0x60]
0000000000756f14	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000756f18	add	x23, x23, #0x4
0000000000756f1c	ldr	x8, [x20, #0x38]
0000000000756f20	cmp	x23, x8
0000000000756f24	b.ne	0x756ea0
0000000000756f28	b	0x7570b0
0000000000756f2c	cmp	x23, x8
0000000000756f30	b.eq	0x7570b8
0000000000756f34	add	x23, x23, #0x4
0000000000756f38	mov	w24, #0x2
0000000000756f3c	add	x25, sp, #0x50
0000000000756f40	adrp	x22, 447 ; 0x915000
0000000000756f44	add	x22, x22, #0x2f9 ; literal pool for: ""
0000000000756f48	cmp	x23, x8
0000000000756f4c	b.eq	0x7570b0
0000000000756f50	ldr	w8, [x23]
0000000000756f54	negs	w9, w8
0000000000756f58	and	w9, w9, #0xffff
0000000000756f5c	and	w8, w8, #0xffff
0000000000756f60	csneg	w8, w8, w9, mi
0000000000756f64	add	w9, w8, #0x10, lsl #12
0000000000756f68	cmp	w8, #0x0
0000000000756f6c	csel	w8, w9, w8, lt
0000000000756f70	strb	w24, [sp, #0x2f]
0000000000756f74	strb	wzr, [sp, #0x1a]
0000000000756f78	lsr	w9, w8, #8
0000000000756f7c	strb	w9, [sp, #0x18]
0000000000756f80	strb	w8, [sp, #0x19]
0000000000756f84	add	x0, sp, #0x18
0000000000756f88	mov	x1, #0x0
0000000000756f8c	mov	x2, x22
0000000000756f90	bl	0x888d28 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
0000000000756f94	ldr	q0, [x0]
0000000000756f98	ldr	x8, [x0, #0x10]
0000000000756f9c	str	x8, [sp, #0x40]
0000000000756fa0	str	q0, [sp, #0x30]
0000000000756fa4	stp	xzr, xzr, [x0, #0x8]
0000000000756fa8	str	xzr, [x0]
0000000000756fac	add	x0, sp, #0x30
0000000000756fb0	mov	x1, x22
0000000000756fb4	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000756fb8	ldr	q0, [x0]
0000000000756fbc	ldr	x8, [x0, #0x10]
0000000000756fc0	stur	x8, [x29, #-0x50]
0000000000756fc4	stur	q0, [x29, #-0x60]
0000000000756fc8	stp	xzr, xzr, [x0, #0x8]
0000000000756fcc	str	xzr, [x0]
0000000000756fd0	ldur	w8, [x23, #-0x4]
0000000000756fd4	negs	w9, w8
0000000000756fd8	and	w9, w9, #0xffff
0000000000756fdc	and	w8, w8, #0xffff
0000000000756fe0	csneg	w8, w8, w9, mi
0000000000756fe4	add	w9, w8, #0x10, lsl #12
0000000000756fe8	cmp	w8, #0x0
0000000000756fec	csel	w8, w9, w8, lt
0000000000756ff0	strb	w24, [sp, #0x17]
0000000000756ff4	strb	wzr, [sp, #0x2]
0000000000756ff8	lsr	w9, w8, #8
0000000000756ffc	strb	w9, [sp]
0000000000757000	strb	w8, [sp, #0x1]
0000000000757004	sub	x0, x29, #0x60
0000000000757008	mov	x1, sp
000000000075700c	mov	w2, #0x2
0000000000757010	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000757014	ldr	q0, [x0]
0000000000757018	ldr	x8, [x0, #0x10]
000000000075701c	str	x8, [sp, #0x60]
0000000000757020	str	q0, [sp, #0x50]
0000000000757024	stp	xzr, xzr, [x0, #0x8]
0000000000757028	str	xzr, [x0]
000000000075702c	ldrb	w8, [sp, #0x67]
0000000000757030	sxtb	w9, w8
0000000000757034	ldp	x10, x11, [sp, #0x50]
0000000000757038	cmp	w9, #0x0
000000000075703c	csel	x1, x10, x25, lt
0000000000757040	csel	x2, x11, x8, lt
0000000000757044	add	x0, sp, #0x68
0000000000757048	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000075704c	ldrsb	w8, [sp, #0x67]
0000000000757050	tbz	w8, #0x1f, 0x75705c
0000000000757054	ldr	x0, [sp, #0x50]
0000000000757058	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075705c	ldrsb	w8, [sp, #0x17]
0000000000757060	tbz	w8, #0x1f, 0x75706c
0000000000757064	ldr	x0, [sp]
0000000000757068	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075706c	ldursb	w8, [x29, #-0x49]
0000000000757070	tbz	w8, #0x1f, 0x75707c
0000000000757074	ldur	x0, [x29, #-0x60]
0000000000757078	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075707c	ldrsb	w8, [sp, #0x47]
0000000000757080	tbz	w8, #0x1f, 0x75708c
0000000000757084	ldr	x0, [sp, #0x30]
0000000000757088	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075708c	ldrsb	w8, [sp, #0x2f]
0000000000757090	tbz	w8, #0x1f, 0x75709c
0000000000757094	ldr	x0, [sp, #0x18]
0000000000757098	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075709c	ldr	x8, [x20, #0x38]
00000000007570a0	add	x9, x23, #0x4
00000000007570a4	add	x23, x23, #0x8
00000000007570a8	cmp	x9, x8
00000000007570ac	b.ne	0x756f48
00000000007570b0	cmp	w19, #0x2
00000000007570b4	b.eq	0x757158
00000000007570b8	ldrb	w8, [sp, #0x7f]
00000000007570bc	sxtb	w9, w8
00000000007570c0	ldr	w10, [sp, #0x70]
00000000007570c4	cmp	w9, #0x0
00000000007570c8	csel	w2, w10, w8, lt
00000000007570cc	add	x8, sp, #0x50
00000000007570d0	mov	x1, x19
00000000007570d4	bl	__ZNK12MDLSketchObj9WriteWordE15MDLSketchFormati
00000000007570d8	add	x22, sp, #0x68
00000000007570dc	ldrb	w8, [sp, #0x7f]
00000000007570e0	sxtb	w9, w8
00000000007570e4	ldp	x10, x11, [sp, #0x68]
00000000007570e8	cmp	w9, #0x0
00000000007570ec	csel	x1, x10, x22, lt
00000000007570f0	csel	x2, x11, x8, lt
00000000007570f4	add	x0, sp, #0x50
00000000007570f8	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000007570fc	sub	x23, x29, #0x60
0000000000757100	add	x22, x22, #0x8
0000000000757104	ldp	x24, x8, [x0]
0000000000757108	stur	x8, [x29, #-0x60]
000000000075710c	ldur	x8, [x0, #0xf]
0000000000757110	stur	x8, [x23, #0x7]
0000000000757114	ldrb	w25, [x0, #0x17]
0000000000757118	stp	xzr, xzr, [x0, #0x8]
000000000075711c	str	xzr, [x0]
0000000000757120	ldrsb	w8, [sp, #0x7f]
0000000000757124	tbz	w8, #0x1f, 0x757130
0000000000757128	ldr	x0, [sp, #0x68]
000000000075712c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000757130	str	x24, [sp, #0x68]
0000000000757134	ldur	x8, [x29, #-0x60]
0000000000757138	str	x8, [x22]
000000000075713c	ldur	x8, [x23, #0x7]
0000000000757140	stur	x8, [x22, #0x7]
0000000000757144	strb	w25, [sp, #0x7f]
0000000000757148	ldrsb	w8, [sp, #0x67]
000000000075714c	tbz	w8, #0x1f, 0x757158
0000000000757150	ldr	x0, [sp, #0x50]
0000000000757154	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000757158	add	x2, sp, #0x68
000000000075715c	mov	x8, x21
0000000000757160	mov	x0, x20
0000000000757164	mov	x1, x19
0000000000757168	bl	__ZNK12MDLSketchObj5WriteE15MDLSketchFormatRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
000000000075716c	ldrsb	w8, [sp, #0x7f]
0000000000757170	tbz	w8, #0x1f, 0x75717c
0000000000757174	ldr	x0, [sp, #0x68]
0000000000757178	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075717c	ldur	x8, [x29, #-0x48]
0000000000757180	adrp	x9, 589 ; 0x9a4000
0000000000757184	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000757188	ldr	x9, [x9]
000000000075718c	cmp	x9, x8
0000000000757190	b.ne	0x7571b0
0000000000757194	ldp	x29, x30, [sp, #0xe0]
0000000000757198	ldp	x20, x19, [sp, #0xd0]
000000000075719c	ldp	x22, x21, [sp, #0xc0]
00000000007571a0	ldp	x24, x23, [sp, #0xb0]
00000000007571a4	ldp	x26, x25, [sp, #0xa0]
00000000007571a8	add	sp, sp, #0xf0
00000000007571ac	ret
00000000007571b0	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
00000000007571b4	mov	x19, x0
00000000007571b8	ldrsb	w8, [sp, #0x67]
00000000007571bc	tbz	w8, #0x1f, 0x757270
00000000007571c0	ldr	x0, [sp, #0x50]
00000000007571c4	b	0x757264
00000000007571c8	b	0x75726c
00000000007571cc	b	0x75726c
00000000007571d0	mov	x19, x0
00000000007571d4	ldrsb	w8, [sp, #0x67]
00000000007571d8	tbz	w8, #0x1f, 0x7571ec
00000000007571dc	ldr	x0, [sp, #0x50]
00000000007571e0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007571e4	b	0x7571ec
00000000007571e8	mov	x19, x0
00000000007571ec	ldrsb	w8, [sp, #0x17]
00000000007571f0	tbz	w8, #0x1f, 0x7571fc
00000000007571f4	ldr	x0, [sp]
00000000007571f8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007571fc	ldursb	w8, [x29, #-0x49]
0000000000757200	tbz	w8, #0x1f, 0x757214
; ... (truncated 33 instructions)
```

### `MDLSketchCountedPoints::MDLSketchCountedPoints(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, MDLSketchFormat)`

- **符号原名**：`__ZN22MDLSketchCountedPointsC2E11MDLSketchIDRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE15MDLSketchFormat`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：271 行

```asm
00000000000a27e4	sub	sp, sp, #0x180
00000000000a27e8	stp	x28, x27, [sp, #0x120]
00000000000a27ec	stp	x26, x25, [sp, #0x130]
00000000000a27f0	stp	x24, x23, [sp, #0x140]
00000000000a27f4	stp	x22, x21, [sp, #0x150]
00000000000a27f8	stp	x20, x19, [sp, #0x160]
00000000000a27fc	stp	x29, x30, [sp, #0x170]
00000000000a2800	add	x29, sp, #0x170
00000000000a2804	mov	x21, x3
00000000000a2808	mov	x19, x0
00000000000a280c	str	w1, [x0, #0x8]
00000000000a2810	stp	xzr, xzr, [x0, #0x18]
00000000000a2814	str	xzr, [x0, #0x10]
00000000000a2818	str	wzr, [x0, #0x28]
00000000000a281c	adrp	x8, 2357 ; 0x9d7000
00000000000a2820	add	x8, x8, #0x9a8
00000000000a2824	add	x8, x8, #0x10
00000000000a2828	str	x8, [x0]
00000000000a282c	mov	x20, x0
00000000000a2830	str	xzr, [x20, #0x30]!
00000000000a2834	stp	xzr, xzr, [x0, #0x38]
00000000000a2838	add	x0, sp, #0x8
00000000000a283c	mov	x1, x2
00000000000a2840	mov	w2, #0x8
00000000000a2844	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000000a2848	add	x1, sp, #0x8
00000000000a284c	mov	x0, x19
00000000000a2850	bl	__ZN12MDLSketchObj7GetWordERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a2854	mov	x22, x0
00000000000a2858	cmp	w0, #0x1
00000000000a285c	b.lt	0xa2b18
00000000000a2860	mov	w26, #0x0
00000000000a2864	add	x23, x19, #0x40
00000000000a2868	mov	x28, #0x3fffffffffffffff
00000000000a286c	cbz	w21, 0xa2898
00000000000a2870	add	x1, sp, #0x8
00000000000a2874	mov	x0, x19
00000000000a2878	bl	__ZN12MDLSketchObj7GetWordERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a287c	mov	x24, x0
00000000000a2880	ldp	x9, x8, [x19, #0x38]
00000000000a2884	cmp	x9, x8
00000000000a2888	b.hs	0xa28d4
00000000000a288c	str	w24, [x9], #0x4
00000000000a2890	str	x9, [x19, #0x38]
00000000000a2894	b	0xa29a4
00000000000a2898	add	x1, sp, #0x8
00000000000a289c	mov	x0, x19
00000000000a28a0	bl	__ZN12MDLSketchObj7GetWordERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a28a4	mov	x24, x0
00000000000a28a8	add	x1, sp, #0x8
00000000000a28ac	mov	x0, x19
00000000000a28b0	bl	__ZN12MDLSketchObj7GetWordERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a28b4	mov	x25, x0
00000000000a28b8	ldp	x10, x9, [x19, #0x38]
00000000000a28bc	cmp	x10, x9
00000000000a28c0	b.hs	0xa2920
00000000000a28c4	str	w25, [x10], #0x4
00000000000a28c8	str	x10, [x19, #0x38]
00000000000a28cc	mov	x11, x10
00000000000a28d0	b	0xa2a78
00000000000a28d4	ldr	x0, [x20]
00000000000a28d8	sub	x10, x9, x0
00000000000a28dc	asr	x25, x10, #2
00000000000a28e0	add	x10, x25, #0x1
00000000000a28e4	lsr	x11, x10, #62
00000000000a28e8	cbnz	x11, 0xa2ba8
00000000000a28ec	sub	x8, x8, x0
00000000000a28f0	asr	x11, x8, #1
00000000000a28f4	cmp	x11, x10
00000000000a28f8	csel	x10, x11, x10, hi
00000000000a28fc	mov	x11, #0x7ffffffffffffffc
00000000000a2900	cmp	x8, x11
00000000000a2904	csel	x1, x10, x28, lo
00000000000a2908	cbz	x1, 0xa296c
00000000000a290c	mov	x0, x23
00000000000a2910	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000000a2914	mov	x8, x0
00000000000a2918	ldp	x0, x9, [x19, #0x30]
00000000000a291c	b	0xa2970
00000000000a2920	ldr	x0, [x20]
00000000000a2924	sub	x8, x10, x0
00000000000a2928	asr	x27, x8, #2
00000000000a292c	add	x8, x27, #0x1
00000000000a2930	lsr	x11, x8, #62
00000000000a2934	cbnz	x11, 0xa2bb4
00000000000a2938	sub	x9, x9, x0
00000000000a293c	asr	x11, x9, #1
00000000000a2940	cmp	x11, x8
00000000000a2944	csel	x8, x11, x8, hi
00000000000a2948	mov	x11, #0x7ffffffffffffffc
00000000000a294c	cmp	x9, x11
00000000000a2950	csel	x1, x8, x28, lo
00000000000a2954	cbz	x1, 0xa2a3c
00000000000a2958	mov	x0, x23
00000000000a295c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000000a2960	mov	x8, x0
00000000000a2964	ldp	x0, x10, [x19, #0x30]
00000000000a2968	b	0xa2a40
00000000000a296c	mov	x8, #0x0
00000000000a2970	add	x10, x8, x25, lsl #2
00000000000a2974	mov	x11, x10
00000000000a2978	str	w24, [x11], #0x4
00000000000a297c	cmp	x9, x0
00000000000a2980	b.eq	0xa2990
00000000000a2984	ldr	w12, [x9, #-0x4]!
00000000000a2988	str	w12, [x10, #-0x4]!
00000000000a298c	b	0xa297c
00000000000a2990	add	x8, x8, x1, lsl #2
00000000000a2994	stp	x10, x11, [x19, #0x30]
00000000000a2998	str	x8, [x19, #0x40]
00000000000a299c	cbz	x0, 0xa29a4
00000000000a29a0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a29a4	add	x1, sp, #0x8
00000000000a29a8	mov	x0, x19
00000000000a29ac	bl	__ZN12MDLSketchObj7GetWordERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a29b0	mov	x24, x0
00000000000a29b4	ldp	x9, x8, [x19, #0x38]
00000000000a29b8	cmp	x9, x8
00000000000a29bc	b.hs	0xa29cc
00000000000a29c0	str	w24, [x9], #0x4
00000000000a29c4	str	x9, [x19, #0x38]
00000000000a29c8	b	0xa2b0c
00000000000a29cc	ldr	x0, [x20]
00000000000a29d0	sub	x10, x9, x0
00000000000a29d4	asr	x25, x10, #2
00000000000a29d8	add	x10, x25, #0x1
00000000000a29dc	lsr	x11, x10, #62
00000000000a29e0	cbnz	x11, 0xa2b9c
00000000000a29e4	sub	x8, x8, x0
00000000000a29e8	asr	x11, x8, #1
00000000000a29ec	cmp	x11, x10
00000000000a29f0	csel	x10, x11, x10, hi
00000000000a29f4	mov	x11, #0x7ffffffffffffffc
00000000000a29f8	cmp	x8, x11
00000000000a29fc	csel	x1, x10, x28, lo
00000000000a2a00	cbz	x1, 0xa2a18
00000000000a2a04	mov	x0, x23
00000000000a2a08	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000000a2a0c	mov	x8, x0
00000000000a2a10	ldp	x0, x9, [x19, #0x30]
00000000000a2a14	b	0xa2a1c
00000000000a2a18	mov	x8, #0x0
00000000000a2a1c	add	x10, x8, x25, lsl #2
00000000000a2a20	mov	x11, x10
00000000000a2a24	str	w24, [x11], #0x4
00000000000a2a28	cmp	x9, x0
00000000000a2a2c	b.eq	0xa2af8
00000000000a2a30	ldr	w12, [x9, #-0x4]!
00000000000a2a34	str	w12, [x10, #-0x4]!
00000000000a2a38	b	0xa2a28
00000000000a2a3c	mov	x8, #0x0
00000000000a2a40	add	x12, x8, x27, lsl #2
00000000000a2a44	mov	x11, x12
00000000000a2a48	str	w25, [x11], #0x4
00000000000a2a4c	cmp	x10, x0
00000000000a2a50	b.eq	0xa2a60
00000000000a2a54	ldr	w9, [x10, #-0x4]!
00000000000a2a58	str	w9, [x12, #-0x4]!
00000000000a2a5c	b	0xa2a4c
00000000000a2a60	add	x9, x8, x1, lsl #2
00000000000a2a64	stp	x12, x11, [x19, #0x30]
00000000000a2a68	str	x9, [x19, #0x40]
00000000000a2a6c	cbz	x0, 0xa2a78
00000000000a2a70	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a2a74	ldp	x11, x9, [x19, #0x38]
00000000000a2a78	cmp	x11, x9
00000000000a2a7c	b.eq	0xa2a8c
00000000000a2a80	str	w24, [x11], #0x4
00000000000a2a84	str	x11, [x19, #0x38]
00000000000a2a88	b	0xa2b0c
00000000000a2a8c	ldr	x0, [x20]
00000000000a2a90	sub	x8, x9, x0
00000000000a2a94	asr	x25, x8, #2
00000000000a2a98	add	x10, x25, #0x1
00000000000a2a9c	lsr	x11, x10, #62
00000000000a2aa0	cbnz	x11, 0xa2bc0
00000000000a2aa4	asr	x11, x8, #1
00000000000a2aa8	cmp	x11, x10
00000000000a2aac	csel	x10, x11, x10, hi
00000000000a2ab0	mov	x11, #0x7ffffffffffffffc
00000000000a2ab4	cmp	x8, x11
00000000000a2ab8	csel	x1, x10, x28, lo
00000000000a2abc	cbz	x1, 0xa2ad4
00000000000a2ac0	mov	x0, x23
00000000000a2ac4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000000a2ac8	mov	x8, x0
00000000000a2acc	ldp	x0, x9, [x19, #0x30]
00000000000a2ad0	b	0xa2ad8
00000000000a2ad4	mov	x8, #0x0
00000000000a2ad8	add	x10, x8, x25, lsl #2
00000000000a2adc	mov	x11, x10
00000000000a2ae0	str	w24, [x11], #0x4
00000000000a2ae4	cmp	x9, x0
00000000000a2ae8	b.eq	0xa2af8
00000000000a2aec	ldr	w12, [x9, #-0x4]!
00000000000a2af0	str	w12, [x10, #-0x4]!
00000000000a2af4	b	0xa2ae4
00000000000a2af8	add	x8, x8, x1, lsl #2
00000000000a2afc	stp	x10, x11, [x19, #0x30]
00000000000a2b00	str	x8, [x19, #0x40]
00000000000a2b04	cbz	x0, 0xa2b0c
00000000000a2b08	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a2b0c	add	w26, w26, #0x1
00000000000a2b10	cmp	w26, w22
00000000000a2b14	b.ne	0xa286c
00000000000a2b18	adrp	x21, 2306 ; 0x9a4000
00000000000a2b1c	ldr	x21, [x21, #0xa08] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000000a2b20	ldr	x8, [x21]
00000000000a2b24	str	x8, [sp, #0x8]
00000000000a2b28	ldr	x9, [x21, #0x18]
00000000000a2b2c	ldur	x8, [x8, #-0x18]
00000000000a2b30	add	x22, sp, #0x8
00000000000a2b34	str	x9, [x22, x8]
00000000000a2b38	add	x20, x22, #0x10
00000000000a2b3c	adrp	x8, 2358 ; 0x9d8000
00000000000a2b40	add	x8, x8, #0x750
00000000000a2b44	add	x8, x8, #0x10
00000000000a2b48	str	x8, [sp, #0x18]
00000000000a2b4c	ldrsb	w8, [sp, #0x6f]
00000000000a2b50	tbz	w8, #0x1f, 0xa2b5c
00000000000a2b54	ldr	x0, [sp, #0x58]
00000000000a2b58	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a2b5c	mov	x0, x20
00000000000a2b60	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000000a2b64	add	x1, x21, #0x8
00000000000a2b68	add	x0, sp, #0x8
00000000000a2b6c	bl	0x888e84 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
00000000000a2b70	add	x0, x22, #0x78
00000000000a2b74	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000000a2b78	mov	x0, x19
00000000000a2b7c	ldp	x29, x30, [sp, #0x170]
00000000000a2b80	ldp	x20, x19, [sp, #0x160]
00000000000a2b84	ldp	x22, x21, [sp, #0x150]
00000000000a2b88	ldp	x24, x23, [sp, #0x140]
00000000000a2b8c	ldp	x26, x25, [sp, #0x130]
00000000000a2b90	ldp	x28, x27, [sp, #0x120]
00000000000a2b94	add	sp, sp, #0x180
00000000000a2b98	ret
00000000000a2b9c	mov	x0, x20
00000000000a2ba0	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
00000000000a2ba4	b	0xa2bc8
00000000000a2ba8	mov	x0, x20
00000000000a2bac	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
00000000000a2bb0	b	0xa2bc8
00000000000a2bb4	mov	x0, x20
00000000000a2bb8	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
00000000000a2bbc	b	0xa2bc8
00000000000a2bc0	mov	x0, x20
00000000000a2bc4	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
00000000000a2bc8	brk	#0x1
; ... (truncated 21 instructions)
```

### `MDLSketchCountedPoints::Offset(double, double)`

- **符号原名**：`__ZN22MDLSketchCountedPoints6OffsetEdd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
00000000000a3bfc	ldp	x8, x9, [x0, #0x30]
00000000000a3c00	subs	x10, x9, x8
00000000000a3c04	b.eq	0xa3c3c
00000000000a3c08	mov	x9, #0x0
00000000000a3c0c	asr	x10, x10, #2
00000000000a3c10	mov.d	v0[1], v1[0]
00000000000a3c14	ldr	d1, [x8]
00000000000a3c18	sshll.2d	v1, v1, #0x0
00000000000a3c1c	scvtf.2d	v1, v1
00000000000a3c20	fadd.2d	v1, v0, v1
00000000000a3c24	fcvtzs.2d	v1, v1
00000000000a3c28	xtn.2s	v1, v1
00000000000a3c2c	str	d1, [x8], #0x8
00000000000a3c30	add	x9, x9, #0x2
00000000000a3c34	cmp	x10, x9
00000000000a3c38	b.hi	0xa3c14
00000000000a3c3c	ret
```

### `MDLSketchCountedPoints::~MDLSketchCountedPoints()`

- **符号原名**：`__ZN22MDLSketchCountedPointsD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
0000000000759300	stp	x20, x19, [sp, #-0x20]!
0000000000759304	stp	x29, x30, [sp, #0x10]
0000000000759308	add	x29, sp, #0x10
000000000075930c	mov	x19, x0
0000000000759310	adrp	x8, 638 ; 0x9d7000
0000000000759314	add	x8, x8, #0x9b8
0000000000759318	str	x8, [x0]
000000000075931c	ldr	x0, [x0, #0x30]
0000000000759320	cbz	x0, 0x75932c
0000000000759324	str	x0, [x19, #0x38]
0000000000759328	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075932c	mov	x0, x19
0000000000759330	bl	__ZN12MDLSketchObjD2Ev
0000000000759334	ldp	x29, x30, [sp, #0x10]
0000000000759338	ldp	x20, x19, [sp], #0x20
000000000075933c	b	0x889280 ; symbol stub for: __ZdlPv
```

### `MDLSketchCountedPoints::~MDLSketchCountedPoints()`

- **符号原名**：`__ZN22MDLSketchCountedPointsD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
00000000007592c4	stp	x20, x19, [sp, #-0x20]!
00000000007592c8	stp	x29, x30, [sp, #0x10]
00000000007592cc	add	x29, sp, #0x10
00000000007592d0	mov	x19, x0
00000000007592d4	adrp	x8, 638 ; 0x9d7000
00000000007592d8	add	x8, x8, #0x9b8
00000000007592dc	str	x8, [x0]
00000000007592e0	ldr	x0, [x0, #0x30]
00000000007592e4	cbz	x0, 0x7592f0
00000000007592e8	str	x0, [x19, #0x38]
00000000007592ec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007592f0	mov	x0, x19
00000000007592f4	ldp	x29, x30, [sp, #0x10]
00000000007592f8	ldp	x20, x19, [sp], #0x20
00000000007592fc	b	__ZN12MDLSketchObjD2Ev
```


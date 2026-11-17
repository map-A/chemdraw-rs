# 类反汇编规范：`InternalErrorException`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `InternalErrorException::InternalErrorException(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int)` | 160 | Complex |
| `InternalErrorException::InternalErrorException(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int)` | 1 | Trivial/Inline |
| `InternalErrorException::~InternalErrorException()` | 15 | Medium |
| `InternalErrorException::~InternalErrorException()` | 1 | Trivial/Inline |
| `InternalErrorException::~InternalErrorException()` | 5 | Medium |
| `InternalErrorException::what() const` | 7 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `InternalErrorException::InternalErrorException(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int)`

- **符号原名**：`__ZN22InternalErrorExceptionC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：160 行

```asm
0000000000134f00	sub	sp, sp, #0xe0
0000000000134f04	stp	x24, x23, [sp, #0xa0]
0000000000134f08	stp	x22, x21, [sp, #0xb0]
0000000000134f0c	stp	x20, x19, [sp, #0xc0]
0000000000134f10	stp	x29, x30, [sp, #0xd0]
0000000000134f14	add	x29, sp, #0xd0
0000000000134f18	mov	x20, x3
0000000000134f1c	mov	x21, x2
0000000000134f20	mov	x19, x0
0000000000134f24	adrp	x8, 2160 ; 0x9a4000
0000000000134f28	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000134f2c	ldr	x8, [x8]
0000000000134f30	stur	x8, [x29, #-0x38]
0000000000134f34	adrp	x8, 2189 ; 0x9c1000
0000000000134f38	add	x8, x8, #0x30
0000000000134f3c	str	x8, [x0]
0000000000134f40	mov	x22, x0
0000000000134f44	str	xzr, [x22, #0x8]!
0000000000134f48	stp	xzr, xzr, [x0, #0x10]
0000000000134f4c	adrp	x0, 2022 ; 0x91a000
0000000000134f50	add	x0, x0, #0x808 ; literal pool for: "An internal error occurred\015Assertion \""
0000000000134f54	add	x8, sp, #0x18
0000000000134f58	bl	0x8891e4 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
0000000000134f5c	adrp	x1, 2022 ; 0x91a000
0000000000134f60	add	x1, x1, #0x82f ; literal pool for: "\" failed in "
0000000000134f64	add	x0, sp, #0x18
0000000000134f68	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000134f6c	ldr	q0, [x0]
0000000000134f70	ldr	x8, [x0, #0x10]
0000000000134f74	str	x8, [sp, #0x40]
0000000000134f78	str	q0, [sp, #0x30]
0000000000134f7c	stp	xzr, xzr, [x0, #0x8]
0000000000134f80	str	xzr, [x0]
0000000000134f84	ldrb	w8, [x21, #0x17]
0000000000134f88	sxtb	w9, w8
0000000000134f8c	ldp	x10, x11, [x21]
0000000000134f90	cmp	w9, #0x0
0000000000134f94	csel	x1, x10, x21, lt
0000000000134f98	csel	x2, x11, x8, lt
0000000000134f9c	add	x0, sp, #0x30
0000000000134fa0	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000134fa4	ldr	q0, [x0]
0000000000134fa8	ldr	x8, [x0, #0x10]
0000000000134fac	str	x8, [sp, #0x60]
0000000000134fb0	str	q0, [sp, #0x50]
0000000000134fb4	stp	xzr, xzr, [x0, #0x8]
0000000000134fb8	str	xzr, [x0]
0000000000134fbc	adrp	x1, 2022 ; 0x91a000
0000000000134fc0	add	x1, x1, #0x83c ; literal pool for: " line "
0000000000134fc4	add	x0, sp, #0x50
0000000000134fc8	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000134fcc	ldr	q0, [x0]
0000000000134fd0	ldr	x8, [x0, #0x10]
0000000000134fd4	stur	x8, [x29, #-0x50]
0000000000134fd8	stur	q0, [x29, #-0x60]
0000000000134fdc	stp	xzr, xzr, [x0, #0x8]
0000000000134fe0	str	xzr, [x0]
0000000000134fe4	mov	x21, sp
0000000000134fe8	mov	x8, sp
0000000000134fec	mov	x0, x20
0000000000134ff0	mov	x1, #0x0
0000000000134ff4	bl	__ZN2cs8NumToStrEiPKc
0000000000134ff8	ldrb	w8, [sp, #0x17]
0000000000134ffc	sxtb	w9, w8
0000000000135000	ldp	x10, x11, [sp]
0000000000135004	cmp	w9, #0x0
0000000000135008	csel	x1, x10, x21, lt
000000000013500c	csel	x2, x11, x8, lt
0000000000135010	sub	x0, x29, #0x60
0000000000135014	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000135018	sub	x20, x29, #0x48
000000000013501c	ldp	x21, x8, [x0]
0000000000135020	stur	x8, [x29, #-0x48]
0000000000135024	ldur	x8, [x0, #0xf]
0000000000135028	stur	x8, [x20, #0x7]
000000000013502c	ldrb	w23, [x0, #0x17]
0000000000135030	stp	xzr, xzr, [x0, #0x8]
0000000000135034	str	xzr, [x0]
0000000000135038	ldrsb	w8, [x19, #0x1f]
000000000013503c	tbz	w8, #0x1f, 0x135048
0000000000135040	ldr	x0, [x22]
0000000000135044	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000135048	ldur	x8, [x29, #-0x48]
000000000013504c	stp	x21, x8, [x19, #0x8]
0000000000135050	ldur	x8, [x20, #0x7]
0000000000135054	stur	x8, [x19, #0x17]
0000000000135058	strb	w23, [x19, #0x1f]
000000000013505c	ldrsb	w8, [sp, #0x17]
0000000000135060	tbz	w8, #0x1f, 0x13506c
0000000000135064	ldr	x0, [sp]
0000000000135068	bl	0x889280 ; symbol stub for: __ZdlPv
000000000013506c	ldursb	w8, [x29, #-0x49]
0000000000135070	tbz	w8, #0x1f, 0x13507c
0000000000135074	ldur	x0, [x29, #-0x60]
0000000000135078	bl	0x889280 ; symbol stub for: __ZdlPv
000000000013507c	ldrsb	w8, [sp, #0x67]
0000000000135080	tbz	w8, #0x1f, 0x13508c
0000000000135084	ldr	x0, [sp, #0x50]
0000000000135088	bl	0x889280 ; symbol stub for: __ZdlPv
000000000013508c	ldrsb	w8, [sp, #0x47]
0000000000135090	tbz	w8, #0x1f, 0x13509c
0000000000135094	ldr	x0, [sp, #0x30]
0000000000135098	bl	0x889280 ; symbol stub for: __ZdlPv
000000000013509c	ldrsb	w8, [sp, #0x2f]
00000000001350a0	tbz	w8, #0x1f, 0x1350ac
00000000001350a4	ldr	x0, [sp, #0x18]
00000000001350a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001350ac	ldur	x8, [x29, #-0x38]
00000000001350b0	adrp	x9, 2159 ; 0x9a4000
00000000001350b4	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000001350b8	ldr	x9, [x9]
00000000001350bc	cmp	x9, x8
00000000001350c0	b.ne	0x1350e0
00000000001350c4	mov	x0, x19
00000000001350c8	ldp	x29, x30, [sp, #0xd0]
00000000001350cc	ldp	x20, x19, [sp, #0xc0]
00000000001350d0	ldp	x22, x21, [sp, #0xb0]
00000000001350d4	ldp	x24, x23, [sp, #0xa0]
00000000001350d8	add	sp, sp, #0xe0
00000000001350dc	ret
00000000001350e0	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
00000000001350e4	mov	x20, x0
00000000001350e8	ldrsb	w8, [sp, #0x17]
00000000001350ec	tbz	w8, #0x1f, 0x135100
00000000001350f0	ldr	x0, [sp]
00000000001350f4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001350f8	b	0x135100
00000000001350fc	mov	x20, x0
0000000000135100	ldursb	w8, [x29, #-0x49]
0000000000135104	tbz	w8, #0x1f, 0x135118
0000000000135108	ldur	x0, [x29, #-0x60]
000000000013510c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000135110	b	0x135118
0000000000135114	mov	x20, x0
0000000000135118	ldrsb	w8, [sp, #0x67]
000000000013511c	tbz	w8, #0x1f, 0x135130
0000000000135120	ldr	x0, [sp, #0x50]
0000000000135124	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000135128	b	0x135130
000000000013512c	mov	x20, x0
0000000000135130	ldrsb	w8, [sp, #0x47]
0000000000135134	tbz	w8, #0x1f, 0x135148
0000000000135138	ldr	x0, [sp, #0x30]
000000000013513c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000135140	b	0x135148
0000000000135144	mov	x20, x0
0000000000135148	ldrsb	w8, [sp, #0x2f]
000000000013514c	tbz	w8, #0x1f, 0x135160
0000000000135150	ldr	x0, [sp, #0x18]
0000000000135154	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000135158	b	0x135160
000000000013515c	mov	x20, x0
0000000000135160	ldrsb	w8, [x19, #0x1f]
0000000000135164	tbz	w8, #0x1f, 0x135170
0000000000135168	ldr	x0, [x22]
000000000013516c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000135170	mov	x0, x19
0000000000135174	bl	0x889244 ; symbol stub for: __ZNSt9exceptionD2Ev
0000000000135178	mov	x0, x20
000000000013517c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `InternalErrorException::~InternalErrorException()`

- **符号原名**：`__ZN22InternalErrorExceptionD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
0000000000135184	stp	x20, x19, [sp, #-0x20]!
0000000000135188	stp	x29, x30, [sp, #0x10]
000000000013518c	add	x29, sp, #0x10
0000000000135190	mov	x19, x0
0000000000135194	adrp	x8, 2188 ; 0x9c1000
0000000000135198	add	x8, x8, #0x30
000000000013519c	str	x8, [x0]
00000000001351a0	ldrsb	w8, [x0, #0x1f]
00000000001351a4	tbz	w8, #0x1f, 0x1351b0
00000000001351a8	ldr	x0, [x19, #0x8]
00000000001351ac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001351b0	mov	x0, x19
00000000001351b4	ldp	x29, x30, [sp, #0x10]
00000000001351b8	ldp	x20, x19, [sp], #0x20
00000000001351bc	b	0x889244 ; symbol stub for: __ZNSt9exceptionD2Ev
```

### `InternalErrorException::what() const`

- **符号原名**：`__ZNK22InternalErrorException4whatEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
00000000001351d8	mov	x8, x0
00000000001351dc	add	x0, x0, #0x8
00000000001351e0	ldrsb	w8, [x8, #0x1f]
00000000001351e4	tbnz	w8, #0x1f, 0x1351ec
00000000001351e8	ret
00000000001351ec	ldr	x0, [x0]
00000000001351f0	ret
```

### `InternalErrorException::~InternalErrorException()`

- **符号原名**：`__ZN22InternalErrorExceptionD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000001351c4	stp	x29, x30, [sp, #-0x10]!
00000000001351c8	mov	x29, sp
00000000001351cc	bl	__ZN22InternalErrorExceptionD2Ev
00000000001351d0	ldp	x29, x30, [sp], #0x10
00000000001351d4	b	0x889280 ; symbol stub for: __ZdlPv
```


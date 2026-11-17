# 类反汇编规范：`ccErr2`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：9

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccErr2::SetError(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 34 | Complex |
| `ccErr2::ccErr2(ccErr2 const&)` | 66 | Complex |
| `ccErr2::ccErr2(ccErr2 const&)` | 1 | Trivial/Inline |
| `ccErr2::ccErr2(ccErr*)` | 44 | Complex |
| `ccErr2::ccErr2(ccErr*)` | 1 | Trivial/Inline |
| `ccErr2::~ccErr2()` | 16 | Medium |
| `ccErr2::~ccErr2()` | 16 | Medium |
| `ccErr2::~ccErr2()` | 17 | Medium |
| `ccErr2::what() const` | 22 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccErr2::ccErr2(ccErr2 const&)`

- **符号原名**：`__ZN6ccErr2C2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：66 行

```asm
0000000000314748	sub	sp, sp, #0x50
000000000031474c	stp	x22, x21, [sp, #0x20]
0000000000314750	stp	x20, x19, [sp, #0x30]
0000000000314754	stp	x29, x30, [sp, #0x40]
0000000000314758	add	x29, sp, #0x40
000000000031475c	mov	x20, x1
0000000000314760	mov	x19, x0
0000000000314764	ldr	x8, [x1, #0x10]
0000000000314768	cbz	x8, 0x314788
000000000031476c	ldrsb	w9, [x8, #0x2f]
0000000000314770	tbnz	w9, #0x1f, 0x31479c
0000000000314774	ldr	q0, [x8, #0x18]!
0000000000314778	str	q0, [sp]
000000000031477c	ldr	x8, [x8, #0x10]
0000000000314780	str	x8, [sp, #0x10]
0000000000314784	b	0x3147a8
0000000000314788	adrp	x1, 1551 ; 0x923000
000000000031478c	add	x1, x1, #0xbdc ; literal pool for: "(Unknown error)"
0000000000314790	mov	x0, sp
0000000000314794	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000314798	b	0x3147a8
000000000031479c	ldp	x1, x2, [x8, #0x18]
00000000003147a0	mov	x0, sp
00000000003147a4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003147a8	mov	x1, sp
00000000003147ac	mov	x0, x19
00000000003147b0	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003147b4	ldrsb	w8, [sp, #0x17]
00000000003147b8	tbz	w8, #0x1f, 0x3147c4
00000000003147bc	ldr	x0, [sp]
00000000003147c0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003147c4	adrp	x8, 1713 ; 0x9c5000
00000000003147c8	add	x8, x8, #0xf98
00000000003147cc	str	x8, [x19]
00000000003147d0	ldr	x21, [x20, #0x10]
00000000003147d4	cbz	x21, 0x3147f0
00000000003147d8	mov	w0, #0x60
00000000003147dc	bl	0x889298 ; symbol stub for: __Znwm
00000000003147e0	mov	x20, x0
00000000003147e4	mov	x1, x21
00000000003147e8	bl	__ZN5ccErrC2ERKS_
00000000003147ec	b	0x3147f4
00000000003147f0	mov	x20, #0x0
00000000003147f4	str	x20, [x19, #0x10]
00000000003147f8	mov	x0, x19
00000000003147fc	ldp	x29, x30, [sp, #0x40]
0000000000314800	ldp	x20, x19, [sp, #0x30]
0000000000314804	ldp	x22, x21, [sp, #0x20]
0000000000314808	add	sp, sp, #0x50
000000000031480c	ret
0000000000314810	mov	x8, x20
0000000000314814	mov	x20, x0
0000000000314818	mov	x0, x8
000000000031481c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000314820	b	0x314828
0000000000314824	mov	x20, x0
0000000000314828	mov	x0, x19
000000000031482c	bl	0x888c80 ; symbol stub for: __ZNSt13runtime_errorD2Ev
0000000000314830	b	0x314848
0000000000314834	mov	x20, x0
0000000000314838	ldrsb	w8, [sp, #0x17]
000000000031483c	tbz	w8, #0x1f, 0x314848
0000000000314840	ldr	x0, [sp]
0000000000314844	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000314848	mov	x0, x20
000000000031484c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccErr2::ccErr2(ccErr*)`

- **符号原名**：`__ZN6ccErr2C2EP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
0000000000314854	sub	sp, sp, #0x40
0000000000314858	stp	x20, x19, [sp, #0x20]
000000000031485c	stp	x29, x30, [sp, #0x30]
0000000000314860	add	x29, sp, #0x30
0000000000314864	mov	x20, x1
0000000000314868	mov	x19, x0
000000000031486c	cbz	x1, 0x314890
0000000000314870	ldrsb	w8, [x20, #0x2f]
0000000000314874	tbnz	w8, #0x1f, 0x31489c
0000000000314878	add	x8, x20, #0x18
000000000031487c	ldr	q0, [x8]
0000000000314880	str	q0, [sp]
0000000000314884	ldr	x8, [x8, #0x10]
0000000000314888	str	x8, [sp, #0x10]
000000000031488c	b	0x3148a8
0000000000314890	stp	xzr, xzr, [sp]
0000000000314894	str	xzr, [sp, #0x10]
0000000000314898	b	0x3148a8
000000000031489c	ldp	x1, x2, [x20, #0x18]
00000000003148a0	mov	x0, sp
00000000003148a4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003148a8	mov	x1, sp
00000000003148ac	mov	x0, x19
00000000003148b0	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003148b4	ldrsb	w8, [sp, #0x17]
00000000003148b8	tbz	w8, #0x1f, 0x3148c4
00000000003148bc	ldr	x0, [sp]
00000000003148c0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003148c4	adrp	x8, 1713 ; 0x9c5000
00000000003148c8	add	x8, x8, #0xf98
00000000003148cc	str	x8, [x19]
00000000003148d0	str	x20, [x19, #0x10]
00000000003148d4	mov	x0, x19
00000000003148d8	ldp	x29, x30, [sp, #0x30]
00000000003148dc	ldp	x20, x19, [sp, #0x20]
00000000003148e0	add	sp, sp, #0x40
00000000003148e4	ret
00000000003148e8	mov	x19, x0
00000000003148ec	ldrsb	w8, [sp, #0x17]
00000000003148f0	tbz	w8, #0x1f, 0x3148fc
00000000003148f4	ldr	x0, [sp]
00000000003148f8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003148fc	mov	x0, x19
0000000000314900	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccErr2::SetError(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN6ccErr28SetErrorERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：34 行

```asm
0000000000025d1c	sub	sp, sp, #0x40
0000000000025d20	stp	x22, x21, [sp, #0x10]
0000000000025d24	stp	x20, x19, [sp, #0x20]
0000000000025d28	stp	x29, x30, [sp, #0x30]
0000000000025d2c	add	x29, sp, #0x30
0000000000025d30	mov	x20, x1
0000000000025d34	mov	x19, x0
0000000000025d38	ldr	x0, [x0, #0x10]
0000000000025d3c	cbz	x0, 0x25d4c
0000000000025d40	ldr	x8, [x0]
0000000000025d44	ldr	x8, [x8, #0x8]
0000000000025d48	blr	x8
0000000000025d4c	mov	w0, #0x60
0000000000025d50	bl	0x889298 ; symbol stub for: __Znwm
0000000000025d54	mov	x21, x0
0000000000025d58	ldrsb	w8, [x20, #0x17]
0000000000025d5c	ldr	x9, [x20]
0000000000025d60	cmp	w8, #0x0
0000000000025d64	csel	x8, x9, x20, lt
0000000000025d68	str	x8, [sp]
0000000000025d6c	adrp	x1, 2288 ; 0x915000
0000000000025d70	add	x1, x1, #0xdd5 ; literal pool for: "%s"
0000000000025d74	bl	__ZN5ccErrC1EPKcz
0000000000025d78	str	x21, [x19, #0x10]
0000000000025d7c	ldp	x29, x30, [sp, #0x30]
0000000000025d80	ldp	x20, x19, [sp, #0x20]
0000000000025d84	ldp	x22, x21, [sp, #0x10]
0000000000025d88	add	sp, sp, #0x40
0000000000025d8c	ret
0000000000025d90	mov	x19, x0
0000000000025d94	mov	x0, x21
0000000000025d98	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000025d9c	mov	x0, x19
0000000000025da0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccErr2::what() const`

- **符号原名**：`__ZNK6ccErr24whatEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
0000000000314b80	ldr	x10, [x0, #0x10]
0000000000314b84	cbz	x10, 0x314bb0
0000000000314b88	mov	x9, #0x0
0000000000314b8c	mov	x8, x10
0000000000314b90	ldr	w10, [x10, #0x58]
0000000000314b94	cmp	w10, #0x1
0000000000314b98	b.eq	0x314bc0
0000000000314b9c	cmp	w10, #0x0
0000000000314ba0	csel	x9, x8, x9, eq
0000000000314ba4	ldr	x10, [x8, #0x50]
0000000000314ba8	cbnz	x10, 0x314b8c
0000000000314bac	b	0x314bb8
0000000000314bb0	mov	x8, #0x0
0000000000314bb4	mov	x9, #0x0
0000000000314bb8	cmp	x9, #0x0
0000000000314bbc	csel	x8, x8, x9, eq
0000000000314bc0	add	x0, x8, #0x18
0000000000314bc4	ldrsb	w8, [x8, #0x2f]
0000000000314bc8	tbnz	w8, #0x1f, 0x314bd0
0000000000314bcc	ret
0000000000314bd0	ldr	x0, [x0]
0000000000314bd4	ret
```

### `ccErr2::~ccErr2()`

- **符号原名**：`__ZN6ccErr2D0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
0000000000314988	stp	x20, x19, [sp, #-0x20]!
000000000031498c	stp	x29, x30, [sp, #0x10]
0000000000314990	add	x29, sp, #0x10
0000000000314994	mov	x19, x0
0000000000314998	adrp	x8, 1713 ; 0x9c5000
000000000031499c	add	x8, x8, #0xf98
00000000003149a0	str	x8, [x0]
00000000003149a4	ldr	x0, [x0, #0x10]
00000000003149a8	cbz	x0, 0x3149b8
00000000003149ac	ldr	x8, [x0]
00000000003149b0	ldr	x8, [x8, #0x8]
00000000003149b4	blr	x8
00000000003149b8	mov	x0, x19
00000000003149bc	bl	0x888c80 ; symbol stub for: __ZNSt13runtime_errorD2Ev
00000000003149c0	ldp	x29, x30, [sp, #0x10]
00000000003149c4	ldp	x20, x19, [sp], #0x20
00000000003149c8	b	0x889280 ; symbol stub for: __ZdlPv
```

### `ccErr2::~ccErr2()`

- **符号原名**：`__ZN6ccErr2D2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
0000000000314908	stp	x20, x19, [sp, #-0x20]!
000000000031490c	stp	x29, x30, [sp, #0x10]
0000000000314910	add	x29, sp, #0x10
0000000000314914	mov	x19, x0
0000000000314918	adrp	x8, 1713 ; 0x9c5000
000000000031491c	add	x8, x8, #0xf98
0000000000314920	str	x8, [x0]
0000000000314924	ldr	x0, [x0, #0x10]
0000000000314928	cbz	x0, 0x314938
000000000031492c	ldr	x8, [x0]
0000000000314930	ldr	x8, [x8, #0x8]
0000000000314934	blr	x8
0000000000314938	mov	x0, x19
000000000031493c	ldp	x29, x30, [sp, #0x10]
0000000000314940	ldp	x20, x19, [sp], #0x20
0000000000314944	b	0x888c80 ; symbol stub for: __ZNSt13runtime_errorD2Ev
```

### `ccErr2::~ccErr2()`

- **符号原名**：`__ZN6ccErr2D1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
0000000000314948	stp	x20, x19, [sp, #-0x20]!
000000000031494c	stp	x29, x30, [sp, #0x10]
0000000000314950	add	x29, sp, #0x10
0000000000314954	mov	x19, x0
0000000000314958	adrp	x8, 1713 ; 0x9c5000
000000000031495c	add	x8, x8, #0xf98
0000000000314960	str	x8, [x0]
0000000000314964	ldr	x0, [x0, #0x10]
0000000000314968	cbz	x0, 0x314978
000000000031496c	ldr	x8, [x0]
0000000000314970	ldr	x8, [x8, #0x8]
0000000000314974	blr	x8
0000000000314978	mov	x0, x19
000000000031497c	ldp	x29, x30, [sp, #0x10]
0000000000314980	ldp	x20, x19, [sp], #0x20
0000000000314984	b	0x888c80 ; symbol stub for: __ZNSt13runtime_errorD2Ev
```


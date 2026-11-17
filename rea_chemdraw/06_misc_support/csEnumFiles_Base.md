# 类反汇编规范：`csEnumFiles_Base`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `csEnumFiles_Base::Initialize(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned int, unsigned int, unsigned int)` | 143 | Complex |
| `csEnumFiles_Base::Next_Common(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 46 | Complex |
| `csEnumFiles_Base::~csEnumFiles_Base()` | 28 | Medium |
| `csEnumFiles_Base::~csEnumFiles_Base()` | 1 | Trivial/Inline |
| `csEnumFiles_Base::~csEnumFiles_Base()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `csEnumFiles_Base::Initialize(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned int, unsigned int, unsigned int)`

- **符号原名**：`__ZN16csEnumFiles_Base10InitializeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEjjj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：143 行

```asm
00000000002f34d4	stp	x22, x21, [sp, #-0x30]!
00000000002f34d8	stp	x20, x19, [sp, #0x10]
00000000002f34dc	stp	x29, x30, [sp, #0x20]
00000000002f34e0	add	x29, sp, #0x20
00000000002f34e4	mov	w9, #0x1450
00000000002f34e8	adrp	x16, 1713 ; 0x9a4000
00000000002f34ec	ldr	x16, [x16, #0xb50] ; literal pool symbol address: ___chkstk_darwin
00000000002f34f0	blr	x16
00000000002f34f4	sub	sp, sp, #0x1, lsl #12
00000000002f34f8	sub	sp, sp, #0x450
00000000002f34fc	mov	x19, x0
00000000002f3500	adrp	x8, 1713 ; 0x9a4000
00000000002f3504	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000002f3508	ldr	x8, [x8]
00000000002f350c	stur	x8, [x29, #-0x28]
00000000002f3510	ubfx	w8, w2, #1, #1
00000000002f3514	strb	w8, [x0, #0x8]
00000000002f3518	and	w8, w2, #0x1
00000000002f351c	strb	w8, [x0, #0x9]
00000000002f3520	ubfx	w8, w2, #2, #1
00000000002f3524	strb	w8, [x0, #0xa]
00000000002f3528	str	xzr, [x0, #0x78]
00000000002f352c	bic	w8, w4, w3
00000000002f3530	stp	w3, w8, [x0, #0xc]
00000000002f3534	adrp	x8, 1714 ; 0x9a5000
00000000002f3538	add	x8, x8, #0xc00
00000000002f353c	add	x8, x8, #0x10
00000000002f3540	str	x8, [sp, #0x38]
00000000002f3544	add	x8, sp, #0x38
00000000002f3548	add	x0, x8, #0x8
00000000002f354c	ldrsb	w9, [x1, #0x17]
00000000002f3550	ldr	x10, [x1]
00000000002f3554	cmp	w9, #0x0
00000000002f3558	csel	x1, x10, x1, lt
00000000002f355c	mov	w9, #0x1
00000000002f3560	strh	w9, [sp, #0x40]
00000000002f3564	mov	w9, #0x1009
00000000002f3568	strb	wzr, [x8, x9]
00000000002f356c	strb	wzr, [sp, #0xc41]
00000000002f3570	strb	wzr, [sp, #0x841]
00000000002f3574	strb	wzr, [sp, #0x441]
00000000002f3578	bl	__ZN7DosPath4PathEPKc
00000000002f357c	add	x8, sp, #0x20
00000000002f3580	add	x0, sp, #0x38
00000000002f3584	bl	__ZNK8Filename3DirEv
00000000002f3588	add	x20, x19, #0x18
00000000002f358c	ldrsb	w8, [x19, #0x2f]
00000000002f3590	tbz	w8, #0x1f, 0x2f359c
00000000002f3594	ldr	x0, [x20]
00000000002f3598	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f359c	ldr	q0, [sp, #0x20]
00000000002f35a0	str	q0, [x20]
00000000002f35a4	ldr	x8, [sp, #0x30]
00000000002f35a8	str	x8, [x20, #0x10]
00000000002f35ac	add	x8, sp, #0x20
00000000002f35b0	add	x0, sp, #0x38
00000000002f35b4	bl	__ZNK8Filename5NameXEv
00000000002f35b8	add	x20, x19, #0x30
00000000002f35bc	ldrsb	w8, [x19, #0x47]
00000000002f35c0	tbz	w8, #0x1f, 0x2f35cc
00000000002f35c4	ldr	x0, [x20]
00000000002f35c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f35cc	ldr	q0, [sp, #0x20]
00000000002f35d0	str	q0, [x20]
00000000002f35d4	ldr	x8, [sp, #0x30]
00000000002f35d8	str	x8, [x20, #0x10]
00000000002f35dc	ldrsb	w8, [x19, #0x47]
00000000002f35e0	tbnz	w8, #0x1f, 0x2f36c8
00000000002f35e4	and	x8, x8, #0xff
00000000002f35e8	cbnz	x8, 0x2f35fc
00000000002f35ec	adrp	x1, 1574 ; 0x919000
00000000002f35f0	add	x1, x1, #0x582 ; literal pool for: "*"
00000000002f35f4	mov	x0, x20
00000000002f35f8	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000002f35fc	ldrb	w8, [x19, #0x8]
00000000002f3600	cbz	w8, 0x2f3698
00000000002f3604	strb	wzr, [x19, #0x8]
00000000002f3608	stp	xzr, xzr, [sp, #0x20]
00000000002f360c	add	x20, x19, #0x60
00000000002f3610	add	x21, sp, #0x8
00000000002f3614	str	xzr, [sp, #0x30]
00000000002f3618	ldr	x8, [x19]
00000000002f361c	ldr	x8, [x8, #0x10]
00000000002f3620	add	x1, sp, #0x20
00000000002f3624	mov	x0, x19
00000000002f3628	blr	x8
00000000002f362c	cbz	w0, 0x2f3680
00000000002f3630	add	x8, sp, #0x8
00000000002f3634	add	x0, sp, #0x20
00000000002f3638	mov	w1, #0x3f
00000000002f363c	bl	__ZNSt3__1plB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EERKS9_S6_
00000000002f3640	ldrb	w8, [sp, #0x1f]
00000000002f3644	sxtb	w9, w8
00000000002f3648	ldp	x10, x11, [sp, #0x8]
00000000002f364c	cmp	w9, #0x0
00000000002f3650	csel	x1, x10, x21, lt
00000000002f3654	csel	x2, x11, x8, lt
00000000002f3658	mov	x0, x20
00000000002f365c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000002f3660	ldrsb	w8, [sp, #0x1f]
00000000002f3664	tbz	w8, #0x1f, 0x2f3670
00000000002f3668	ldr	x0, [sp, #0x8]
00000000002f366c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f3670	ldr	w8, [x19, #0x7c]
00000000002f3674	add	w8, w8, #0x1
00000000002f3678	str	w8, [x19, #0x7c]
00000000002f367c	b	0x2f3618
00000000002f3680	mov	w8, #0x1
00000000002f3684	strb	w8, [x19, #0x8]
00000000002f3688	ldrsb	w8, [sp, #0x37]
00000000002f368c	tbz	w8, #0x1f, 0x2f3698
00000000002f3690	ldr	x0, [sp, #0x20]
00000000002f3694	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f3698	ldur	x8, [x29, #-0x28]
00000000002f369c	adrp	x9, 1713 ; 0x9a4000
00000000002f36a0	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000002f36a4	ldr	x9, [x9]
00000000002f36a8	cmp	x9, x8
00000000002f36ac	b.ne	0x2f36d4
00000000002f36b0	add	sp, sp, #0x1, lsl #12
00000000002f36b4	add	sp, sp, #0x450
00000000002f36b8	ldp	x29, x30, [sp, #0x20]
00000000002f36bc	ldp	x20, x19, [sp, #0x10]
00000000002f36c0	ldp	x22, x21, [sp], #0x30
00000000002f36c4	ret
00000000002f36c8	ldr	x8, [x19, #0x38]
00000000002f36cc	cbnz	x8, 0x2f35fc
00000000002f36d0	b	0x2f35ec
00000000002f36d4	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
00000000002f36d8	mov	x19, x0
00000000002f36dc	ldrsb	w8, [sp, #0x1f]
00000000002f36e0	tbz	w8, #0x1f, 0x2f36f8
00000000002f36e4	ldr	x0, [sp, #0x8]
00000000002f36e8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f36ec	b	0x2f36f8
00000000002f36f0	b	0x2f36f4
00000000002f36f4	mov	x19, x0
00000000002f36f8	ldrsb	w8, [sp, #0x37]
00000000002f36fc	tbz	w8, #0x1f, 0x2f3708
00000000002f3700	ldr	x0, [sp, #0x20]
00000000002f3704	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f3708	mov	x0, x19
00000000002f370c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csEnumFiles_Base::Next_Common(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)`

- **符号原名**：`__ZN16csEnumFiles_Base11Next_CommonERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：46 行

```asm
00000000002f38b4	sub	sp, sp, #0x60
00000000002f38b8	stp	x24, x23, [sp, #0x20]
00000000002f38bc	stp	x22, x21, [sp, #0x30]
00000000002f38c0	stp	x20, x19, [sp, #0x40]
00000000002f38c4	stp	x29, x30, [sp, #0x50]
00000000002f38c8	add	x29, sp, #0x50
00000000002f38cc	mov	x21, x1
00000000002f38d0	mov	x20, x0
00000000002f38d4	ldrsw	x19, [x0, #0x78]
00000000002f38d8	ldrsb	w8, [x0, #0x77]
00000000002f38dc	tbnz	w8, #0x1f, 0x2f38e8
00000000002f38e0	and	x24, x8, #0xff
00000000002f38e4	b	0x2f38ec
00000000002f38e8	ldr	x24, [x20, #0x68]
00000000002f38ec	cmp	w19, w24
00000000002f38f0	b.ge	0x2f394c
00000000002f38f4	add	x23, x20, #0x60
00000000002f38f8	mov	x0, x23
00000000002f38fc	mov	w1, #0x3f
00000000002f3900	mov	x2, x19
00000000002f3904	bl	0x888b3c ; symbol stub for: __ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE4findEcm
00000000002f3908	mov	x22, x0
00000000002f390c	ldrsw	x2, [x20, #0x78]
00000000002f3910	sub	x3, x0, x2
00000000002f3914	mov	x0, sp
00000000002f3918	add	x4, sp, #0x18
00000000002f391c	mov	x1, x23
00000000002f3920	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000002f3924	ldrsb	w8, [x21, #0x17]
00000000002f3928	tbz	w8, #0x1f, 0x2f3934
00000000002f392c	ldr	x0, [x21]
00000000002f3930	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f3934	ldr	q0, [sp]
00000000002f3938	str	q0, [x21]
00000000002f393c	ldr	x8, [sp, #0x10]
00000000002f3940	str	x8, [x21, #0x10]
00000000002f3944	add	w8, w22, #0x1
00000000002f3948	str	w8, [x20, #0x78]
00000000002f394c	cmp	w19, w24
00000000002f3950	cset	w0, lt
00000000002f3954	ldp	x29, x30, [sp, #0x50]
00000000002f3958	ldp	x20, x19, [sp, #0x40]
00000000002f395c	ldp	x22, x21, [sp, #0x30]
00000000002f3960	ldp	x24, x23, [sp, #0x20]
00000000002f3964	add	sp, sp, #0x60
00000000002f3968	ret
```

### `csEnumFiles_Base::~csEnumFiles_Base()`

- **符号原名**：`__ZN16csEnumFiles_BaseD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
00000000002f3f84	stp	x20, x19, [sp, #-0x20]!
00000000002f3f88	stp	x29, x30, [sp, #0x10]
00000000002f3f8c	add	x29, sp, #0x10
00000000002f3f90	mov	x19, x0
00000000002f3f94	adrp	x8, 1746 ; 0x9c5000
00000000002f3f98	add	x8, x8, #0x998
00000000002f3f9c	add	x8, x8, #0x10
00000000002f3fa0	str	x8, [x0]
00000000002f3fa4	ldrsb	w8, [x0, #0x77]
00000000002f3fa8	tbz	w8, #0x1f, 0x2f3fb4
00000000002f3fac	ldr	x0, [x19, #0x60]
00000000002f3fb0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f3fb4	ldrsb	w8, [x19, #0x5f]
00000000002f3fb8	tbz	w8, #0x1f, 0x2f3fc4
00000000002f3fbc	ldr	x0, [x19, #0x48]
00000000002f3fc0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f3fc4	ldrsb	w8, [x19, #0x47]
00000000002f3fc8	tbz	w8, #0x1f, 0x2f3fd4
00000000002f3fcc	ldr	x0, [x19, #0x30]
00000000002f3fd0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f3fd4	ldrsb	w8, [x19, #0x2f]
00000000002f3fd8	tbz	w8, #0x1f, 0x2f3fe4
00000000002f3fdc	ldr	x0, [x19, #0x18]
00000000002f3fe0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f3fe4	mov	x0, x19
00000000002f3fe8	ldp	x29, x30, [sp, #0x10]
00000000002f3fec	ldp	x20, x19, [sp], #0x20
00000000002f3ff0	ret
```


# 类反汇编规范：`csHive`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `csHive::csHive(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 66 | Complex |
| `csHive::Serialize(csBinaryStream&)` | 102 | Complex |
| `csHive::csHive(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `csHive::Serialize(csBinaryStream&)`

- **符号原名**：`__ZN6csHive9SerializeER14csBinaryStream`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：102 行

```asm
00000000000aafd0	sub	sp, sp, #0x60
00000000000aafd4	stp	x26, x25, [sp, #0x10]
00000000000aafd8	stp	x24, x23, [sp, #0x20]
00000000000aafdc	stp	x22, x21, [sp, #0x30]
00000000000aafe0	stp	x20, x19, [sp, #0x40]
00000000000aafe4	stp	x29, x30, [sp, #0x50]
00000000000aafe8	add	x29, sp, #0x50
00000000000aafec	mov	x19, x1
00000000000aaff0	mov	x22, x0
00000000000aaff4	mov	x21, x0
00000000000aaff8	ldr	w8, [x21, #0x30]!
00000000000aaffc	ldr	w9, [x0, #0x38]
00000000000ab000	sub	w8, w9, w8
00000000000ab004	lsr	w8, w8, #3
00000000000ab008	mov	w9, #0x8e39
00000000000ab00c	movk	w9, #0x38e3, lsl #16
00000000000ab010	mul	w8, w8, w9
00000000000ab014	mov	x20, x0
00000000000ab018	ldr	w10, [x20, #0x18]!
00000000000ab01c	strb	w8, [sp, #0xf]
00000000000ab020	ldr	w8, [x0, #0x20]
00000000000ab024	sub	w8, w8, w10
00000000000ab028	lsr	w8, w8, #3
00000000000ab02c	mul	w8, w8, w9
00000000000ab030	strb	w8, [sp, #0xe]
00000000000ab034	add	x1, sp, #0xf
00000000000ab038	mov	x0, x19
00000000000ab03c	bl	__ZleIhER14csBinaryStreamS1_RT_
00000000000ab040	add	x1, sp, #0xe
00000000000ab044	bl	__ZleIhER14csBinaryStreamS1_RT_
00000000000ab048	mov	x1, x22
00000000000ab04c	bl	__ZleINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEER14csBinaryStreamS8_RT_
00000000000ab050	ldrb	w8, [x19, #0x10]
00000000000ab054	tbz	w8, #0x0, 0xab070
00000000000ab058	ldrb	w1, [sp, #0xf]
00000000000ab05c	mov	x0, x21
00000000000ab060	bl	__ZNSt3__16vectorINS_4pairINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN6csHive11HiveVariantEEENS5_ISA_EEE6resizeEm
00000000000ab064	ldrb	w1, [sp, #0xe]
00000000000ab068	mov	x0, x20
00000000000ab06c	bl	__ZNSt3__16vectorI6csHiveNS_9allocatorIS1_EEE6resizeEm
00000000000ab070	ldrb	w8, [sp, #0xf]
00000000000ab074	cbz	w8, 0xab118
00000000000ab078	mov	x23, #0x0
00000000000ab07c	mov	x24, #0x0
00000000000ab080	ldr	x25, [x21]
00000000000ab084	add	x22, x25, x23
00000000000ab088	ldr	w8, [x22, #0x18]
00000000000ab08c	strb	w8, [sp, #0xd]
00000000000ab090	add	x1, sp, #0xd
00000000000ab094	mov	x0, x19
00000000000ab098	bl	__ZleIhER14csBinaryStreamS1_RT_
00000000000ab09c	mov	x1, x22
00000000000ab0a0	bl	__ZleINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEER14csBinaryStreamS8_RT_
00000000000ab0a4	ldrb	w8, [sp, #0xd]
00000000000ab0a8	ldrb	w9, [x19, #0x10]
00000000000ab0ac	tbz	w9, #0x0, 0xab0b4
00000000000ab0b0	str	w8, [x22, #0x18]
00000000000ab0b4	cmp	w8, #0x1
00000000000ab0b8	b.eq	0xab0f4
00000000000ab0bc	cmp	w8, #0x3
00000000000ab0c0	b.eq	0xab0e0
00000000000ab0c4	cmp	w8, #0x2
00000000000ab0c8	b.ne	0xab104
00000000000ab0cc	add	x8, x25, x23
00000000000ab0d0	add	x1, x8, #0x38
00000000000ab0d4	mov	x0, x19
00000000000ab0d8	bl	__ZleIiER14csBinaryStreamS1_RT_
00000000000ab0dc	b	0xab104
00000000000ab0e0	add	x8, x25, x23
00000000000ab0e4	add	x1, x8, #0x40
00000000000ab0e8	mov	x0, x19
00000000000ab0ec	bl	__ZleIdER14csBinaryStreamS1_RT_
00000000000ab0f0	b	0xab104
00000000000ab0f4	add	x8, x25, x23
00000000000ab0f8	add	x1, x8, #0x20
00000000000ab0fc	mov	x0, x19
00000000000ab100	bl	__ZleINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEER14csBinaryStreamS8_RT_
00000000000ab104	add	x24, x24, #0x1
00000000000ab108	ldrb	w8, [sp, #0xf]
00000000000ab10c	add	x23, x23, #0x48
00000000000ab110	cmp	x24, x8
00000000000ab114	b.lo	0xab080
00000000000ab118	ldrb	w8, [sp, #0xe]
00000000000ab11c	cbz	w8, 0xab14c
00000000000ab120	mov	x21, #0x0
00000000000ab124	mov	x22, #0x0
00000000000ab128	ldr	x8, [x20]
00000000000ab12c	add	x0, x8, x21
00000000000ab130	mov	x1, x19
00000000000ab134	bl	__ZN6csHive9SerializeER14csBinaryStream
00000000000ab138	add	x22, x22, #0x1
00000000000ab13c	ldrb	w8, [sp, #0xe]
00000000000ab140	add	x21, x21, #0x48
00000000000ab144	cmp	x22, x8
00000000000ab148	b.lo	0xab128
00000000000ab14c	ldp	x29, x30, [sp, #0x50]
00000000000ab150	ldp	x20, x19, [sp, #0x40]
00000000000ab154	ldp	x22, x21, [sp, #0x30]
00000000000ab158	ldp	x24, x23, [sp, #0x20]
00000000000ab15c	ldp	x26, x25, [sp, #0x10]
00000000000ab160	add	sp, sp, #0x60
00000000000ab164	ret
```

### `csHive::csHive(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN6csHiveC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：66 行

```asm
00000000000aaec8	sub	sp, sp, #0x70
00000000000aaecc	stp	x22, x21, [sp, #0x40]
00000000000aaed0	stp	x20, x19, [sp, #0x50]
00000000000aaed4	stp	x29, x30, [sp, #0x60]
00000000000aaed8	add	x29, sp, #0x60
00000000000aaedc	mov	x19, x0
00000000000aaee0	str	xzr, [x0, #0x40]
00000000000aaee4	movi.2d	v0, #0000000000000000
00000000000aaee8	stp	q0, q0, [x0, #0x20]
00000000000aaeec	stp	q0, q0, [x0]
00000000000aaef0	ldrb	w8, [x1, #0x17]
00000000000aaef4	sxtb	w9, w8
00000000000aaef8	ldp	x10, x11, [x1]
00000000000aaefc	cmp	w9, #0x0
00000000000aaf00	csel	x9, x10, x1, lt
00000000000aaf04	csel	x8, x11, x8, lt
00000000000aaf08	mov	x21, sp
00000000000aaf0c	mov	w10, #0x1
00000000000aaf10	str	w10, [sp, #0x10]
00000000000aaf14	strb	wzr, [sp, #0x14]
00000000000aaf18	stp	x9, xzr, [sp, #0x18]
00000000000aaf1c	stp	x9, x9, [sp, #0x28]
00000000000aaf20	add	x8, x9, w8, uxtw
00000000000aaf24	str	x8, [sp, #0x38]
00000000000aaf28	adrp	x8, 2323 ; 0x9bd000
00000000000aaf2c	add	x8, x8, #0x880
00000000000aaf30	add	x8, x8, #0x10
00000000000aaf34	stp	x8, xzr, [sp]
00000000000aaf38	mov	x1, sp
00000000000aaf3c	bl	__ZN6csHive9SerializeER14csBinaryStream
00000000000aaf40	add	x20, x21, #0x8
00000000000aaf44	add	x0, x21, #0x20
00000000000aaf48	adrp	x8, 2323 ; 0x9bd000
00000000000aaf4c	add	x8, x8, #0x948
00000000000aaf50	add	x8, x8, #0x10
00000000000aaf54	str	x8, [sp]
00000000000aaf58	bl	__Z13DeleteAndNullINSt3__16vectorIcNS0_9allocatorIcEEEEEvRPT_
00000000000aaf5c	adrp	x8, 2323 ; 0x9bd000
00000000000aaf60	add	x8, x8, #0x9b8
00000000000aaf64	add	x8, x8, #0x10
00000000000aaf68	str	x8, [sp]
00000000000aaf6c	mov	x0, x20
00000000000aaf70	bl	__Z13DeleteAndNullINSt3__13mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiNS0_4lessIS7_EENS5_INS0_4pairIKS7_iEEEEEEEvRPT_
00000000000aaf74	mov	x0, x19
00000000000aaf78	ldp	x29, x30, [sp, #0x60]
00000000000aaf7c	ldp	x20, x19, [sp, #0x50]
00000000000aaf80	ldp	x22, x21, [sp, #0x40]
00000000000aaf84	add	sp, sp, #0x70
00000000000aaf88	ret
00000000000aaf8c	mov	x20, x0
00000000000aaf90	add	x21, x19, #0x30
00000000000aaf94	add	x22, x19, #0x18
00000000000aaf98	mov	x0, sp
00000000000aaf9c	bl	__ZN23csBinaryStream_OnBufferD1Ev
00000000000aafa0	str	x21, [sp]
00000000000aafa4	mov	x0, sp
00000000000aafa8	bl	__ZNSt3__16vectorINS_4pairINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN6csHive11HiveVariantEEENS5_ISA_EEE16__destroy_vectorclB8ue170006Ev
00000000000aafac	str	x22, [sp]
00000000000aafb0	mov	x0, sp
00000000000aafb4	bl	__ZNSt3__16vectorI6csHiveNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000aafb8	ldrsb	w8, [x19, #0x17]
00000000000aafbc	tbz	w8, #0x1f, 0xaafc8
00000000000aafc0	ldr	x0, [x19]
00000000000aafc4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000aafc8	mov	x0, x20
00000000000aafcc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```


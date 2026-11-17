# 类反汇编规范：`FASTAToHELMConverter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `FASTAToHELMConverter::ConvertPeptide(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 268 | Complex |
| `FASTAToHELMConverter::ConvertRNA(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 51 | Complex |
| `FASTAToHELMConverter::ConvertDNA(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 51 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `FASTAToHELMConverter::ConvertPeptide(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK20FASTAToHELMConverter14ConvertPeptideERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：268 行

```asm
00000000003c3eb8	stp	x28, x27, [sp, #-0x60]!
00000000003c3ebc	stp	x26, x25, [sp, #0x10]
00000000003c3ec0	stp	x24, x23, [sp, #0x20]
00000000003c3ec4	stp	x22, x21, [sp, #0x30]
00000000003c3ec8	stp	x20, x19, [sp, #0x40]
00000000003c3ecc	stp	x29, x30, [sp, #0x50]
00000000003c3ed0	add	x29, sp, #0x50
00000000003c3ed4	sub	sp, sp, #0x290
00000000003c3ed8	mov	x20, x1
00000000003c3edc	mov	x19, x8
00000000003c3ee0	adrp	x8, 695 ; 0x67a000
00000000003c3ee4	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000003c3ee8	ldr	x8, [x8]
00000000003c3eec	stur	x8, [x29, #-0x60]
00000000003c3ef0	adrp	x1, 623 ; 0x632000
00000000003c3ef4	add	x1, x1, #0x30a ; literal pool for: "ABCDEFGHIJKLMNOPQRSTUVWYZX"
00000000003c3ef8	add	x0, sp, #0x60
00000000003c3efc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003c3f00	add	x8, sp, #0x48
00000000003c3f04	mov	x0, x20
00000000003c3f08	bl	__ZN12_GLOBAL__N_115ReadFASTAStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003c3f0c	stp	xzr, xzr, [x19]
00000000003c3f10	str	x19, [sp, #0x10]
00000000003c3f14	str	xzr, [x19, #0x10]
00000000003c3f18	ldp	x20, x28, [sp, #0x48]
00000000003c3f1c	cmp	x20, x28
00000000003c3f20	b.eq	0x3c41a0
00000000003c3f24	add	x8, sp, #0x90
00000000003c3f28	add	x21, x8, #0x8
00000000003c3f2c	add	x9, sp, #0x1b8
00000000003c3f30	add	x10, x9, #0xc0
00000000003c3f34	add	x9, x9, #0x60
00000000003c3f38	stp	x10, x9, [sp]
00000000003c3f3c	adrp	x9, 695 ; 0x67a000
00000000003c3f40	ldr	x9, [x9, #0x9f0] ; literal pool symbol address: __ZTTNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000003c3f44	ldr	x26, [x9]
00000000003c3f48	ldr	x22, [x9, #0x18]
00000000003c3f4c	add	x24, x8, #0x70
00000000003c3f50	mov	w19, #0x1
00000000003c3f54	adrp	x8, 695 ; 0x67a000
00000000003c3f58	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000003c3f5c	add	x25, x8, #0x10
00000000003c3f60	add	x1, sp, #0x60
00000000003c3f64	mov	x0, x20
00000000003c3f68	bl	__ZN12_GLOBAL__N_119ValidateFASTAStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000003c3f6c	str	w19, [sp, #0x19c]
00000000003c3f70	add	x0, sp, #0x90
00000000003c3f74	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000003c3f78	ldrb	w8, [x20, #0x17]
00000000003c3f7c	sxtb	w9, w8
00000000003c3f80	ldp	x10, x11, [x20]
00000000003c3f84	cmp	w9, #0x0
00000000003c3f88	csel	x27, x10, x20, lt
00000000003c3f8c	csel	x23, x11, x8, lt
00000000003c3f90	add	x8, sp, #0x90
00000000003c3f94	str	x8, [sp, #0x1b8]
00000000003c3f98	adrp	x8, 595 ; 0x616000
00000000003c3f9c	add	x8, x8, #0x9d1 ; literal pool for: "."
00000000003c3fa0	str	x8, [sp, #0x1c0]
00000000003c3fa4	cbz	x23, 0x3c3fc0
00000000003c3fa8	add	x0, sp, #0x1b8
00000000003c3fac	mov	x1, x27
00000000003c3fb0	bl	__ZNSt3__116ostream_iteratorIccNS_11char_traitsIcEEEaSB8ue170006ERKc
00000000003c3fb4	add	x27, x27, #0x1
00000000003c3fb8	subs	x23, x23, #0x1
00000000003c3fbc	b.ne	0x3c3fa8
00000000003c3fc0	add	x8, sp, #0x78
00000000003c3fc4	mov	x0, x21
00000000003c3fc8	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000003c3fcc	ldrsb	w8, [sp, #0x8f]
00000000003c3fd0	tbnz	w8, #0x1f, 0x3c3fec
00000000003c3fd4	and	x8, x8, #0xff
00000000003c3fd8	sub	x8, x8, #0x1
00000000003c3fdc	and	w9, w8, #0x7f
00000000003c3fe0	strb	w9, [sp, #0x8f]
00000000003c3fe4	add	x9, sp, #0x78
00000000003c3fe8	b	0x3c3ff8
00000000003c3fec	ldp	x9, x8, [sp, #0x78]
00000000003c3ff0	sub	x8, x8, #0x1
00000000003c3ff4	str	x8, [sp, #0x80]
00000000003c3ff8	strb	wzr, [x9, x8]
00000000003c3ffc	add	x0, sp, #0x1b8
00000000003c4000	adrp	x1, 622 ; 0x632000
00000000003c4004	add	x1, x1, #0x356 ; literal pool for: "PEPTIDE%1%{%2%}"
00000000003c4008	bl	__ZN5boost12basic_formatIcNSt3__111char_traitsIcEENS1_9allocatorIcEEEC2EPKc
00000000003c400c	add	x8, sp, #0x19c
00000000003c4010	str	x8, [sp, #0x1a0]
00000000003c4014	adrp	x8, 693 ; 0x679000
00000000003c4018	ldr	x8, [x8, #0x830] ; literal pool symbol address: __ZN5boost2io6detail13call_put_headIcNSt3__111char_traitsIcEEjEEvRNS3_13basic_ostreamIT_T0_EEPKv
00000000003c401c	str	x8, [sp, #0x1a8]
00000000003c4020	adrp	x8, 693 ; 0x679000
00000000003c4024	ldr	x8, [x8, #0x860] ; literal pool symbol address: __ZN5boost2io6detail13call_put_lastIcNSt3__111char_traitsIcEEjEEvRNS3_13basic_ostreamIT_T0_EEPKv
00000000003c4028	str	x8, [sp, #0x1b0]
00000000003c402c	add	x0, sp, #0x1b8
00000000003c4030	add	x1, sp, #0x1a0
00000000003c4034	bl	__ZN5boost2io6detail9feed_implIcNSt3__111char_traitsIcEENS3_9allocatorIcEERKNS1_10put_holderIcS5_EEEERNS_12basic_formatIT_T0_T1_EESH_T2_
00000000003c4038	add	x8, sp, #0x78
00000000003c403c	str	x8, [sp, #0x1a0]
00000000003c4040	adrp	x8, 693 ; 0x679000
00000000003c4044	ldr	x8, [x8, #0x828] ; literal pool symbol address: __ZN5boost2io6detail13call_put_headIcNSt3__111char_traitsIcEENS3_12basic_stringIcS5_NS3_9allocatorIcEEEEEEvRNS3_13basic_ostreamIT_T0_EEPKv
00000000003c4048	str	x8, [sp, #0x1a8]
00000000003c404c	adrp	x8, 693 ; 0x679000
00000000003c4050	ldr	x8, [x8, #0x858] ; literal pool symbol address: __ZN5boost2io6detail13call_put_lastIcNSt3__111char_traitsIcEENS3_12basic_stringIcS5_NS3_9allocatorIcEEEEEEvRNS3_13basic_ostreamIT_T0_EEPKv
00000000003c4054	str	x8, [sp, #0x1b0]
00000000003c4058	add	x1, sp, #0x1a0
00000000003c405c	bl	__ZN5boost2io6detail9feed_implIcNSt3__111char_traitsIcEENS3_9allocatorIcEERKNS1_10put_holderIcS5_EEEERNS_12basic_formatIT_T0_T1_EESH_T2_
00000000003c4060	add	x8, sp, #0x18
00000000003c4064	bl	__ZNK5boost12basic_formatIcNSt3__111char_traitsIcEENS1_9allocatorIcEEE3strEv
00000000003c4068	ldrb	w8, [sp, #0x270]
00000000003c406c	cbz	w8, 0x3c407c
00000000003c4070	ldr	x0, [sp]
00000000003c4074	bl	0x575884 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000003c4078	strb	wzr, [sp, #0x270]
00000000003c407c	ldr	x0, [sp, #0x8]
00000000003c4080	bl	__ZN5boost2io18basic_altstringbufIcNSt3__111char_traitsIcEENS2_9allocatorIcEEED2Ev
00000000003c4084	ldrsb	w8, [sp, #0x20f]
00000000003c4088	tbz	w8, #0x1f, 0x3c4094
00000000003c408c	ldr	x0, [sp, #0x1f8]
00000000003c4090	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c4094	ldr	x0, [sp, #0x1d0]
00000000003c4098	cbz	x0, 0x3c40a0
00000000003c409c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c40a0	add	x8, sp, #0x1b8
00000000003c40a4	str	x8, [sp, #0x1a0]
00000000003c40a8	add	x0, sp, #0x1a0
00000000003c40ac	bl	__ZNSt3__16vectorIN5boost2io6detail11format_itemIcNS_11char_traitsIcEENS_9allocatorIcEEEENS7_IS9_EEE16__destroy_vectorclB8ue170006Ev
00000000003c40b0	ldrsb	w8, [sp, #0x8f]
00000000003c40b4	tbz	w8, #0x1f, 0x3c40c0
00000000003c40b8	ldr	x0, [sp, #0x78]
00000000003c40bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c40c0	str	x26, [sp, #0x90]
00000000003c40c4	ldur	x8, [x26, #-0x18]
00000000003c40c8	add	x9, sp, #0x90
00000000003c40cc	str	x22, [x9, x8]
00000000003c40d0	str	x25, [sp, #0x98]
00000000003c40d4	ldrsb	w8, [sp, #0xef]
00000000003c40d8	tbz	w8, #0x1f, 0x3c40e4
00000000003c40dc	ldr	x0, [sp, #0xd8]
00000000003c40e0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c40e4	mov	x0, x21
00000000003c40e8	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000003c40ec	adrp	x8, 694 ; 0x67a000
00000000003c40f0	ldr	x8, [x8, #0x9f0] ; literal pool symbol address: __ZTTNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000003c40f4	add	x1, x8, #0x8
00000000003c40f8	add	x0, sp, #0x90
00000000003c40fc	bl	0x57568c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000003c4100	mov	x0, x24
00000000003c4104	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000003c4108	add	x0, sp, #0x18
00000000003c410c	adrp	x1, 608 ; 0x624000
00000000003c4110	add	x1, x1, #0x9db ; literal pool for: "|"
00000000003c4114	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000003c4118	ldr	q0, [x0]
00000000003c411c	ldr	x8, [x0, #0x10]
00000000003c4120	str	x8, [sp, #0x40]
00000000003c4124	str	q0, [sp, #0x30]
00000000003c4128	stp	xzr, xzr, [x0, #0x8]
00000000003c412c	str	xzr, [x0]
00000000003c4130	ldrb	w8, [sp, #0x47]
00000000003c4134	sxtb	w9, w8
00000000003c4138	ldp	x10, x11, [sp, #0x30]
00000000003c413c	cmp	w9, #0x0
00000000003c4140	add	x9, sp, #0x30
00000000003c4144	csel	x1, x10, x9, lt
00000000003c4148	csel	x2, x11, x8, lt
00000000003c414c	ldr	x0, [sp, #0x10]
00000000003c4150	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000003c4154	ldrsb	w8, [sp, #0x47]
00000000003c4158	tbz	w8, #0x1f, 0x3c4164
00000000003c415c	ldr	x0, [sp, #0x30]
00000000003c4160	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c4164	ldrsb	w8, [sp, #0x2f]
00000000003c4168	tbz	w8, #0x1f, 0x3c4174
00000000003c416c	ldr	x0, [sp, #0x18]
00000000003c4170	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c4174	add	w19, w19, #0x1
00000000003c4178	add	x20, x20, #0x18
00000000003c417c	cmp	x20, x28
00000000003c4180	b.ne	0x3c3f60
00000000003c4184	ldr	x10, [sp, #0x10]
00000000003c4188	ldrsb	w8, [x10, #0x17]
00000000003c418c	tbz	w8, #0x1f, 0x3c41a8
00000000003c4190	ldp	x9, x8, [x10]
00000000003c4194	sub	x8, x8, #0x1
00000000003c4198	str	x8, [x10, #0x8]
00000000003c419c	b	0x3c41bc
00000000003c41a0	mov	w8, #0x0
00000000003c41a4	ldr	x10, [sp, #0x10]
00000000003c41a8	and	x8, x8, #0xff
00000000003c41ac	sub	x8, x8, #0x1
00000000003c41b0	and	w9, w8, #0x7f
00000000003c41b4	strb	w9, [x10, #0x17]
00000000003c41b8	mov	x9, x10
00000000003c41bc	strb	wzr, [x9, x8]
00000000003c41c0	adrp	x1, 622 ; 0x632000
00000000003c41c4	add	x1, x1, #0x325 ; literal pool for: "$$$$V2.0"
00000000003c41c8	mov	x0, x10
00000000003c41cc	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000003c41d0	add	x8, sp, #0x48
00000000003c41d4	str	x8, [sp, #0x90]
00000000003c41d8	add	x0, sp, #0x90
00000000003c41dc	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000003c41e0	ldrsb	w8, [sp, #0x77]
00000000003c41e4	tbz	w8, #0x1f, 0x3c41f0
00000000003c41e8	ldr	x0, [sp, #0x60]
00000000003c41ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c41f0	ldur	x8, [x29, #-0x60]
00000000003c41f4	adrp	x9, 694 ; 0x67a000
00000000003c41f8	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000003c41fc	ldr	x9, [x9]
00000000003c4200	cmp	x9, x8
00000000003c4204	b.ne	0x3c4228
00000000003c4208	add	sp, sp, #0x290
00000000003c420c	ldp	x29, x30, [sp, #0x50]
00000000003c4210	ldp	x20, x19, [sp, #0x40]
00000000003c4214	ldp	x22, x21, [sp, #0x30]
00000000003c4218	ldp	x24, x23, [sp, #0x20]
00000000003c421c	ldp	x26, x25, [sp, #0x10]
00000000003c4220	ldp	x28, x27, [sp], #0x60
00000000003c4224	ret
00000000003c4228	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000003c422c	b	0x3c4278
00000000003c4230	mov	x20, x0
00000000003c4234	b	0x3c42d0
00000000003c4238	mov	x20, x0
00000000003c423c	ldrsb	w8, [sp, #0x47]
00000000003c4240	tbz	w8, #0x1f, 0x3c4254
00000000003c4244	ldr	x0, [sp, #0x30]
00000000003c4248	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c424c	b	0x3c4254
00000000003c4250	mov	x20, x0
00000000003c4254	ldrsb	w8, [sp, #0x2f]
00000000003c4258	tbz	w8, #0x1f, 0x3c42ac
00000000003c425c	ldr	x0, [sp, #0x18]
00000000003c4260	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c4264	b	0x3c42ac
00000000003c4268	mov	x20, x0
00000000003c426c	b	0x3c428c
00000000003c4270	b	0x3c42a0
00000000003c4274	b	0x3c4278
00000000003c4278	mov	x20, x0
00000000003c427c	b	0x3c42ac
00000000003c4280	mov	x20, x0
00000000003c4284	add	x0, sp, #0x1b8
00000000003c4288	bl	__ZN5boost12basic_formatIcNSt3__111char_traitsIcEENS1_9allocatorIcEEED1Ev
00000000003c428c	ldrsb	w8, [sp, #0x8f]
00000000003c4290	tbz	w8, #0x1f, 0x3c42a4
00000000003c4294	ldr	x0, [sp, #0x78]
00000000003c4298	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c429c	b	0x3c42a4
; ... (truncated 18 instructions)
```

### `FASTAToHELMConverter::ConvertRNA(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK20FASTAToHELMConverter10ConvertRNAERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：51 行

```asm
00000000003c4954	sub	sp, sp, #0x50
00000000003c4958	stp	x20, x19, [sp, #0x30]
00000000003c495c	stp	x29, x30, [sp, #0x40]
00000000003c4960	add	x29, sp, #0x40
00000000003c4964	mov	x19, x8
00000000003c4968	ldrsb	w8, [x1, #0x17]
00000000003c496c	tbnz	w8, #0x1f, 0x3c4984
00000000003c4970	ldr	q0, [x1]
00000000003c4974	str	q0, [sp]
00000000003c4978	ldr	x8, [x1, #0x10]
00000000003c497c	str	x8, [sp, #0x10]
00000000003c4980	b	0x3c4994
00000000003c4984	ldp	x8, x2, [x1]
00000000003c4988	mov	x0, sp
00000000003c498c	mov	x1, x8
00000000003c4990	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003c4994	add	x8, sp, #0x18
00000000003c4998	mov	x0, sp
00000000003c499c	mov	w1, #0x54
00000000003c49a0	mov	w2, #0x55
00000000003c49a4	bl	__ZN12_GLOBAL__N_127SubstituteFASTABaseWithCharENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS_15NABaseCharacterES7_
00000000003c49a8	add	x0, sp, #0x18
00000000003c49ac	mov	x8, x19
00000000003c49b0	mov	w1, #0x55
00000000003c49b4	mov	w2, #0x52
00000000003c49b8	bl	__ZN12_GLOBAL__N_117ConvertNASequenceERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS_15NABaseCharacterENS_5SugarE
00000000003c49bc	ldrsb	w8, [sp, #0x2f]
00000000003c49c0	tbz	w8, #0x1f, 0x3c49cc
00000000003c49c4	ldr	x0, [sp, #0x18]
00000000003c49c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c49cc	ldrsb	w8, [sp, #0x17]
00000000003c49d0	tbz	w8, #0x1f, 0x3c49dc
00000000003c49d4	ldr	x0, [sp]
00000000003c49d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c49dc	ldp	x29, x30, [sp, #0x40]
00000000003c49e0	ldp	x20, x19, [sp, #0x30]
00000000003c49e4	add	sp, sp, #0x50
00000000003c49e8	ret
00000000003c49ec	mov	x19, x0
00000000003c49f0	ldrsb	w8, [sp, #0x2f]
00000000003c49f4	tbz	w8, #0x1f, 0x3c4a08
00000000003c49f8	ldr	x0, [sp, #0x18]
00000000003c49fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c4a00	b	0x3c4a08
00000000003c4a04	mov	x19, x0
00000000003c4a08	ldrsb	w8, [sp, #0x17]
00000000003c4a0c	tbz	w8, #0x1f, 0x3c4a18
00000000003c4a10	ldr	x0, [sp]
00000000003c4a14	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c4a18	mov	x0, x19
00000000003c4a1c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FASTAToHELMConverter::ConvertDNA(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK20FASTAToHELMConverter10ConvertDNAERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：51 行

```asm
00000000003c5000	sub	sp, sp, #0x50
00000000003c5004	stp	x20, x19, [sp, #0x30]
00000000003c5008	stp	x29, x30, [sp, #0x40]
00000000003c500c	add	x29, sp, #0x40
00000000003c5010	mov	x19, x8
00000000003c5014	ldrsb	w8, [x1, #0x17]
00000000003c5018	tbnz	w8, #0x1f, 0x3c5030
00000000003c501c	ldr	q0, [x1]
00000000003c5020	str	q0, [sp]
00000000003c5024	ldr	x8, [x1, #0x10]
00000000003c5028	str	x8, [sp, #0x10]
00000000003c502c	b	0x3c5040
00000000003c5030	ldp	x8, x2, [x1]
00000000003c5034	mov	x0, sp
00000000003c5038	mov	x1, x8
00000000003c503c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003c5040	add	x8, sp, #0x18
00000000003c5044	mov	x0, sp
00000000003c5048	mov	w1, #0x55
00000000003c504c	mov	w2, #0x54
00000000003c5050	bl	__ZN12_GLOBAL__N_127SubstituteFASTABaseWithCharENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS_15NABaseCharacterES7_
00000000003c5054	add	x0, sp, #0x18
00000000003c5058	mov	x8, x19
00000000003c505c	mov	w1, #0x54
00000000003c5060	mov	w2, #0x44
00000000003c5064	bl	__ZN12_GLOBAL__N_117ConvertNASequenceERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS_15NABaseCharacterENS_5SugarE
00000000003c5068	ldrsb	w8, [sp, #0x2f]
00000000003c506c	tbz	w8, #0x1f, 0x3c5078
00000000003c5070	ldr	x0, [sp, #0x18]
00000000003c5074	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c5078	ldrsb	w8, [sp, #0x17]
00000000003c507c	tbz	w8, #0x1f, 0x3c5088
00000000003c5080	ldr	x0, [sp]
00000000003c5084	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c5088	ldp	x29, x30, [sp, #0x40]
00000000003c508c	ldp	x20, x19, [sp, #0x30]
00000000003c5090	add	sp, sp, #0x50
00000000003c5094	ret
00000000003c5098	mov	x19, x0
00000000003c509c	ldrsb	w8, [sp, #0x2f]
00000000003c50a0	tbz	w8, #0x1f, 0x3c50b4
00000000003c50a4	ldr	x0, [sp, #0x18]
00000000003c50a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c50ac	b	0x3c50b4
00000000003c50b0	mov	x19, x0
00000000003c50b4	ldrsb	w8, [sp, #0x17]
00000000003c50b8	tbz	w8, #0x1f, 0x3c50c4
00000000003c50bc	ldr	x0, [sp]
00000000003c50c0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c50c4	mov	x0, x19
00000000003c50c8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```


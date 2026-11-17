# 类反汇编规范：`csVersion`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `csVersion::csVersion(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 129 | Complex |
| `csVersion::csVersion(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `csVersion::ToString() const` | 57 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `csVersion::csVersion(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN9csVersionC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：129 行

```asm
000000000047ecd4	sub	sp, sp, #0x140
000000000047ecd8	stp	x28, x27, [sp, #0x110]
000000000047ecdc	stp	x20, x19, [sp, #0x120]
000000000047ece0	stp	x29, x30, [sp, #0x130]
000000000047ece4	add	x29, sp, #0x130
000000000047ece8	mov	x19, x0
000000000047ecec	stp	xzr, xzr, [x29, #-0x38]
000000000047ecf0	stur	xzr, [x29, #-0x28]
000000000047ecf4	adrp	x2, 1184 ; 0x91e000
000000000047ecf8	add	x2, x2, #0x17c ; literal pool for: ", \t\015\n"
000000000047ecfc	add	x0, sp, #0x20
000000000047ed00	mov	w3, #0x0
000000000047ed04	bl	__ZN2cs11csTokenizerC1ERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPKcj
000000000047ed08	adrp	x1, 1179 ; 0x919000
000000000047ed0c	add	x1, x1, #0xc5f ; literal pool for: "."
000000000047ed10	add	x0, sp, #0x8
000000000047ed14	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000047ed18	add	x0, sp, #0x20
000000000047ed1c	add	x1, sp, #0x8
000000000047ed20	bl	__ZN2cs11csTokenizer13SetDelimitersERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
000000000047ed24	ldrsb	w8, [sp, #0x1f]
000000000047ed28	tbz	w8, #0x1f, 0x47ed34
000000000047ed2c	ldr	x0, [sp, #0x8]
000000000047ed30	bl	0x889280 ; symbol stub for: __ZdlPv
000000000047ed34	stp	xzr, xzr, [sp, #0x8]
000000000047ed38	str	xzr, [sp, #0x18]
000000000047ed3c	add	x0, sp, #0x20
000000000047ed40	add	x1, sp, #0x8
000000000047ed44	mov	x2, #0x0
000000000047ed48	mov	x3, #0x0
000000000047ed4c	bl	__ZN2cs11csTokenizer4NextERNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPcS9_
000000000047ed50	ldur	x20, [x29, #-0x30]
000000000047ed54	cbz	w0, 0x47eda8
000000000047ed58	ldur	x8, [x29, #-0x28]
000000000047ed5c	cmp	x20, x8
000000000047ed60	b.eq	0x47ed80
000000000047ed64	ldrsb	w8, [sp, #0x1f]
000000000047ed68	tbnz	w8, #0x1f, 0x47ed90
000000000047ed6c	ldur	q0, [sp, #0x8]
000000000047ed70	ldr	x8, [sp, #0x18]
000000000047ed74	str	x8, [x20, #0x10]
000000000047ed78	str	q0, [x20]
000000000047ed7c	b	0x47ed9c
000000000047ed80	sub	x0, x29, #0x38
000000000047ed84	add	x1, sp, #0x8
000000000047ed88	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE21__push_back_slow_pathIRKS6_EEvOT_
000000000047ed8c	b	0x47ed3c
000000000047ed90	ldp	x1, x2, [sp, #0x8]
000000000047ed94	mov	x0, x20
000000000047ed98	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000047ed9c	add	x8, x20, #0x18
000000000047eda0	stur	x8, [x29, #-0x30]
000000000047eda4	b	0x47ed3c
000000000047eda8	ldur	x8, [x29, #-0x38]
000000000047edac	sub	x9, x20, x8
000000000047edb0	cmp	x9, #0x30
000000000047edb4	b.ne	0x47ee2c
000000000047edb8	ldrsb	w9, [x8, #0x17]
000000000047edbc	ldr	x10, [x8]
000000000047edc0	cmp	w9, #0x0
000000000047edc4	csel	x0, x10, x8, lt
000000000047edc8	bl	__ZN2cs10csStrToIntEPKc
000000000047edcc	str	w0, [x19]
000000000047edd0	ldur	x8, [x29, #-0x38]
000000000047edd4	ldr	x9, [x8, #0x18]!
000000000047edd8	ldrsb	w10, [x8, #0x17]
000000000047eddc	cmp	w10, #0x0
000000000047ede0	csel	x0, x9, x8, lt
000000000047ede4	bl	__ZN2cs10csStrToIntEPKc
000000000047ede8	str	w0, [x19, #0x4]
000000000047edec	ldrsb	w8, [sp, #0x1f]
000000000047edf0	tbz	w8, #0x1f, 0x47edfc
000000000047edf4	ldr	x0, [sp, #0x8]
000000000047edf8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000047edfc	add	x0, sp, #0x20
000000000047ee00	bl	__ZN2cs11csTokenizerD2Ev
000000000047ee04	sub	x8, x29, #0x38
000000000047ee08	str	x8, [sp, #0x20]
000000000047ee0c	add	x0, sp, #0x20
000000000047ee10	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000047ee14	mov	x0, x19
000000000047ee18	ldp	x29, x30, [sp, #0x130]
000000000047ee1c	ldp	x20, x19, [sp, #0x120]
000000000047ee20	ldp	x28, x27, [sp, #0x110]
000000000047ee24	add	sp, sp, #0x140
000000000047ee28	ret
000000000047ee2c	mov	w0, #0x10
000000000047ee30	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000047ee34	mov	x20, x0
000000000047ee38	adrp	x1, 1196 ; 0x92a000
000000000047ee3c	add	x1, x1, #0x459 ; literal pool for: "csVersion: Invalid version string"
000000000047ee40	bl	0x888bb4 ; symbol stub for: __ZNSt11logic_errorC2EPKc
000000000047ee44	adrp	x8, 1318 ; 0x9a4000
000000000047ee48	ldr	x8, [x8, #0xa50] ; literal pool symbol address: __ZTVSt16invalid_argument
000000000047ee4c	add	x8, x8, #0x10
000000000047ee50	str	x8, [x20]
000000000047ee54	adrp	x1, 1318 ; 0x9a4000
000000000047ee58	ldr	x1, [x1, #0x9d0] ; literal pool symbol address: __ZTISt16invalid_argument
000000000047ee5c	adrp	x2, 1318 ; 0x9a4000
000000000047ee60	ldr	x2, [x2, #0x478] ; literal pool symbol address: __ZNSt16invalid_argumentD1Ev
000000000047ee64	mov	x0, x20
000000000047ee68	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000047ee6c	brk	#0x1
000000000047ee70	mov	x19, x0
000000000047ee74	mov	x0, x20
000000000047ee78	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000047ee7c	b	0x47eea8
000000000047ee80	b	0x47eea4
000000000047ee84	mov	x19, x0
000000000047ee88	b	0x47eeb8
000000000047ee8c	mov	x19, x0
000000000047ee90	b	0x47eec0
000000000047ee94	b	0x47eea4
000000000047ee98	mov	x19, x0
000000000047ee9c	stur	x20, [x29, #-0x30]
000000000047eea0	b	0x47eea8
000000000047eea4	mov	x19, x0
000000000047eea8	ldrsb	w8, [sp, #0x1f]
000000000047eeac	tbz	w8, #0x1f, 0x47eeb8
000000000047eeb0	ldr	x0, [sp, #0x8]
000000000047eeb4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000047eeb8	add	x0, sp, #0x20
000000000047eebc	bl	__ZN2cs11csTokenizerD2Ev
000000000047eec0	sub	x8, x29, #0x38
000000000047eec4	str	x8, [sp, #0x20]
000000000047eec8	add	x0, sp, #0x20
000000000047eecc	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000047eed0	mov	x0, x19
000000000047eed4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `csVersion::ToString() const`

- **符号原名**：`__ZNK9csVersion8ToStringEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：57 行

```asm
000000000047eedc	sub	sp, sp, #0x150
000000000047eee0	stp	x22, x21, [sp, #0x120]
000000000047eee4	stp	x20, x19, [sp, #0x130]
000000000047eee8	stp	x29, x30, [sp, #0x140]
000000000047eeec	add	x29, sp, #0x140
000000000047eef0	mov	x20, x0
000000000047eef4	mov	x19, x8
000000000047eef8	add	x21, sp, #0x8
000000000047eefc	add	x0, sp, #0x8
000000000047ef00	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
000000000047ef04	add	x0, x21, #0x10
000000000047ef08	ldr	w1, [x20]
000000000047ef0c	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000047ef10	adrp	x1, 1179 ; 0x919000
000000000047ef14	add	x1, x1, #0xc5f ; literal pool for: "."
000000000047ef18	mov	w2, #0x1
000000000047ef1c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000047ef20	ldr	w1, [x20, #0x4]
000000000047ef24	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000047ef28	add	x21, sp, #0x8
000000000047ef2c	add	x20, x21, #0x18
000000000047ef30	mov	x8, x19
000000000047ef34	mov	x0, x20
000000000047ef38	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
000000000047ef3c	adrp	x19, 1370 ; 0x9d8000
000000000047ef40	add	x19, x19, #0x860
000000000047ef44	ldr	x8, [x19]
000000000047ef48	str	x8, [sp, #0x8]
000000000047ef4c	ldur	x8, [x8, #-0x18]
000000000047ef50	ldp	x9, x10, [x19, #0x40]
000000000047ef54	str	x9, [x21, x8]
000000000047ef58	adrp	x8, 1370 ; 0x9d8000
000000000047ef5c	add	x8, x8, #0x750
000000000047ef60	add	x8, x8, #0x10
000000000047ef64	stp	x10, x8, [sp, #0x18]
000000000047ef68	ldrsb	w8, [sp, #0x77]
000000000047ef6c	tbz	w8, #0x1f, 0x47ef78
000000000047ef70	ldr	x0, [sp, #0x60]
000000000047ef74	bl	0x889280 ; symbol stub for: __ZdlPv
000000000047ef78	mov	x0, x20
000000000047ef7c	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
000000000047ef80	add	x1, x19, #0x8
000000000047ef84	add	x19, sp, #0x8
000000000047ef88	add	x0, sp, #0x8
000000000047ef8c	bl	0x88901c ; symbol stub for: __ZNSt3__114basic_iostreamIcNS_11char_traitsIcEEED2Ev
000000000047ef90	add	x0, x19, #0x80
000000000047ef94	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000047ef98	ldp	x29, x30, [sp, #0x140]
000000000047ef9c	ldp	x20, x19, [sp, #0x130]
000000000047efa0	ldp	x22, x21, [sp, #0x120]
000000000047efa4	add	sp, sp, #0x150
000000000047efa8	ret
000000000047efac	mov	x19, x0
000000000047efb0	add	x0, sp, #0x8
000000000047efb4	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
000000000047efb8	mov	x0, x19
000000000047efbc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```


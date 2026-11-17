# 类反汇编规范：`cceConnection`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase/CoreChemistry`
- **方法总数**：31

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `cceConnection::DataWithID::DataWithID(cceNode*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::vector<unsigned int, std::__1::allocator<unsigned int>> const&, cceConnection::cceMonomerAttachmentTypes)` | 51 | Complex |
| `cceConnection::DataWithID::DataWithID(cceNode*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::vector<unsigned int, std::__1::allocator<unsigned int>> const&, cceConnection::cceMonomerAttachmentTypes)` | 51 | Complex |
| `cceConnection::DataWithLabel::DataWithLabel(cceNode*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>&, cceConnection::cceMonomerAttachmentTypes)` | 54 | Complex |
| `cceConnection::Dump(unsigned long, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, bool) const` | 82 | Complex |
| `cceConnection::Data::Dump(unsigned long, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, bool) const` | 51 | Complex |
| `cceConnection::Data::GetHELMStringComponents(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 19 | Medium |
| `cceConnection::DataWithID::Dump(unsigned long, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, bool) const` | 118 | Complex |
| `cceConnection::DataWithID::GetHELMStringComponents(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 148 | Complex |
| `cceConnection::DataWithLabel::Dump(unsigned long, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, bool) const` | 129 | Complex |
| `cceConnection::DataWithLabel::GetHELMStringComponents(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 170 | Complex |
| `cceConnection::GenerateHELMString(std::__1::basic_ostringstream<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const` | 154 | Complex |
| `cceConnection::Data::~Data()` | 15 | Medium |
| `cceConnection::Data::~Data()` | 15 | Medium |
| `cceConnection::Data::GetType() const` | 2 | Trivial/Inline |
| `cceConnection::Data::GetTypePlusBases() const` | 8 | Medium |
| `cceConnection::DataWithID::~DataWithID()` | 1 | Trivial/Inline |
| `cceConnection::DataWithID::~DataWithID()` | 5 | Medium |
| `cceConnection::DataWithID::GetType() const` | 2 | Trivial/Inline |
| `cceConnection::DataWithID::GetTypePlusBases() const` | 8 | Medium |
| `cceConnection::DataWithLabel::~DataWithLabel()` | 1 | Trivial/Inline |
| `cceConnection::DataWithLabel::~DataWithLabel()` | 5 | Medium |
| `cceConnection::DataWithLabel::GetType() const` | 2 | Trivial/Inline |
| `cceConnection::DataWithLabel::GetTypePlusBases() const` | 8 | Medium |
| `cceConnection::~cceConnection()` | 1 | Trivial/Inline |
| `cceConnection::~cceConnection()` | 5 | Medium |
| `cceConnection::GetType() const` | 2 | Trivial/Inline |
| `cceConnection::GetTypePlusBases() const` | 3 | Trivial/Inline |
| `cceConnection::DataWithID::~DataWithID()` | 22 | Medium |
| `cceConnection::DataWithLabel::~DataWithLabel()` | 24 | Medium |
| `cceConnection::~cceConnection()` | 29 | Medium |
| `cceConnection::GenerateHELMString(std::__1::basic_ostringstream<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const (.cold.1)` | 15 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `cceConnection::DataWithLabel::GetHELMStringComponents(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)`

- **符号原名**：`__ZN13cceConnection13DataWithLabel23GetHELMStringComponentsERNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES8_S8_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：170 行

```asm
000000000054aa94	sub	sp, sp, #0x170
000000000054aa98	stp	x28, x27, [sp, #0x120]
000000000054aa9c	stp	x24, x23, [sp, #0x130]
000000000054aaa0	stp	x22, x21, [sp, #0x140]
000000000054aaa4	stp	x20, x19, [sp, #0x150]
000000000054aaa8	stp	x29, x30, [sp, #0x160]
000000000054aaac	add	x29, sp, #0x160
000000000054aab0	mov	x20, x0
000000000054aab4	ldr	x0, [x0, #0x8]
000000000054aab8	cbz	x0, 0x54acc4
000000000054aabc	mov	x21, x3
000000000054aac0	mov	x19, x2
000000000054aac4	mov	x22, x1
000000000054aac8	adrp	x1, 1140 ; 0x9be000
000000000054aacc	add	x1, x1, #0xd60
000000000054aad0	adrp	x2, 1151 ; 0x9c9000
000000000054aad4	add	x2, x2, #0x820
000000000054aad8	mov	x3, #0x0
000000000054aadc	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000054aae0	cbz	x0, 0x54acc4
000000000054aae4	add	x1, x0, #0x8
000000000054aae8	mov	x0, x22
000000000054aaec	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000054aaf0	add	x1, x20, #0x10
000000000054aaf4	mov	x0, x21
000000000054aaf8	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000054aafc	ldr	w8, [x20, #0x40]
000000000054ab00	cbz	w8, 0x54ab2c
000000000054ab04	cmp	w8, #0x1
000000000054ab08	b.eq	0x54acdc
000000000054ab0c	cmp	w8, #0x2
000000000054ab10	b.ne	0x54aca8
000000000054ab14	mov	w0, #0x18
000000000054ab18	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000054ab1c	mov	x20, x0
000000000054ab20	mov	w1, #0x7
000000000054ab24	bl	__ZN12cceExceptionC1E12cceErrorCode
000000000054ab28	b	0x54acf0
000000000054ab2c	add	x0, sp, #0x18
000000000054ab30	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
000000000054ab34	ldp	x8, x10, [x20, #0x28]
000000000054ab38	sub	x9, x10, x8
000000000054ab3c	asr	x9, x9, #3
000000000054ab40	mov	x11, #-0x5555555555555556
000000000054ab44	movk	x11, #0xaaab
000000000054ab48	mul	x9, x9, x11
000000000054ab4c	cmp	x9, #0x2
000000000054ab50	b.lo	0x54ab80
000000000054ab54	adrp	x1, 976 ; 0x91a000
000000000054ab58	add	x1, x1, #0x5df ; literal pool for: "("
000000000054ab5c	add	x0, sp, #0x18
000000000054ab60	mov	w2, #0x1
000000000054ab64	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000054ab68	ldp	x8, x10, [x20, #0x28]
000000000054ab6c	sub	x9, x10, x8
000000000054ab70	asr	x9, x9, #3
000000000054ab74	mov	x11, #-0x5555555555555556
000000000054ab78	movk	x11, #0xaaab
000000000054ab7c	mul	x9, x9, x11
000000000054ab80	cmp	x10, x8
000000000054ab84	b.eq	0x54abfc
000000000054ab88	mov	x22, #0x0
000000000054ab8c	mov	x23, #0x0
000000000054ab90	mov	x24, #-0x5555555555555556
000000000054ab94	movk	x24, #0xaaab
000000000054ab98	adrp	x21, 973 ; 0x917000
000000000054ab9c	add	x21, x21, #0x859 ; literal pool for: ","
000000000054aba0	cbz	x23, 0x54abb8
000000000054aba4	add	x0, sp, #0x18
000000000054aba8	mov	x1, x21
000000000054abac	mov	w2, #0x1
000000000054abb0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000054abb4	ldr	x8, [x20, #0x28]
000000000054abb8	add	x8, x8, x22
000000000054abbc	ldrb	w9, [x8, #0x17]
000000000054abc0	sxtb	w10, w9
000000000054abc4	ldp	x11, x12, [x8]
000000000054abc8	cmp	w10, #0x0
000000000054abcc	csel	x1, x11, x8, lt
000000000054abd0	csel	x2, x12, x9, lt
000000000054abd4	add	x0, sp, #0x18
000000000054abd8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000054abdc	add	x23, x23, #0x1
000000000054abe0	ldp	x8, x9, [x20, #0x28]
000000000054abe4	sub	x9, x9, x8
000000000054abe8	asr	x9, x9, #3
000000000054abec	mul	x9, x9, x24
000000000054abf0	add	x22, x22, #0x18
000000000054abf4	cmp	x9, x23
000000000054abf8	b.hi	0x54aba0
000000000054abfc	cmp	x9, #0x1
000000000054ac00	b.ls	0x54ac18
000000000054ac04	adrp	x1, 972 ; 0x916000
000000000054ac08	add	x1, x1, #0x395 ; literal pool for: ")"
000000000054ac0c	add	x0, sp, #0x18
000000000054ac10	mov	w2, #0x1
000000000054ac14	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000054ac18	add	x8, sp, #0x18
000000000054ac1c	add	x20, x8, #0x8
000000000054ac20	mov	x8, sp
000000000054ac24	mov	x0, x20
000000000054ac28	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
000000000054ac2c	ldrsb	w8, [x19, #0x17]
000000000054ac30	tbz	w8, #0x1f, 0x54ac3c
000000000054ac34	ldr	x0, [x19]
000000000054ac38	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054ac3c	ldr	q0, [sp]
000000000054ac40	str	q0, [x19]
000000000054ac44	ldr	x8, [sp, #0x10]
000000000054ac48	str	x8, [x19, #0x10]
000000000054ac4c	adrp	x19, 1166 ; 0x9d8000
000000000054ac50	add	x19, x19, #0x6c8
000000000054ac54	ldr	x8, [x19]
000000000054ac58	str	x8, [sp, #0x18]
000000000054ac5c	ldr	x9, [x19, #0x18]
000000000054ac60	ldur	x8, [x8, #-0x18]
000000000054ac64	add	x21, sp, #0x18
000000000054ac68	str	x9, [x21, x8]
000000000054ac6c	adrp	x8, 1166 ; 0x9d8000
000000000054ac70	add	x8, x8, #0x750
000000000054ac74	add	x8, x8, #0x10
000000000054ac78	str	x8, [sp, #0x20]
000000000054ac7c	ldrsb	w8, [sp, #0x77]
000000000054ac80	tbz	w8, #0x1f, 0x54ac8c
000000000054ac84	ldr	x0, [sp, #0x60]
000000000054ac88	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054ac8c	mov	x0, x20
000000000054ac90	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
000000000054ac94	add	x1, x19, #0x8
000000000054ac98	add	x0, sp, #0x18
000000000054ac9c	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
000000000054aca0	add	x0, x21, #0x70
000000000054aca4	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000054aca8	ldp	x29, x30, [sp, #0x160]
000000000054acac	ldp	x20, x19, [sp, #0x150]
000000000054acb0	ldp	x22, x21, [sp, #0x140]
000000000054acb4	ldp	x24, x23, [sp, #0x130]
000000000054acb8	ldp	x28, x27, [sp, #0x120]
000000000054acbc	add	sp, sp, #0x170
000000000054acc0	ret
000000000054acc4	mov	w0, #0x18
000000000054acc8	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000054accc	mov	x20, x0
000000000054acd0	mov	w1, #0xb
000000000054acd4	bl	__ZN12cceExceptionC1E12cceErrorCode
000000000054acd8	b	0x54acf0
000000000054acdc	mov	w0, #0x18
000000000054ace0	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000054ace4	mov	x20, x0
000000000054ace8	mov	w1, #0x7
000000000054acec	bl	__ZN12cceExceptionC1E12cceErrorCode
000000000054acf0	adrp	x1, 1141 ; 0x9bf000
000000000054acf4	add	x1, x1, #0x668
000000000054acf8	adrp	x2, -1110 ; 0xf4000
000000000054acfc	add	x2, x2, #0x5b4
000000000054ad00	mov	x0, x20
000000000054ad04	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000054ad08	b	0x54ad18
000000000054ad0c	b	0x54ad18
000000000054ad10	b	0x54ad28
000000000054ad14	b	0x54ad28
000000000054ad18	mov	x19, x0
000000000054ad1c	mov	x0, x20
000000000054ad20	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000054ad24	b	0x54ad34
000000000054ad28	mov	x19, x0
000000000054ad2c	add	x0, sp, #0x18
000000000054ad30	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
000000000054ad34	mov	x0, x19
000000000054ad38	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceConnection::GenerateHELMString(std::__1::basic_ostringstream<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const`

- **符号原名**：`__ZNK13cceConnection18GenerateHELMStringERNSt3__119basic_ostringstreamIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：154 行

```asm
000000000054ad3c	sub	sp, sp, #0xb0
000000000054ad40	stp	x20, x19, [sp, #0x90]
000000000054ad44	stp	x29, x30, [sp, #0xa0]
000000000054ad48	add	x29, sp, #0xa0
000000000054ad4c	mov	x19, x1
000000000054ad50	mov	x20, x0
000000000054ad54	stp	xzr, xzr, [x29, #-0x28]
000000000054ad58	stur	xzr, [x29, #-0x18]
000000000054ad5c	stp	xzr, xzr, [x29, #-0x40]
000000000054ad60	stur	xzr, [x29, #-0x30]
000000000054ad64	stp	xzr, xzr, [sp, #0x50]
000000000054ad68	str	xzr, [sp, #0x48]
000000000054ad6c	ldr	x0, [x0, #0x38]
000000000054ad70	ldr	x8, [x0]
000000000054ad74	ldr	x8, [x8, #0x28]
000000000054ad78	sub	x1, x29, #0x28
000000000054ad7c	sub	x2, x29, #0x40
000000000054ad80	add	x3, sp, #0x48
000000000054ad84	blr	x8
000000000054ad88	stp	xzr, xzr, [sp, #0x30]
000000000054ad8c	str	xzr, [sp, #0x40]
000000000054ad90	stp	xzr, xzr, [sp, #0x18]
000000000054ad94	str	xzr, [sp, #0x28]
000000000054ad98	stp	xzr, xzr, [sp, #0x8]
000000000054ad9c	str	xzr, [sp]
000000000054ada0	ldr	x0, [x20, #0x40]
000000000054ada4	ldr	x8, [x0]
000000000054ada8	ldr	x8, [x8, #0x28]
000000000054adac	add	x1, sp, #0x30
000000000054adb0	add	x2, sp, #0x18
000000000054adb4	mov	x3, sp
000000000054adb8	blr	x8
000000000054adbc	ldurb	w8, [x29, #-0x11]
000000000054adc0	sxtb	w9, w8
000000000054adc4	ldp	x10, x11, [x29, #-0x28]
000000000054adc8	cmp	w9, #0x0
000000000054adcc	sub	x9, x29, #0x28
000000000054add0	csel	x1, x10, x9, lt
000000000054add4	csel	x2, x11, x8, lt
000000000054add8	mov	x0, x19
000000000054addc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000054ade0	adrp	x1, 973 ; 0x917000
000000000054ade4	add	x1, x1, #0x859 ; literal pool for: ","
000000000054ade8	mov	w2, #0x1
000000000054adec	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000054adf0	ldrb	w8, [sp, #0x47]
000000000054adf4	sxtb	w9, w8
000000000054adf8	ldp	x10, x11, [sp, #0x30]
000000000054adfc	cmp	w9, #0x0
000000000054ae00	add	x9, sp, #0x30
000000000054ae04	csel	x1, x10, x9, lt
000000000054ae08	csel	x2, x11, x8, lt
000000000054ae0c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000054ae10	adrp	x1, 973 ; 0x917000
000000000054ae14	add	x1, x1, #0x859 ; literal pool for: ","
000000000054ae18	mov	w2, #0x1
000000000054ae1c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000054ae20	ldurb	w8, [x29, #-0x29]
000000000054ae24	sxtb	w9, w8
000000000054ae28	ldp	x10, x11, [x29, #-0x40]
000000000054ae2c	cmp	w9, #0x0
000000000054ae30	sub	x9, x29, #0x40
000000000054ae34	csel	x1, x10, x9, lt
000000000054ae38	csel	x2, x11, x8, lt
000000000054ae3c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000054ae40	adrp	x1, 974 ; 0x918000
000000000054ae44	add	x1, x1, #0x660 ; literal pool for: ":"
000000000054ae48	mov	w2, #0x1
000000000054ae4c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000054ae50	ldrb	w8, [sp, #0x5f]
000000000054ae54	sxtb	w9, w8
000000000054ae58	ldp	x10, x11, [sp, #0x48]
000000000054ae5c	cmp	w9, #0x0
000000000054ae60	add	x9, sp, #0x48
000000000054ae64	csel	x1, x10, x9, lt
000000000054ae68	csel	x2, x11, x8, lt
000000000054ae6c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000054ae70	adrp	x1, 974 ; 0x918000
000000000054ae74	add	x1, x1, #0xe77 ; literal pool for: "-"
000000000054ae78	mov	w2, #0x1
000000000054ae7c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000054ae80	ldrb	w8, [sp, #0x2f]
000000000054ae84	sxtb	w9, w8
000000000054ae88	ldp	x10, x11, [sp, #0x18]
000000000054ae8c	cmp	w9, #0x0
000000000054ae90	add	x9, sp, #0x18
000000000054ae94	csel	x1, x10, x9, lt
000000000054ae98	csel	x2, x11, x8, lt
000000000054ae9c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000054aea0	adrp	x1, 974 ; 0x918000
000000000054aea4	add	x1, x1, #0x660 ; literal pool for: ":"
000000000054aea8	mov	w2, #0x1
000000000054aeac	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000054aeb0	ldrb	w8, [sp, #0x17]
000000000054aeb4	sxtb	w9, w8
000000000054aeb8	ldp	x10, x11, [sp]
000000000054aebc	cmp	w9, #0x0
000000000054aec0	mov	x9, sp
000000000054aec4	csel	x1, x10, x9, lt
000000000054aec8	csel	x2, x11, x8, lt
000000000054aecc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000054aed0	ldrsb	w8, [sp, #0x17]
000000000054aed4	tbz	w8, #0x1f, 0x54aee0
000000000054aed8	ldr	x0, [sp]
000000000054aedc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054aee0	ldrsb	w8, [sp, #0x2f]
000000000054aee4	tbz	w8, #0x1f, 0x54aef0
000000000054aee8	ldr	x0, [sp, #0x18]
000000000054aeec	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054aef0	ldrsb	w8, [sp, #0x47]
000000000054aef4	tbz	w8, #0x1f, 0x54af00
000000000054aef8	ldr	x0, [sp, #0x30]
000000000054aefc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054af00	ldrsb	w8, [sp, #0x5f]
000000000054af04	tbz	w8, #0x1f, 0x54af10
000000000054af08	ldr	x0, [sp, #0x48]
000000000054af0c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054af10	ldursb	w8, [x29, #-0x29]
000000000054af14	tbz	w8, #0x1f, 0x54af20
000000000054af18	ldur	x0, [x29, #-0x40]
000000000054af1c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054af20	ldursb	w8, [x29, #-0x11]
000000000054af24	tbz	w8, #0x1f, 0x54af30
000000000054af28	ldur	x0, [x29, #-0x28]
000000000054af2c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054af30	ldp	x29, x30, [sp, #0xa0]
000000000054af34	ldp	x20, x19, [sp, #0x90]
000000000054af38	add	sp, sp, #0xb0
000000000054af3c	ret
000000000054af40	mov	x19, x0
000000000054af44	b	0x54af6c
000000000054af48	mov	x19, x0
000000000054af4c	ldrsb	w8, [sp, #0x17]
000000000054af50	tbz	w8, #0x1f, 0x54af5c
000000000054af54	ldr	x0, [sp]
000000000054af58	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054af5c	mov	x0, sp
000000000054af60	add	x1, sp, #0x18
000000000054af64	add	x2, sp, #0x30
000000000054af68	bl	__ZNK13cceConnection18GenerateHELMStringERNSt3__119basic_ostringstreamIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE.cold.1
000000000054af6c	ldrsb	w8, [sp, #0x5f]
000000000054af70	tbz	w8, #0x1f, 0x54af7c
000000000054af74	ldr	x0, [sp, #0x48]
000000000054af78	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054af7c	ldursb	w8, [x29, #-0x29]
000000000054af80	tbz	w8, #0x1f, 0x54af8c
000000000054af84	ldur	x0, [x29, #-0x40]
000000000054af88	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054af8c	ldursb	w8, [x29, #-0x11]
000000000054af90	tbz	w8, #0x1f, 0x54af9c
000000000054af94	ldur	x0, [x29, #-0x28]
000000000054af98	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054af9c	mov	x0, x19
000000000054afa0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceConnection::DataWithID::GetHELMStringComponents(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)`

- **符号原名**：`__ZN13cceConnection10DataWithID23GetHELMStringComponentsERNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES8_S8_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：148 行

```asm
000000000054a640	sub	sp, sp, #0x160
000000000054a644	stp	x28, x27, [sp, #0x120]
000000000054a648	stp	x22, x21, [sp, #0x130]
000000000054a64c	stp	x20, x19, [sp, #0x140]
000000000054a650	stp	x29, x30, [sp, #0x150]
000000000054a654	add	x29, sp, #0x150
000000000054a658	mov	x20, x0
000000000054a65c	ldr	x0, [x0, #0x8]
000000000054a660	cbz	x0, 0x54a818
000000000054a664	mov	x21, x3
000000000054a668	mov	x19, x2
000000000054a66c	mov	x22, x1
000000000054a670	adrp	x1, 1140 ; 0x9be000
000000000054a674	add	x1, x1, #0xd60
000000000054a678	adrp	x2, 1151 ; 0x9c9000
000000000054a67c	add	x2, x2, #0x820
000000000054a680	mov	x3, #0x0
000000000054a684	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000054a688	cbz	x0, 0x54a818
000000000054a68c	add	x1, x0, #0x8
000000000054a690	mov	x0, x22
000000000054a694	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000054a698	add	x1, x20, #0x10
000000000054a69c	mov	x0, x21
000000000054a6a0	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000054a6a4	ldr	w8, [x20, #0x40]
000000000054a6a8	cbz	w8, 0x54a6d4
000000000054a6ac	cmp	w8, #0x1
000000000054a6b0	b.eq	0x54a830
000000000054a6b4	cmp	w8, #0x2
000000000054a6b8	b.ne	0x54a800
000000000054a6bc	mov	w0, #0x18
000000000054a6c0	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000054a6c4	mov	x20, x0
000000000054a6c8	mov	w1, #0x7
000000000054a6cc	bl	__ZN12cceExceptionC1E12cceErrorCode
000000000054a6d0	b	0x54a844
000000000054a6d4	add	x0, sp, #0x18
000000000054a6d8	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
000000000054a6dc	ldp	x8, x9, [x20, #0x28]
000000000054a6e0	sub	x9, x9, x8
000000000054a6e4	cmp	x9, #0x5
000000000054a6e8	b.lo	0x54a708
000000000054a6ec	adrp	x1, 976 ; 0x91a000
000000000054a6f0	add	x1, x1, #0x5df ; literal pool for: "("
000000000054a6f4	add	x0, sp, #0x18
000000000054a6f8	mov	w2, #0x1
000000000054a6fc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000054a700	ldp	x8, x9, [x20, #0x28]
000000000054a704	sub	x9, x9, x8
000000000054a708	cbz	x9, 0x54a770
000000000054a70c	mov	x22, #0x0
000000000054a710	adrp	x21, 973 ; 0x917000
000000000054a714	add	x21, x21, #0x859 ; literal pool for: ","
000000000054a718	cbz	x22, 0x54a730
000000000054a71c	add	x0, sp, #0x18
000000000054a720	mov	x1, x21
000000000054a724	mov	w2, #0x1
000000000054a728	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000054a72c	ldr	x8, [x20, #0x28]
000000000054a730	ldr	w8, [x8, x22, lsl #2]
000000000054a734	add	w1, w8, #0x1
000000000054a738	add	x0, sp, #0x18
000000000054a73c	bl	0x888f8c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEj
000000000054a740	add	x22, x22, #0x1
000000000054a744	ldp	x8, x9, [x20, #0x28]
000000000054a748	sub	x9, x9, x8
000000000054a74c	cmp	x22, x9, asr #2
000000000054a750	b.lo	0x54a718
000000000054a754	cmp	x9, #0x4
000000000054a758	b.ls	0x54a770
000000000054a75c	adrp	x1, 972 ; 0x916000
000000000054a760	add	x1, x1, #0x395 ; literal pool for: ")"
000000000054a764	add	x0, sp, #0x18
000000000054a768	mov	w2, #0x1
000000000054a76c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000054a770	add	x8, sp, #0x18
000000000054a774	add	x20, x8, #0x8
000000000054a778	mov	x8, sp
000000000054a77c	mov	x0, x20
000000000054a780	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
000000000054a784	ldrsb	w8, [x19, #0x17]
000000000054a788	tbz	w8, #0x1f, 0x54a794
000000000054a78c	ldr	x0, [x19]
000000000054a790	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054a794	ldr	q0, [sp]
000000000054a798	str	q0, [x19]
000000000054a79c	ldr	x8, [sp, #0x10]
000000000054a7a0	str	x8, [x19, #0x10]
000000000054a7a4	adrp	x19, 1166 ; 0x9d8000
000000000054a7a8	add	x19, x19, #0x6c8
000000000054a7ac	ldr	x8, [x19]
000000000054a7b0	str	x8, [sp, #0x18]
000000000054a7b4	ldr	x9, [x19, #0x18]
000000000054a7b8	ldur	x8, [x8, #-0x18]
000000000054a7bc	add	x21, sp, #0x18
000000000054a7c0	str	x9, [x21, x8]
000000000054a7c4	adrp	x8, 1166 ; 0x9d8000
000000000054a7c8	add	x8, x8, #0x750
000000000054a7cc	add	x8, x8, #0x10
000000000054a7d0	str	x8, [sp, #0x20]
000000000054a7d4	ldrsb	w8, [sp, #0x77]
000000000054a7d8	tbz	w8, #0x1f, 0x54a7e4
000000000054a7dc	ldr	x0, [sp, #0x60]
000000000054a7e0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054a7e4	mov	x0, x20
000000000054a7e8	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
000000000054a7ec	add	x1, x19, #0x8
000000000054a7f0	add	x0, sp, #0x18
000000000054a7f4	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
000000000054a7f8	add	x0, x21, #0x70
000000000054a7fc	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000054a800	ldp	x29, x30, [sp, #0x150]
000000000054a804	ldp	x20, x19, [sp, #0x140]
000000000054a808	ldp	x22, x21, [sp, #0x130]
000000000054a80c	ldp	x28, x27, [sp, #0x120]
000000000054a810	add	sp, sp, #0x160
000000000054a814	ret
000000000054a818	mov	w0, #0x18
000000000054a81c	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000054a820	mov	x20, x0
000000000054a824	mov	w1, #0xb
000000000054a828	bl	__ZN12cceExceptionC1E12cceErrorCode
000000000054a82c	b	0x54a844
000000000054a830	mov	w0, #0x18
000000000054a834	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000054a838	mov	x20, x0
000000000054a83c	mov	w1, #0x7
000000000054a840	bl	__ZN12cceExceptionC1E12cceErrorCode
000000000054a844	adrp	x1, 1141 ; 0x9bf000
000000000054a848	add	x1, x1, #0x668
000000000054a84c	adrp	x2, -1110 ; 0xf4000
000000000054a850	add	x2, x2, #0x5b4
000000000054a854	mov	x0, x20
000000000054a858	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000054a85c	b	0x54a86c
000000000054a860	b	0x54a86c
000000000054a864	b	0x54a87c
000000000054a868	b	0x54a87c
000000000054a86c	mov	x19, x0
000000000054a870	mov	x0, x20
000000000054a874	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000054a878	b	0x54a888
000000000054a87c	mov	x19, x0
000000000054a880	add	x0, sp, #0x18
000000000054a884	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
000000000054a888	mov	x0, x19
000000000054a88c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceConnection::DataWithLabel::Dump(unsigned long, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, bool) const`

- **符号原名**：`__ZNK13cceConnection13DataWithLabel4DumpEmRNSt3__113basic_ostreamIcNS1_11char_traitsIcEEEEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：129 行

```asm
000000000054a890	sub	sp, sp, #0x70
000000000054a894	stp	x24, x23, [sp, #0x30]
000000000054a898	stp	x22, x21, [sp, #0x40]
000000000054a89c	stp	x20, x19, [sp, #0x50]
000000000054a8a0	stp	x29, x30, [sp, #0x60]
000000000054a8a4	add	x29, sp, #0x60
000000000054a8a8	mov	x22, x3
000000000054a8ac	mov	x20, x2
000000000054a8b0	mov	x21, x1
000000000054a8b4	mov	x19, x0
000000000054a8b8	mov	w3, #0x0
000000000054a8bc	bl	__ZNK13cceConnection4Data4DumpEmRNSt3__113basic_ostreamIcNS1_11char_traitsIcEEEEb
000000000054a8c0	add	x23, sp, #0x18
000000000054a8c4	add	x0, sp, #0x18
000000000054a8c8	mov	x1, x21
000000000054a8cc	mov	w2, #0x20
000000000054a8d0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006Emc
000000000054a8d4	ldrb	w8, [sp, #0x2f]
000000000054a8d8	sxtb	w9, w8
000000000054a8dc	ldp	x10, x11, [sp, #0x18]
000000000054a8e0	cmp	w9, #0x0
000000000054a8e4	csel	x1, x10, x23, lt
000000000054a8e8	csel	x2, x11, x8, lt
000000000054a8ec	mov	x0, x20
000000000054a8f0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000054a8f4	adrp	x1, 996 ; 0x92e000
000000000054a8f8	add	x1, x1, #0x83c ; literal pool for: "Connection Data With Label: "
000000000054a8fc	mov	w2, #0x1c
000000000054a900	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000054a904	tbnz	w22, #0x0, 0x54aa30
000000000054a908	ldrb	w8, [sp, #0x2f]
000000000054a90c	sxtb	w9, w8
000000000054a910	ldp	x10, x11, [sp, #0x18]
000000000054a914	cmp	w9, #0x0
000000000054a918	add	x9, sp, #0x18
000000000054a91c	csel	x1, x10, x9, lt
000000000054a920	csel	x2, x11, x8, lt
000000000054a924	mov	x0, x20
000000000054a928	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000054a92c	adrp	x1, 974 ; 0x918000
000000000054a930	add	x1, x1, #0xff8 ; literal pool for: "\n"
000000000054a934	mov	w2, #0x1
000000000054a938	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000054a93c	add	x1, x21, #0x3
000000000054a940	mov	x21, sp
000000000054a944	mov	x0, sp
000000000054a948	mov	w2, #0x20
000000000054a94c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006Emc
000000000054a950	ldrb	w8, [sp, #0x17]
000000000054a954	sxtb	w9, w8
000000000054a958	ldp	x10, x11, [sp]
000000000054a95c	cmp	w9, #0x0
000000000054a960	csel	x1, x10, x21, lt
000000000054a964	csel	x2, x11, x8, lt
000000000054a968	mov	x0, x20
000000000054a96c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000054a970	adrp	x1, 996 ; 0x92e000
000000000054a974	add	x1, x1, #0x859 ; literal pool for: "MonomerLabels(s): "
000000000054a978	mov	w2, #0x12
000000000054a97c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000054a980	ldp	x8, x9, [x19, #0x28]
000000000054a984	cmp	x9, x8
000000000054a988	b.eq	0x54a9f4
000000000054a98c	mov	x22, #0x0
000000000054a990	mov	x23, #0x0
000000000054a994	mov	x24, #-0x5555555555555556
000000000054a998	movk	x24, #0xaaab
000000000054a99c	adrp	x21, 971 ; 0x915000
000000000054a9a0	add	x21, x21, #0x6c1 ; literal pool for: " "
000000000054a9a4	add	x8, x8, x22
000000000054a9a8	ldrb	w9, [x8, #0x17]
000000000054a9ac	sxtb	w10, w9
000000000054a9b0	ldp	x11, x12, [x8]
000000000054a9b4	cmp	w10, #0x0
000000000054a9b8	csel	x1, x11, x8, lt
000000000054a9bc	csel	x2, x12, x9, lt
000000000054a9c0	mov	x0, x20
000000000054a9c4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000054a9c8	mov	x1, x21
000000000054a9cc	mov	w2, #0x1
000000000054a9d0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000054a9d4	add	x23, x23, #0x1
000000000054a9d8	ldp	x8, x9, [x19, #0x28]
000000000054a9dc	sub	x9, x9, x8
000000000054a9e0	asr	x9, x9, #3
000000000054a9e4	mul	x9, x9, x24
000000000054a9e8	add	x22, x22, #0x18
000000000054a9ec	cmp	x23, x9
000000000054a9f0	b.lo	0x54a9a4
000000000054a9f4	adrp	x1, 996 ; 0x92e000
000000000054a9f8	add	x1, x1, #0x828 ; literal pool for: ": Attachment Type: "
000000000054a9fc	mov	x0, x20
000000000054aa00	mov	w2, #0x13
000000000054aa04	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000054aa08	ldr	w1, [x19, #0x40]
000000000054aa0c	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000054aa10	adrp	x1, 974 ; 0x918000
000000000054aa14	add	x1, x1, #0xff8 ; literal pool for: "\n"
000000000054aa18	mov	w2, #0x1
000000000054aa1c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000054aa20	ldrsb	w8, [sp, #0x17]
000000000054aa24	tbz	w8, #0x1f, 0x54aa30
000000000054aa28	ldr	x0, [sp]
000000000054aa2c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054aa30	ldrsb	w8, [sp, #0x2f]
000000000054aa34	tbz	w8, #0x1f, 0x54aa40
000000000054aa38	ldr	x0, [sp, #0x18]
000000000054aa3c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054aa40	ldp	x29, x30, [sp, #0x60]
000000000054aa44	ldp	x20, x19, [sp, #0x50]
000000000054aa48	ldp	x22, x21, [sp, #0x40]
000000000054aa4c	ldp	x24, x23, [sp, #0x30]
000000000054aa50	add	sp, sp, #0x70
000000000054aa54	ret
000000000054aa58	b	0x54aa60
000000000054aa5c	b	0x54aa68
000000000054aa60	mov	x19, x0
000000000054aa64	b	0x54aa7c
000000000054aa68	mov	x19, x0
000000000054aa6c	ldrsb	w8, [sp, #0x17]
000000000054aa70	tbz	w8, #0x1f, 0x54aa7c
000000000054aa74	ldr	x0, [sp]
000000000054aa78	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054aa7c	ldrsb	w8, [sp, #0x2f]
000000000054aa80	tbz	w8, #0x1f, 0x54aa8c
000000000054aa84	ldr	x0, [sp, #0x18]
000000000054aa88	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054aa8c	mov	x0, x19
000000000054aa90	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceConnection::DataWithID::Dump(unsigned long, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, bool) const`

- **符号原名**：`__ZNK13cceConnection10DataWithID4DumpEmRNSt3__113basic_ostreamIcNS1_11char_traitsIcEEEEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：118 行

```asm
000000000054a468	sub	sp, sp, #0x70
000000000054a46c	stp	x24, x23, [sp, #0x30]
000000000054a470	stp	x22, x21, [sp, #0x40]
000000000054a474	stp	x20, x19, [sp, #0x50]
000000000054a478	stp	x29, x30, [sp, #0x60]
000000000054a47c	add	x29, sp, #0x60
000000000054a480	mov	x22, x3
000000000054a484	mov	x20, x2
000000000054a488	mov	x21, x1
000000000054a48c	mov	x19, x0
000000000054a490	mov	w3, #0x0
000000000054a494	bl	__ZNK13cceConnection4Data4DumpEmRNSt3__113basic_ostreamIcNS1_11char_traitsIcEEEEb
000000000054a498	add	x21, x21, #0x3
000000000054a49c	add	x23, sp, #0x18
000000000054a4a0	add	x0, sp, #0x18
000000000054a4a4	mov	x1, x21
000000000054a4a8	mov	w2, #0x20
000000000054a4ac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006Emc
000000000054a4b0	ldrb	w8, [sp, #0x2f]
000000000054a4b4	sxtb	w9, w8
000000000054a4b8	ldp	x10, x11, [sp, #0x18]
000000000054a4bc	cmp	w9, #0x0
000000000054a4c0	csel	x1, x10, x23, lt
000000000054a4c4	csel	x2, x11, x8, lt
000000000054a4c8	mov	x0, x20
000000000054a4cc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000054a4d0	adrp	x1, 996 ; 0x92e000
000000000054a4d4	add	x1, x1, #0x7ff ; literal pool for: "Connection Data With ID: "
000000000054a4d8	mov	w2, #0x19
000000000054a4dc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000054a4e0	tbnz	w22, #0x0, 0x54a5dc
000000000054a4e4	ldrb	w8, [sp, #0x2f]
000000000054a4e8	sxtb	w9, w8
000000000054a4ec	ldp	x10, x11, [sp, #0x18]
000000000054a4f0	cmp	w9, #0x0
000000000054a4f4	add	x9, sp, #0x18
000000000054a4f8	csel	x1, x10, x9, lt
000000000054a4fc	csel	x2, x11, x8, lt
000000000054a500	mov	x0, x20
000000000054a504	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000054a508	adrp	x1, 974 ; 0x918000
000000000054a50c	add	x1, x1, #0xff8 ; literal pool for: "\n"
000000000054a510	mov	w2, #0x1
000000000054a514	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000054a518	mov	x22, sp
000000000054a51c	mov	x0, sp
000000000054a520	mov	x1, x21
000000000054a524	mov	w2, #0x20
000000000054a528	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006Emc
000000000054a52c	ldrb	w8, [sp, #0x17]
000000000054a530	sxtb	w9, w8
000000000054a534	ldp	x10, x11, [sp]
000000000054a538	cmp	w9, #0x0
000000000054a53c	csel	x1, x10, x22, lt
000000000054a540	csel	x2, x11, x8, lt
000000000054a544	mov	x0, x20
000000000054a548	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000054a54c	adrp	x1, 996 ; 0x92e000
000000000054a550	add	x1, x1, #0x819 ; literal pool for: "MonomerID(s): "
000000000054a554	mov	w2, #0xe
000000000054a558	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000054a55c	ldp	x8, x9, [x19, #0x28]
000000000054a560	cmp	x9, x8
000000000054a564	b.eq	0x54a5a0
000000000054a568	mov	x22, #0x0
000000000054a56c	adrp	x21, 971 ; 0x915000
000000000054a570	add	x21, x21, #0x6c1 ; literal pool for: " "
000000000054a574	ldr	w1, [x8, x22, lsl #2]
000000000054a578	mov	x0, x20
000000000054a57c	bl	0x888f8c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEj
000000000054a580	mov	x1, x21
000000000054a584	mov	w2, #0x1
000000000054a588	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000054a58c	add	x22, x22, #0x1
000000000054a590	ldp	x8, x9, [x19, #0x28]
000000000054a594	sub	x9, x9, x8
000000000054a598	cmp	x22, x9, asr #2
000000000054a59c	b.lo	0x54a574
000000000054a5a0	adrp	x1, 996 ; 0x92e000
000000000054a5a4	add	x1, x1, #0x828 ; literal pool for: ": Attachment Type: "
000000000054a5a8	mov	x0, x20
000000000054a5ac	mov	w2, #0x13
000000000054a5b0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000054a5b4	ldr	w1, [x19, #0x40]
000000000054a5b8	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000054a5bc	adrp	x1, 974 ; 0x918000
000000000054a5c0	add	x1, x1, #0xff8 ; literal pool for: "\n"
000000000054a5c4	mov	w2, #0x1
000000000054a5c8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000054a5cc	ldrsb	w8, [sp, #0x17]
000000000054a5d0	tbz	w8, #0x1f, 0x54a5dc
000000000054a5d4	ldr	x0, [sp]
000000000054a5d8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054a5dc	ldrsb	w8, [sp, #0x2f]
000000000054a5e0	tbz	w8, #0x1f, 0x54a5ec
000000000054a5e4	ldr	x0, [sp, #0x18]
000000000054a5e8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054a5ec	ldp	x29, x30, [sp, #0x60]
000000000054a5f0	ldp	x20, x19, [sp, #0x50]
000000000054a5f4	ldp	x22, x21, [sp, #0x40]
000000000054a5f8	ldp	x24, x23, [sp, #0x30]
000000000054a5fc	add	sp, sp, #0x70
000000000054a600	ret
000000000054a604	b	0x54a60c
000000000054a608	b	0x54a614
000000000054a60c	mov	x19, x0
000000000054a610	b	0x54a628
000000000054a614	mov	x19, x0
000000000054a618	ldrsb	w8, [sp, #0x17]
000000000054a61c	tbz	w8, #0x1f, 0x54a628
000000000054a620	ldr	x0, [sp]
000000000054a624	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054a628	ldrsb	w8, [sp, #0x2f]
000000000054a62c	tbz	w8, #0x1f, 0x54a638
000000000054a630	ldr	x0, [sp, #0x18]
000000000054a634	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054a638	mov	x0, x19
000000000054a63c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceConnection::Dump(unsigned long, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, bool) const`

- **符号原名**：`__ZNK13cceConnection4DumpEmRNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：82 行

```asm
000000000054a208	sub	sp, sp, #0x60
000000000054a20c	stp	x24, x23, [sp, #0x20]
000000000054a210	stp	x22, x21, [sp, #0x30]
000000000054a214	stp	x20, x19, [sp, #0x40]
000000000054a218	stp	x29, x30, [sp, #0x50]
000000000054a21c	add	x29, sp, #0x50
000000000054a220	mov	x22, x3
000000000054a224	mov	x19, x2
000000000054a228	mov	x20, x1
000000000054a22c	mov	x21, x0
000000000054a230	add	x23, sp, #0x8
000000000054a234	add	x0, sp, #0x8
000000000054a238	mov	w2, #0x20
000000000054a23c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006Emc
000000000054a240	ldrb	w8, [sp, #0x1f]
000000000054a244	sxtb	w9, w8
000000000054a248	ldp	x10, x11, [sp, #0x8]
000000000054a24c	cmp	w9, #0x0
000000000054a250	csel	x1, x10, x23, lt
000000000054a254	csel	x2, x11, x8, lt
000000000054a258	mov	x0, x19
000000000054a25c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000054a260	adrp	x1, 996 ; 0x92e000
000000000054a264	add	x1, x1, #0x7e0 ; literal pool for: "Connection: "
000000000054a268	mov	w2, #0xc
000000000054a26c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000054a270	mov	x8, x21
000000000054a274	ldr	x9, [x8, #0x8]!
000000000054a278	ldrb	w10, [x8, #0x17]
000000000054a27c	sxtb	w11, w10
000000000054a280	ldr	x12, [x8, #0x8]
000000000054a284	cmp	w11, #0x0
000000000054a288	csel	x1, x9, x8, lt
000000000054a28c	csel	x2, x12, x10, lt
000000000054a290	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000054a294	tbnz	w22, #0x0, 0x54a30c
000000000054a298	ldrb	w8, [sp, #0x1f]
000000000054a29c	sxtb	w9, w8
000000000054a2a0	ldp	x10, x11, [sp, #0x8]
000000000054a2a4	cmp	w9, #0x0
000000000054a2a8	add	x9, sp, #0x8
000000000054a2ac	csel	x1, x10, x9, lt
000000000054a2b0	csel	x2, x11, x8, lt
000000000054a2b4	mov	x0, x19
000000000054a2b8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000054a2bc	adrp	x1, 974 ; 0x918000
000000000054a2c0	add	x1, x1, #0xff8 ; literal pool for: "\n"
000000000054a2c4	mov	w2, #0x1
000000000054a2c8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000054a2cc	ldr	x0, [x21, #0x38]
000000000054a2d0	cbz	x0, 0x54a2ec
000000000054a2d4	add	x1, x20, #0x3
000000000054a2d8	ldr	x8, [x0]
000000000054a2dc	ldr	x8, [x8, #0x10]
000000000054a2e0	mov	x2, x19
000000000054a2e4	mov	w3, #0x0
000000000054a2e8	blr	x8
000000000054a2ec	ldr	x0, [x21, #0x40]
000000000054a2f0	cbz	x0, 0x54a30c
000000000054a2f4	add	x1, x20, #0x3
000000000054a2f8	ldr	x8, [x0]
000000000054a2fc	ldr	x8, [x8, #0x10]
000000000054a300	mov	x2, x19
000000000054a304	mov	w3, #0x0
000000000054a308	blr	x8
000000000054a30c	ldrsb	w8, [sp, #0x1f]
000000000054a310	tbz	w8, #0x1f, 0x54a31c
000000000054a314	ldr	x0, [sp, #0x8]
000000000054a318	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054a31c	ldp	x29, x30, [sp, #0x50]
000000000054a320	ldp	x20, x19, [sp, #0x40]
000000000054a324	ldp	x22, x21, [sp, #0x30]
000000000054a328	ldp	x24, x23, [sp, #0x20]
000000000054a32c	add	sp, sp, #0x60
000000000054a330	ret
000000000054a334	mov	x19, x0
000000000054a338	ldrsb	w8, [sp, #0x1f]
000000000054a33c	tbz	w8, #0x1f, 0x54a348
000000000054a340	ldr	x0, [sp, #0x8]
000000000054a344	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054a348	mov	x0, x19
000000000054a34c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceConnection::DataWithLabel::DataWithLabel(cceNode*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>&, cceConnection::cceMonomerAttachmentTypes)`

- **符号原名**：`__ZN13cceConnection13DataWithLabelC2EP7cceNodeRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEERNS3_6vectorIS9_NS7_IS9_EEEENS_25cceMonomerAttachmentTypesE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：54 行

```asm
000000000035f200	stp	x24, x23, [sp, #-0x40]!
000000000035f204	stp	x22, x21, [sp, #0x10]
000000000035f208	stp	x20, x19, [sp, #0x20]
000000000035f20c	stp	x29, x30, [sp, #0x30]
000000000035f210	add	x29, sp, #0x30
000000000035f214	mov	x20, x4
000000000035f218	mov	x22, x3
000000000035f21c	mov	x19, x0
000000000035f220	str	x1, [x0, #0x8]
000000000035f224	adrp	x23, 1644 ; 0x9cb000
000000000035f228	add	x23, x23, #0x278
000000000035f22c	add	x8, x23, #0x10
000000000035f230	str	x8, [x0]
000000000035f234	add	x21, x0, #0x10
000000000035f238	ldrsb	w8, [x2, #0x17]
000000000035f23c	tbnz	w8, #0x1f, 0x35f254
000000000035f240	ldr	q0, [x2]
000000000035f244	ldr	x8, [x2, #0x10]
000000000035f248	str	x8, [x21, #0x10]
000000000035f24c	str	q0, [x21]
000000000035f250	b	0x35f260
000000000035f254	ldp	x1, x2, [x2]
000000000035f258	mov	x0, x21
000000000035f25c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000035f260	adrp	x8, 1644 ; 0x9cb000
000000000035f264	add	x8, x8, #0x320
000000000035f268	add	x8, x8, #0x10
000000000035f26c	str	x8, [x19]
000000000035f270	stp	xzr, xzr, [x19, #0x30]
000000000035f274	mov	x0, x19
000000000035f278	str	xzr, [x0, #0x28]!
000000000035f27c	ldp	x1, x2, [x22]
000000000035f280	sub	x8, x2, x1
000000000035f284	asr	x8, x8, #3
000000000035f288	mov	x9, #-0x5555555555555556
000000000035f28c	movk	x9, #0xaaab
000000000035f290	mul	x3, x8, x9
000000000035f294	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__init_with_sizeB8ue170006IPS6_SA_EEvT_T0_m
000000000035f298	str	w20, [x19, #0x40]
000000000035f29c	mov	x0, x19
000000000035f2a0	ldp	x29, x30, [sp, #0x30]
000000000035f2a4	ldp	x20, x19, [sp, #0x20]
000000000035f2a8	ldp	x22, x21, [sp, #0x10]
000000000035f2ac	ldp	x24, x23, [sp], #0x40
000000000035f2b0	ret
000000000035f2b4	mov	x20, x0
000000000035f2b8	add	x8, x23, #0x10
000000000035f2bc	str	x8, [x19]
000000000035f2c0	ldrsb	w8, [x19, #0x27]
000000000035f2c4	tbz	w8, #0x1f, 0x35f2d0
000000000035f2c8	ldr	x0, [x21]
000000000035f2cc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035f2d0	mov	x0, x20
000000000035f2d4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceConnection::DataWithID::DataWithID(cceNode*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::vector<unsigned int, std::__1::allocator<unsigned int>> const&, cceConnection::cceMonomerAttachmentTypes)`

- **符号原名**：`__ZN13cceConnection10DataWithIDC2EP7cceNodeRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEERKNS3_6vectorIjNS7_IjEEEENS_25cceMonomerAttachmentTypesE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：51 行

```asm
0000000000042594	stp	x24, x23, [sp, #-0x40]!
0000000000042598	stp	x22, x21, [sp, #0x10]
000000000004259c	stp	x20, x19, [sp, #0x20]
00000000000425a0	stp	x29, x30, [sp, #0x30]
00000000000425a4	add	x29, sp, #0x30
00000000000425a8	mov	x20, x4
00000000000425ac	mov	x22, x3
00000000000425b0	mov	x19, x0
00000000000425b4	str	x1, [x0, #0x8]
00000000000425b8	adrp	x23, 1592 ; 0x67a000
00000000000425bc	ldr	x23, [x23, #0xa80] ; literal pool symbol address: __ZTVN13cceConnection4DataE
00000000000425c0	add	x8, x23, #0x10
00000000000425c4	str	x8, [x0]
00000000000425c8	add	x21, x0, #0x10
00000000000425cc	ldrsb	w8, [x2, #0x17]
00000000000425d0	tbnz	w8, #0x1f, 0x425e8
00000000000425d4	ldr	q0, [x2]
00000000000425d8	ldr	x8, [x2, #0x10]
00000000000425dc	str	x8, [x21, #0x10]
00000000000425e0	str	q0, [x21]
00000000000425e4	b	0x425f4
00000000000425e8	ldp	x1, x2, [x2]
00000000000425ec	mov	x0, x21
00000000000425f0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000000425f4	adrp	x8, 1592 ; 0x67a000
00000000000425f8	ldr	x8, [x8, #0xa78] ; literal pool symbol address: __ZTVN13cceConnection10DataWithIDE
00000000000425fc	add	x8, x8, #0x10
0000000000042600	str	x8, [x19]
0000000000042604	stp	xzr, xzr, [x19, #0x30]
0000000000042608	mov	x0, x19
000000000004260c	str	xzr, [x0, #0x28]!
0000000000042610	ldp	x1, x2, [x22]
0000000000042614	sub	x8, x2, x1
0000000000042618	asr	x3, x8, #2
000000000004261c	bl	__ZNSt3__16vectorIjNS_9allocatorIjEEE16__init_with_sizeB8ue170006IPjS5_EEvT_T0_m
0000000000042620	str	w20, [x19, #0x40]
0000000000042624	mov	x0, x19
0000000000042628	ldp	x29, x30, [sp, #0x30]
000000000004262c	ldp	x20, x19, [sp, #0x20]
0000000000042630	ldp	x22, x21, [sp, #0x10]
0000000000042634	ldp	x24, x23, [sp], #0x40
0000000000042638	ret
000000000004263c	mov	x20, x0
0000000000042640	add	x8, x23, #0x10
0000000000042644	str	x8, [x19]
0000000000042648	ldrsb	w8, [x19, #0x27]
000000000004264c	tbz	w8, #0x1f, 0x42658
0000000000042650	ldr	x0, [x21]
0000000000042654	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000042658	mov	x0, x20
000000000004265c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `cceConnection::DataWithID::DataWithID(cceNode*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::vector<unsigned int, std::__1::allocator<unsigned int>> const&, cceConnection::cceMonomerAttachmentTypes)`

- **符号原名**：`__ZN13cceConnection10DataWithIDC2EP7cceNodeRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEERKNS3_6vectorIjNS7_IjEEEENS_25cceMonomerAttachmentTypesE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：51 行

```asm
000000000035f134	stp	x24, x23, [sp, #-0x40]!
000000000035f138	stp	x22, x21, [sp, #0x10]
000000000035f13c	stp	x20, x19, [sp, #0x20]
000000000035f140	stp	x29, x30, [sp, #0x30]
000000000035f144	add	x29, sp, #0x30
000000000035f148	mov	x20, x4
000000000035f14c	mov	x22, x3
000000000035f150	mov	x19, x0
000000000035f154	str	x1, [x0, #0x8]
000000000035f158	adrp	x23, 1644 ; 0x9cb000
000000000035f15c	add	x23, x23, #0x278
000000000035f160	add	x8, x23, #0x10
000000000035f164	str	x8, [x0]
000000000035f168	add	x21, x0, #0x10
000000000035f16c	ldrsb	w8, [x2, #0x17]
000000000035f170	tbnz	w8, #0x1f, 0x35f188
000000000035f174	ldr	q0, [x2]
000000000035f178	ldr	x8, [x2, #0x10]
000000000035f17c	str	x8, [x21, #0x10]
000000000035f180	str	q0, [x21]
000000000035f184	b	0x35f194
000000000035f188	ldp	x1, x2, [x2]
000000000035f18c	mov	x0, x21
000000000035f190	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000035f194	adrp	x8, 1644 ; 0x9cb000
000000000035f198	add	x8, x8, #0x2c8
000000000035f19c	add	x8, x8, #0x10
000000000035f1a0	str	x8, [x19]
000000000035f1a4	stp	xzr, xzr, [x19, #0x30]
000000000035f1a8	mov	x0, x19
000000000035f1ac	str	xzr, [x0, #0x28]!
000000000035f1b0	ldp	x1, x2, [x22]
000000000035f1b4	sub	x8, x2, x1
000000000035f1b8	asr	x3, x8, #2
000000000035f1bc	bl	__ZNSt3__16vectorIjNS_9allocatorIjEEE16__init_with_sizeB8ue170006IPjS5_EEvT_T0_m
000000000035f1c0	str	w20, [x19, #0x40]
000000000035f1c4	mov	x0, x19
000000000035f1c8	ldp	x29, x30, [sp, #0x30]
000000000035f1cc	ldp	x20, x19, [sp, #0x20]
000000000035f1d0	ldp	x22, x21, [sp, #0x10]
000000000035f1d4	ldp	x24, x23, [sp], #0x40
000000000035f1d8	ret
000000000035f1dc	mov	x20, x0
000000000035f1e0	add	x8, x23, #0x10
000000000035f1e4	str	x8, [x19]
000000000035f1e8	ldrsb	w8, [x19, #0x27]
000000000035f1ec	tbz	w8, #0x1f, 0x35f1f8
000000000035f1f0	ldr	x0, [x21]
000000000035f1f4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035f1f8	mov	x0, x20
000000000035f1fc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceConnection::Data::Dump(unsigned long, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, bool) const`

- **符号原名**：`__ZNK13cceConnection4Data4DumpEmRNSt3__113basic_ostreamIcNS1_11char_traitsIcEEEEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：51 行

```asm
000000000054a350	sub	sp, sp, #0x50
000000000054a354	stp	x22, x21, [sp, #0x20]
000000000054a358	stp	x20, x19, [sp, #0x30]
000000000054a35c	stp	x29, x30, [sp, #0x40]
000000000054a360	add	x29, sp, #0x40
000000000054a364	mov	x20, x2
000000000054a368	mov	x19, x0
000000000054a36c	add	x21, sp, #0x8
000000000054a370	add	x0, sp, #0x8
000000000054a374	mov	w2, #0x20
000000000054a378	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006Emc
000000000054a37c	ldrb	w8, [sp, #0x1f]
000000000054a380	sxtb	w9, w8
000000000054a384	ldp	x10, x11, [sp, #0x8]
000000000054a388	cmp	w9, #0x0
000000000054a38c	csel	x1, x10, x21, lt
000000000054a390	csel	x2, x11, x8, lt
000000000054a394	mov	x0, x20
000000000054a398	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000054a39c	adrp	x1, 996 ; 0x92e000
000000000054a3a0	add	x1, x1, #0x7ed ; literal pool for: "Connection Data: "
000000000054a3a4	mov	w2, #0x11
000000000054a3a8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000054a3ac	ldr	x8, [x19, #0x10]!
000000000054a3b0	ldrb	w9, [x19, #0x17]
000000000054a3b4	sxtb	w10, w9
000000000054a3b8	ldr	x11, [x19, #0x8]
000000000054a3bc	cmp	w10, #0x0
000000000054a3c0	csel	x1, x8, x19, lt
000000000054a3c4	csel	x2, x11, x9, lt
000000000054a3c8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000054a3cc	adrp	x1, 974 ; 0x918000
000000000054a3d0	add	x1, x1, #0xff8 ; literal pool for: "\n"
000000000054a3d4	mov	w2, #0x1
000000000054a3d8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000054a3dc	ldrsb	w8, [sp, #0x1f]
000000000054a3e0	tbz	w8, #0x1f, 0x54a3ec
000000000054a3e4	ldr	x0, [sp, #0x8]
000000000054a3e8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054a3ec	ldp	x29, x30, [sp, #0x40]
000000000054a3f0	ldp	x20, x19, [sp, #0x30]
000000000054a3f4	ldp	x22, x21, [sp, #0x20]
000000000054a3f8	add	sp, sp, #0x50
000000000054a3fc	ret
000000000054a400	mov	x19, x0
000000000054a404	ldrsb	w8, [sp, #0x1f]
000000000054a408	tbz	w8, #0x1f, 0x54a414
000000000054a40c	ldr	x0, [sp, #0x8]
000000000054a410	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054a414	mov	x0, x19
000000000054a418	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceConnection::~cceConnection()`

- **符号原名**：`__ZN13cceConnectionD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：29 行

```asm
000000000054b1a8	stp	x20, x19, [sp, #-0x20]!
000000000054b1ac	stp	x29, x30, [sp, #0x10]
000000000054b1b0	add	x29, sp, #0x10
000000000054b1b4	mov	x19, x0
000000000054b1b8	adrp	x8, 1152 ; 0x9cb000
000000000054b1bc	add	x8, x8, #0x388
000000000054b1c0	str	x8, [x0]
000000000054b1c4	ldr	x0, [x0, #0x38]
000000000054b1c8	cbz	x0, 0x54b1d8
000000000054b1cc	ldr	x8, [x0]
000000000054b1d0	ldr	x8, [x8, #0x8]
000000000054b1d4	blr	x8
000000000054b1d8	ldr	x0, [x19, #0x40]
000000000054b1dc	cbz	x0, 0x54b1ec
000000000054b1e0	ldr	x8, [x0]
000000000054b1e4	ldr	x8, [x8, #0x8]
000000000054b1e8	blr	x8
000000000054b1ec	adrp	x8, 1139 ; 0x9be000
000000000054b1f0	add	x8, x8, #0x38
000000000054b1f4	add	x8, x8, #0x10
000000000054b1f8	str	x8, [x19]
000000000054b1fc	ldrsb	w8, [x19, #0x1f]
000000000054b200	tbz	w8, #0x1f, 0x54b20c
000000000054b204	ldr	x0, [x19, #0x8]
000000000054b208	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054b20c	mov	x0, x19
000000000054b210	ldp	x29, x30, [sp, #0x10]
000000000054b214	ldp	x20, x19, [sp], #0x20
000000000054b218	ret
```

### `cceConnection::DataWithLabel::~DataWithLabel()`

- **符号原名**：`__ZN13cceConnection13DataWithLabelD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
000000000054b148	sub	sp, sp, #0x30
000000000054b14c	stp	x20, x19, [sp, #0x10]
000000000054b150	stp	x29, x30, [sp, #0x20]
000000000054b154	add	x29, sp, #0x20
000000000054b158	mov	x19, x0
000000000054b15c	adrp	x8, 1152 ; 0x9cb000
000000000054b160	add	x8, x8, #0x330
000000000054b164	str	x8, [x0]
000000000054b168	add	x8, x0, #0x28
000000000054b16c	str	x8, [sp, #0x8]
000000000054b170	add	x0, sp, #0x8
000000000054b174	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000054b178	adrp	x8, 1152 ; 0x9cb000
000000000054b17c	add	x8, x8, #0x288
000000000054b180	str	x8, [x19]
000000000054b184	ldrsb	w8, [x19, #0x27]
000000000054b188	tbz	w8, #0x1f, 0x54b194
000000000054b18c	ldr	x0, [x19, #0x10]
000000000054b190	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054b194	mov	x0, x19
000000000054b198	ldp	x29, x30, [sp, #0x20]
000000000054b19c	ldp	x20, x19, [sp, #0x10]
000000000054b1a0	add	sp, sp, #0x30
000000000054b1a4	ret
```

### `cceConnection::DataWithID::~DataWithID()`

- **符号原名**：`__ZN13cceConnection10DataWithIDD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
000000000054b0f0	stp	x20, x19, [sp, #-0x20]!
000000000054b0f4	stp	x29, x30, [sp, #0x10]
000000000054b0f8	add	x29, sp, #0x10
000000000054b0fc	mov	x19, x0
000000000054b100	adrp	x8, 1152 ; 0x9cb000
000000000054b104	add	x8, x8, #0x2d8
000000000054b108	str	x8, [x0]
000000000054b10c	ldr	x0, [x0, #0x28]
000000000054b110	cbz	x0, 0x54b11c
000000000054b114	str	x0, [x19, #0x30]
000000000054b118	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054b11c	adrp	x8, 1152 ; 0x9cb000
000000000054b120	add	x8, x8, #0x288
000000000054b124	str	x8, [x19]
000000000054b128	ldrsb	w8, [x19, #0x27]
000000000054b12c	tbz	w8, #0x1f, 0x54b138
000000000054b130	ldr	x0, [x19, #0x10]
000000000054b134	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054b138	mov	x0, x19
000000000054b13c	ldp	x29, x30, [sp, #0x10]
000000000054b140	ldp	x20, x19, [sp], #0x20
000000000054b144	ret
```

### `cceConnection::Data::GetHELMStringComponents(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)`

- **符号原名**：`__ZN13cceConnection4Data23GetHELMStringComponentsERNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES8_S8_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
000000000054a41c	stp	x20, x19, [sp, #-0x20]!
000000000054a420	stp	x29, x30, [sp, #0x10]
000000000054a424	add	x29, sp, #0x10
000000000054a428	mov	w0, #0x18
000000000054a42c	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000054a430	mov	x19, x0
000000000054a434	mov	w1, #0x7
000000000054a438	bl	__ZN12cceExceptionC1E12cceErrorCode
000000000054a43c	adrp	x1, 1141 ; 0x9bf000
000000000054a440	add	x1, x1, #0x668
000000000054a444	adrp	x2, -1110 ; 0xf4000
000000000054a448	add	x2, x2, #0x5b4
000000000054a44c	mov	x0, x19
000000000054a450	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000054a454	mov	x20, x0
000000000054a458	mov	x0, x19
000000000054a45c	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000054a460	mov	x0, x20
000000000054a464	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceConnection::Data::~Data()`

- **符号原名**：`__ZN13cceConnection4DataD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
000000000054afa4	stp	x20, x19, [sp, #-0x20]!
000000000054afa8	stp	x29, x30, [sp, #0x10]
000000000054afac	add	x29, sp, #0x10
000000000054afb0	mov	x19, x0
000000000054afb4	adrp	x8, 1153 ; 0x9cb000
000000000054afb8	add	x8, x8, #0x288
000000000054afbc	str	x8, [x0]
000000000054afc0	ldrsb	w8, [x0, #0x27]
000000000054afc4	tbz	w8, #0x1f, 0x54afd0
000000000054afc8	ldr	x0, [x19, #0x10]
000000000054afcc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054afd0	mov	x0, x19
000000000054afd4	ldp	x29, x30, [sp, #0x10]
000000000054afd8	ldp	x20, x19, [sp], #0x20
000000000054afdc	ret
```

### `cceConnection::Data::~Data()`

- **符号原名**：`__ZN13cceConnection4DataD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
000000000054afe0	stp	x20, x19, [sp, #-0x20]!
000000000054afe4	stp	x29, x30, [sp, #0x10]
000000000054afe8	add	x29, sp, #0x10
000000000054afec	mov	x19, x0
000000000054aff0	adrp	x8, 1153 ; 0x9cb000
000000000054aff4	add	x8, x8, #0x288
000000000054aff8	str	x8, [x0]
000000000054affc	ldrsb	w8, [x0, #0x27]
000000000054b000	tbz	w8, #0x1f, 0x54b00c
000000000054b004	ldr	x0, [x19, #0x10]
000000000054b008	bl	0x889280 ; symbol stub for: __ZdlPv
000000000054b00c	mov	x0, x19
000000000054b010	ldp	x29, x30, [sp, #0x10]
000000000054b014	ldp	x20, x19, [sp], #0x20
000000000054b018	b	0x889280 ; symbol stub for: __ZdlPv
```

### `cceConnection::GenerateHELMString(std::__1::basic_ostringstream<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const (.cold.1)`

- **符号原名**：`__ZNK13cceConnection18GenerateHELMStringERNSt3__119basic_ostringstreamIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE.cold.1`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
0000000000888378	stp	x20, x19, [sp, #-0x20]!
000000000088837c	stp	x29, x30, [sp, #0x10]
0000000000888380	add	x29, sp, #0x10
0000000000888384	mov	x19, x2
0000000000888388	ldrsb	w8, [x1, #0x17]
000000000088838c	tbz	w8, #0x1f, 0x888398
0000000000888390	ldr	x0, [x1]
0000000000888394	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000888398	ldrsb	w8, [x19, #0x17]
000000000088839c	tbz	w8, #0x1f, 0x8883a8
00000000008883a0	ldr	x0, [x19]
00000000008883a4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000008883a8	ldp	x29, x30, [sp, #0x10]
00000000008883ac	ldp	x20, x19, [sp], #0x20
00000000008883b0	ret
```

### `cceConnection::Data::GetTypePlusBases() const`

- **符号原名**：`__ZNK13cceConnection4Data16GetTypePlusBasesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
000000000054b024	stp	x29, x30, [sp, #-0x10]!
000000000054b028	mov	x29, sp
000000000054b02c	ldr	x8, [x0]
000000000054b030	ldr	x8, [x8, #0x18]
000000000054b034	blr	x8
000000000054b038	mov	w0, w0
000000000054b03c	ldp	x29, x30, [sp], #0x10
000000000054b040	ret
```

### `cceConnection::DataWithID::GetTypePlusBases() const`

- **符号原名**：`__ZNK13cceConnection10DataWithID16GetTypePlusBasesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
000000000054b064	stp	x29, x30, [sp, #-0x10]!
000000000054b068	mov	x29, sp
000000000054b06c	ldr	x8, [x0]
000000000054b070	ldr	x8, [x8, #0x18]
000000000054b074	blr	x8
000000000054b078	orr	w0, w0, #0x2
000000000054b07c	ldp	x29, x30, [sp], #0x10
000000000054b080	ret
```

### `cceConnection::DataWithLabel::GetTypePlusBases() const`

- **符号原名**：`__ZNK13cceConnection13DataWithLabel16GetTypePlusBasesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
000000000054b0a4	stp	x29, x30, [sp, #-0x10]!
000000000054b0a8	mov	x29, sp
000000000054b0ac	ldr	x8, [x0]
000000000054b0b0	ldr	x8, [x8, #0x18]
000000000054b0b4	blr	x8
000000000054b0b8	orr	w0, w0, #0x4
000000000054b0bc	ldp	x29, x30, [sp], #0x10
000000000054b0c0	ret
```

### `cceConnection::DataWithID::~DataWithID()`

- **符号原名**：`__ZN13cceConnection10DataWithIDD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000054b048	stp	x29, x30, [sp, #-0x10]!
000000000054b04c	mov	x29, sp
000000000054b050	bl	__ZN13cceConnection10DataWithIDD2Ev
000000000054b054	ldp	x29, x30, [sp], #0x10
000000000054b058	b	0x889280 ; symbol stub for: __ZdlPv
```

### `cceConnection::DataWithLabel::~DataWithLabel()`

- **符号原名**：`__ZN13cceConnection13DataWithLabelD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000054b088	stp	x29, x30, [sp, #-0x10]!
000000000054b08c	mov	x29, sp
000000000054b090	bl	__ZN13cceConnection13DataWithLabelD2Ev
000000000054b094	ldp	x29, x30, [sp], #0x10
000000000054b098	b	0x889280 ; symbol stub for: __ZdlPv
```

### `cceConnection::~cceConnection()`

- **符号原名**：`__ZN13cceConnectionD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000054b0c8	stp	x29, x30, [sp, #-0x10]!
000000000054b0cc	mov	x29, sp
000000000054b0d0	bl	__ZN13cceConnectionD2Ev
000000000054b0d4	ldp	x29, x30, [sp], #0x10
000000000054b0d8	b	0x889280 ; symbol stub for: __ZdlPv
```


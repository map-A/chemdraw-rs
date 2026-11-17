# 类反汇编规范：`AssociativeStringArray`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：10

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `AssociativeStringArray::Add(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 103 | Complex |
| `AssociativeStringArray::Cannonicize(char const*) const` | 37 | Complex |
| `AssociativeStringArray::Delete(char const*)` | 106 | Complex |
| `AssociativeStringArray::Clear()` | 10 | Medium |
| `AssociativeStringArray::operator[](char const*) const` | 96 | Complex |
| `AssociativeStringArray::operator=(AssociativeStringArray const&)` | 48 | Complex |
| `AssociativeStringArray::~AssociativeStringArray()` | 1 | Trivial/Inline |
| `AssociativeStringArray::~AssociativeStringArray()` | 5 | Medium |
| `AssociativeStringArray::~AssociativeStringArray()` | 25 | Medium |
| `AssociativeStringArray::AssociativeStringArray(AssociativeStringArray const&)` | 34 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `AssociativeStringArray::Delete(char const*)`

- **符号原名**：`__ZN22AssociativeStringArray6DeleteEPKc`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：106 行

```asm
000000000036d1b0	sub	sp, sp, #0x60
000000000036d1b4	stp	x24, x23, [sp, #0x20]
000000000036d1b8	stp	x22, x21, [sp, #0x30]
000000000036d1bc	stp	x20, x19, [sp, #0x40]
000000000036d1c0	stp	x29, x30, [sp, #0x50]
000000000036d1c4	add	x29, sp, #0x50
000000000036d1c8	mov	x19, x0
000000000036d1cc	stp	xzr, xzr, [sp]
000000000036d1d0	str	xzr, [sp, #0x10]
000000000036d1d4	bl	__ZNK22AssociativeStringArray11CannonicizeEPKc
000000000036d1d8	ldrsb	w1, [x0]
000000000036d1dc	mov	x0, sp
000000000036d1e0	bl	0x57556c ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSEc
000000000036d1e4	ldp	x21, x22, [x19, #0x18]
000000000036d1e8	cmp	x21, x22
000000000036d1ec	b.hs	0x36d310
000000000036d1f0	ldr	x20, [x19, #0x30]
000000000036d1f4	ldrb	w8, [sp, #0x17]
000000000036d1f8	sxtb	w9, w8
000000000036d1fc	cmp	w9, #0x0
000000000036d200	ldp	x10, x9, [sp]
000000000036d204	csel	x23, x9, x8, lt
000000000036d208	mov	x8, sp
000000000036d20c	csel	x24, x10, x8, lt
000000000036d210	ldrb	w8, [x21, #0x17]
000000000036d214	sxtb	w9, w8
000000000036d218	ldr	x10, [x21, #0x8]
000000000036d21c	cmp	w9, #0x0
000000000036d220	csel	x9, x10, x8, lt
000000000036d224	cmp	x9, x23
000000000036d228	b.ne	0x36d26c
000000000036d22c	tbnz	w8, #0x7, 0x36d258
000000000036d230	cbz	x23, 0x36d280
000000000036d234	mov	x9, #0x0
000000000036d238	ldrb	w10, [x21, x9]
000000000036d23c	ldrb	w11, [x24, x9]
000000000036d240	cmp	w10, w11
000000000036d244	b.ne	0x36d26c
000000000036d248	add	x9, x9, #0x1
000000000036d24c	cmp	x8, x9
000000000036d250	b.ne	0x36d238
000000000036d254	b	0x36d280
000000000036d258	ldr	x0, [x21]
000000000036d25c	mov	x1, x24
000000000036d260	mov	x2, x23
000000000036d264	bl	0x575e84 ; symbol stub for: _memcmp
000000000036d268	cbz	w0, 0x36d280
000000000036d26c	add	x21, x21, #0x18
000000000036d270	add	x20, x20, #0x18
000000000036d274	cmp	x21, x22
000000000036d278	b.lo	0x36d210
000000000036d27c	b	0x36d310
000000000036d280	add	x1, x21, #0x18
000000000036d284	add	x0, sp, #0x18
000000000036d288	mov	x2, x22
000000000036d28c	mov	x3, x21
000000000036d290	bl	__ZNKSt3__111__move_loopINS_17_ClassicAlgPolicyEEclB8ue170006IPNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEESA_SA_EENS_4pairIT_T1_EESC_T0_SD_
000000000036d294	mov	x21, x1
000000000036d298	ldr	x8, [x19, #0x20]
000000000036d29c	cmp	x8, x1
000000000036d2a0	b.eq	0x36d2c4
000000000036d2a4	sub	x22, x8, #0x18
000000000036d2a8	ldursb	w9, [x8, #-0x1]
000000000036d2ac	tbz	w9, #0x1f, 0x36d2b8
000000000036d2b0	ldur	x0, [x8, #-0x18]
000000000036d2b4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000036d2b8	mov	x8, x22
000000000036d2bc	cmp	x22, x21
000000000036d2c0	b.ne	0x36d2a4
000000000036d2c4	str	x21, [x19, #0x20]
000000000036d2c8	add	x1, x20, #0x18
000000000036d2cc	ldr	x2, [x19, #0x38]
000000000036d2d0	add	x0, sp, #0x18
000000000036d2d4	mov	x3, x20
000000000036d2d8	bl	__ZNKSt3__111__move_loopINS_17_ClassicAlgPolicyEEclB8ue170006IPNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEESA_SA_EENS_4pairIT_T1_EESC_T0_SD_
000000000036d2dc	mov	x20, x1
000000000036d2e0	ldr	x8, [x19, #0x38]
000000000036d2e4	cmp	x8, x1
000000000036d2e8	b.eq	0x36d30c
000000000036d2ec	sub	x21, x8, #0x18
000000000036d2f0	ldursb	w9, [x8, #-0x1]
000000000036d2f4	tbz	w9, #0x1f, 0x36d300
000000000036d2f8	ldur	x0, [x8, #-0x18]
000000000036d2fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000036d300	mov	x8, x21
000000000036d304	cmp	x21, x20
000000000036d308	b.ne	0x36d2ec
000000000036d30c	str	x20, [x19, #0x38]
000000000036d310	ldrsb	w8, [sp, #0x17]
000000000036d314	tbz	w8, #0x1f, 0x36d320
000000000036d318	ldr	x0, [sp]
000000000036d31c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000036d320	ldp	x29, x30, [sp, #0x50]
000000000036d324	ldp	x20, x19, [sp, #0x40]
000000000036d328	ldp	x22, x21, [sp, #0x30]
000000000036d32c	ldp	x24, x23, [sp, #0x20]
000000000036d330	add	sp, sp, #0x60
000000000036d334	ret
000000000036d338	b	0x36d33c
000000000036d33c	mov	x19, x0
000000000036d340	ldrsb	w8, [sp, #0x17]
000000000036d344	tbz	w8, #0x1f, 0x36d350
000000000036d348	ldr	x0, [sp]
000000000036d34c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000036d350	mov	x0, x19
000000000036d354	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `AssociativeStringArray::Add(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)`

- **符号原名**：`__ZN22AssociativeStringArray3AddERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES7_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：103 行

```asm
000000000036cf80	sub	sp, sp, #0x70
000000000036cf84	stp	x22, x21, [sp, #0x40]
000000000036cf88	stp	x20, x19, [sp, #0x50]
000000000036cf8c	stp	x29, x30, [sp, #0x60]
000000000036cf90	add	x29, sp, #0x60
000000000036cf94	mov	x19, x2
000000000036cf98	mov	x20, x0
000000000036cf9c	ldrsb	w8, [x1, #0x17]
000000000036cfa0	ldr	x9, [x1]
000000000036cfa4	cmp	w8, #0x0
000000000036cfa8	csel	x1, x9, x1, lt
000000000036cfac	bl	__ZNK22AssociativeStringArray11CannonicizeEPKc
000000000036cfb0	mov	x1, x0
000000000036cfb4	mov	x0, sp
000000000036cfb8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000036cfbc	mov	x0, x20
000000000036cfc0	ldr	x8, [x0, #0x28]!
000000000036cfc4	ldur	x10, [x0, #-0x8]
000000000036cfc8	cmp	x10, x8
000000000036cfcc	b.hs	0x36cfec
000000000036cfd0	ldr	q0, [sp]
000000000036cfd4	ldr	x8, [sp, #0x10]
000000000036cfd8	str	x8, [x10, #0x10]
000000000036cfdc	str	q0, [x10]
000000000036cfe0	add	x8, x10, #0x18
000000000036cfe4	str	x8, [x20, #0x20]
000000000036cfe8	b	0x36d0b0
000000000036cfec	sub	x21, x0, #0x10
000000000036cff0	mov	x9, #-0x5555555555555556
000000000036cff4	movk	x9, #0xaaa, lsl #48
000000000036cff8	ldr	x11, [x21]
000000000036cffc	sub	x10, x10, x11
000000000036d000	asr	x10, x10, #3
000000000036d004	mov	x12, #-0x5555555555555556
000000000036d008	movk	x12, #0xaaab
000000000036d00c	mul	x22, x10, x12
000000000036d010	add	x10, x22, #0x1
000000000036d014	cmp	x10, x9
000000000036d018	b.hi	0x36d0e4
000000000036d01c	sub	x8, x8, x11
000000000036d020	asr	x8, x8, #3
000000000036d024	mul	x8, x8, x12
000000000036d028	lsl	x11, x8, #1
000000000036d02c	cmp	x11, x10
000000000036d030	csel	x10, x11, x10, hi
000000000036d034	mov	x11, #0x5555555555555555
000000000036d038	movk	x11, #0x555, lsl #48
000000000036d03c	cmp	x8, x11
000000000036d040	csel	x1, x10, x9, lo
000000000036d044	str	x0, [sp, #0x38]
000000000036d048	cbz	x1, 0x36d054
000000000036d04c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSA_m
000000000036d050	b	0x36d058
000000000036d054	mov	x0, #0x0
000000000036d058	mov	w8, #0x18
000000000036d05c	madd	x9, x22, x8, x0
000000000036d060	stp	x0, x9, [sp, #0x18]
000000000036d064	madd	x8, x1, x8, x0
000000000036d068	str	x8, [sp, #0x30]
000000000036d06c	ldr	q0, [sp]
000000000036d070	ldr	x8, [sp, #0x10]
000000000036d074	str	x8, [x9, #0x10]
000000000036d078	str	q0, [x9]
000000000036d07c	stp	xzr, xzr, [sp, #0x8]
000000000036d080	str	xzr, [sp]
000000000036d084	add	x8, x9, #0x18
000000000036d088	str	x8, [sp, #0x28]
000000000036d08c	add	x1, sp, #0x18
000000000036d090	mov	x0, x21
000000000036d094	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE26__swap_out_circular_bufferERNS_14__split_bufferIS6_RS7_EE
000000000036d098	add	x0, sp, #0x18
000000000036d09c	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
000000000036d0a0	ldrsb	w8, [sp, #0x17]
000000000036d0a4	tbz	w8, #0x1f, 0x36d0b0
000000000036d0a8	ldr	x0, [sp]
000000000036d0ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000036d0b0	add	x0, x20, #0x30
000000000036d0b4	ldp	x8, x9, [x20, #0x38]
000000000036d0b8	mov	x1, x19
000000000036d0bc	cmp	x8, x9
000000000036d0c0	b.eq	0x36d0cc
000000000036d0c4	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE22__construct_one_at_endB8ue170006IJRKS6_EEEvDpOT_
000000000036d0c8	b	0x36d0d0
000000000036d0cc	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE21__push_back_slow_pathIRKS6_EEvOT_
000000000036d0d0	ldp	x29, x30, [sp, #0x60]
000000000036d0d4	ldp	x20, x19, [sp, #0x50]
000000000036d0d8	ldp	x22, x21, [sp, #0x40]
000000000036d0dc	add	sp, sp, #0x70
000000000036d0e0	ret
000000000036d0e4	mov	x0, x21
000000000036d0e8	bl	__ZNKSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE20__throw_length_errorB8ue170006Ev
000000000036d0ec	brk	#0x1
000000000036d0f0	mov	x19, x0
000000000036d0f4	add	x0, sp, #0x18
000000000036d0f8	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
000000000036d0fc	b	0x36d104
000000000036d100	mov	x19, x0
000000000036d104	ldrsb	w8, [sp, #0x17]
000000000036d108	tbz	w8, #0x1f, 0x36d114
000000000036d10c	ldr	x0, [sp]
000000000036d110	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000036d114	mov	x0, x19
000000000036d118	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `AssociativeStringArray::operator[](char const*) const`

- **符号原名**：`__ZNK22AssociativeStringArrayixEPKc`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：96 行

```asm
000000000036d380	stp	x26, x25, [sp, #-0x50]!
000000000036d384	stp	x24, x23, [sp, #0x10]
000000000036d388	stp	x22, x21, [sp, #0x20]
000000000036d38c	stp	x20, x19, [sp, #0x30]
000000000036d390	stp	x29, x30, [sp, #0x40]
000000000036d394	add	x29, sp, #0x40
000000000036d398	mov	x20, x1
000000000036d39c	mov	x19, x0
000000000036d3a0	adrp	x8, 868 ; 0x6d1000
000000000036d3a4	add	x8, x8, #0x80
000000000036d3a8	ldaprb	w8, [x8]
000000000036d3ac	tbz	w8, #0x0, 0x36d494
000000000036d3b0	mov	x0, x19
000000000036d3b4	mov	x1, x20
000000000036d3b8	bl	__ZNK22AssociativeStringArray11CannonicizeEPKc
000000000036d3bc	ldp	x23, x8, [x19, #0x18]
000000000036d3c0	subs	x8, x8, x23
000000000036d3c4	b.eq	0x36d454
000000000036d3c8	mov	x20, x0
000000000036d3cc	asr	x8, x8, #3
000000000036d3d0	mov	x9, #-0x5555555555555556
000000000036d3d4	movk	x9, #0xaaab
000000000036d3d8	mul	x24, x8, x9
000000000036d3dc	bl	0x5762c8 ; symbol stub for: _strlen
000000000036d3e0	mov	x22, x0
000000000036d3e4	mov	x25, #0x0
000000000036d3e8	mov	w26, #0x18
000000000036d3ec	adrp	x21, 868 ; 0x6d1000
000000000036d3f0	add	x21, x21, #0x68
000000000036d3f4	madd	x8, x25, x26, x23
000000000036d3f8	ldrsb	w9, [x8, #0x17]
000000000036d3fc	tbnz	w9, #0x1f, 0x36d418
000000000036d400	and	x9, x9, #0xff
000000000036d404	cmp	x22, x9
000000000036d408	b.ne	0x36d444
000000000036d40c	cmn	x22, #0x1
000000000036d410	b.ne	0x36d430
000000000036d414	b	0x36d488
000000000036d418	ldr	x9, [x8, #0x8]
000000000036d41c	cmp	x22, x9
000000000036d420	b.ne	0x36d444
000000000036d424	cmn	x22, #0x1
000000000036d428	b.eq	0x36d488
000000000036d42c	ldr	x8, [x8]
000000000036d430	mov	x0, x8
000000000036d434	mov	x1, x20
000000000036d438	mov	x2, x22
000000000036d43c	bl	0x575e84 ; symbol stub for: _memcmp
000000000036d440	cbz	w0, 0x36d460
000000000036d444	add	w25, w25, #0x1
000000000036d448	cmp	x24, x25
000000000036d44c	b.hi	0x36d3f4
000000000036d450	b	0x36d46c
000000000036d454	adrp	x21, 868 ; 0x6d1000
000000000036d458	add	x21, x21, #0x68
000000000036d45c	b	0x36d46c
000000000036d460	ldr	x8, [x19, #0x30]
000000000036d464	mov	w9, #0x18
000000000036d468	madd	x21, x25, x9, x8
000000000036d46c	mov	x0, x21
000000000036d470	ldp	x29, x30, [sp, #0x40]
000000000036d474	ldp	x20, x19, [sp, #0x30]
000000000036d478	ldp	x22, x21, [sp, #0x20]
000000000036d47c	ldp	x24, x23, [sp, #0x10]
000000000036d480	ldp	x26, x25, [sp], #0x50
000000000036d484	ret
000000000036d488	mov	x0, x8
000000000036d48c	bl	__ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE20__throw_out_of_rangeB8ue170006Ev
000000000036d490	brk	#0x1
000000000036d494	adrp	x0, 868 ; 0x6d1000
000000000036d498	add	x0, x0, #0x80
000000000036d49c	bl	0x575a34 ; symbol stub for: ___cxa_guard_acquire
000000000036d4a0	cbz	w0, 0x36d3b0
000000000036d4a4	adrp	x0, 868 ; 0x6d1000
000000000036d4a8	add	x0, x0, #0x68
000000000036d4ac	adrp	x1, 679 ; 0x614000
000000000036d4b0	add	x1, x1, #0xcff ; literal pool for: ""
000000000036d4b4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000036d4b8	adrp	x0, 781 ; 0x67a000
000000000036d4bc	ldr	x0, [x0, #0x3c0] ; literal pool symbol address: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
000000000036d4c0	adrp	x1, 868 ; 0x6d1000
000000000036d4c4	add	x1, x1, #0x68
000000000036d4c8	adrp	x2, -877 ; 0x0
000000000036d4cc	add	x2, x2, #0x0
000000000036d4d0	bl	0x5759e0 ; symbol stub for: ___cxa_atexit
000000000036d4d4	adrp	x0, 868 ; 0x6d1000
000000000036d4d8	add	x0, x0, #0x80
000000000036d4dc	bl	0x575a40 ; symbol stub for: ___cxa_guard_release
000000000036d4e0	b	0x36d3b0
000000000036d4e4	mov	x19, x0
000000000036d4e8	adrp	x0, 868 ; 0x6d1000
000000000036d4ec	add	x0, x0, #0x80
000000000036d4f0	bl	0x575a28 ; symbol stub for: ___cxa_guard_abort
000000000036d4f4	mov	x0, x19
000000000036d4f8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
000000000036d4fc	bl	___clang_call_terminate
```

### `AssociativeStringArray::operator=(AssociativeStringArray const&)`

- **符号原名**：`__ZN22AssociativeStringArrayaSERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：48 行

```asm
000000000036d500	stp	x26, x25, [sp, #-0x50]!
000000000036d504	stp	x24, x23, [sp, #0x10]
000000000036d508	stp	x22, x21, [sp, #0x20]
000000000036d50c	stp	x20, x19, [sp, #0x30]
000000000036d510	stp	x29, x30, [sp, #0x40]
000000000036d514	add	x29, sp, #0x40
000000000036d518	mov	x19, x0
000000000036d51c	ldp	x8, x9, [x1, #0x18]
000000000036d520	cmp	x9, x8
000000000036d524	b.eq	0x36d5a4
000000000036d528	mov	x20, x1
000000000036d52c	mov	x23, #0x0
000000000036d530	add	x21, x19, #0x18
000000000036d534	add	x22, x19, #0x30
000000000036d538	mov	w24, #0x18
000000000036d53c	mov	x25, #-0x5555555555555556
000000000036d540	movk	x25, #0xaaab
000000000036d544	madd	x1, x23, x24, x8
000000000036d548	ldp	x8, x9, [x19, #0x20]
000000000036d54c	mov	x0, x21
000000000036d550	cmp	x8, x9
000000000036d554	b.eq	0x36d560
000000000036d558	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE22__construct_one_at_endB8ue170006IJRKS6_EEEvDpOT_
000000000036d55c	b	0x36d564
000000000036d560	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE21__push_back_slow_pathIRKS6_EEvOT_
000000000036d564	ldr	x8, [x20, #0x30]
000000000036d568	madd	x1, x23, x24, x8
000000000036d56c	ldp	x8, x9, [x19, #0x38]
000000000036d570	mov	x0, x22
000000000036d574	cmp	x8, x9
000000000036d578	b.eq	0x36d584
000000000036d57c	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE22__construct_one_at_endB8ue170006IJRKS6_EEEvDpOT_
000000000036d580	b	0x36d588
000000000036d584	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE21__push_back_slow_pathIRKS6_EEvOT_
000000000036d588	add	w23, w23, #0x1
000000000036d58c	ldp	x8, x9, [x20, #0x18]
000000000036d590	sub	x9, x9, x8
000000000036d594	asr	x9, x9, #3
000000000036d598	mul	x9, x9, x25
000000000036d59c	cmp	x9, x23
000000000036d5a0	b.hi	0x36d544
000000000036d5a4	mov	x0, x19
000000000036d5a8	ldp	x29, x30, [sp, #0x40]
000000000036d5ac	ldp	x20, x19, [sp, #0x30]
000000000036d5b0	ldp	x22, x21, [sp, #0x20]
000000000036d5b4	ldp	x24, x23, [sp, #0x10]
000000000036d5b8	ldp	x26, x25, [sp], #0x50
000000000036d5bc	ret
```

### `AssociativeStringArray::Cannonicize(char const*) const`

- **符号原名**：`__ZNK22AssociativeStringArray11CannonicizeEPKc`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
000000000036d11c	stp	x22, x21, [sp, #-0x30]!
000000000036d120	stp	x20, x19, [sp, #0x10]
000000000036d124	stp	x29, x30, [sp, #0x20]
000000000036d128	add	x29, sp, #0x20
000000000036d12c	mov	x20, x1
000000000036d130	mov	x19, x0
000000000036d134	mov	x0, x1
000000000036d138	bl	0x5762c8 ; symbol stub for: _strlen
000000000036d13c	mov	x22, x0
000000000036d140	ldr	w8, [x19, #0x10]
000000000036d144	ldr	x21, [x19, #0x8]
000000000036d148	cmp	w8, w22
000000000036d14c	b.ge	0x36d188
000000000036d150	cbz	x21, 0x36d15c
000000000036d154	mov	x0, x21
000000000036d158	bl	0x575998 ; symbol stub for: __ZdaPv
000000000036d15c	str	w22, [x19, #0x10]
000000000036d160	add	w8, w22, #0x1
000000000036d164	sxtw	x0, w8
000000000036d168	bl	0x5759b0 ; symbol stub for: __Znam
000000000036d16c	mov	x21, x0
000000000036d170	str	x0, [x19, #0x8]
000000000036d174	b	0x36d188
000000000036d178	sxtb	w0, w8
000000000036d17c	bl	0x575ae8 ; symbol stub for: ___tolower
000000000036d180	strb	w0, [x21], #0x1
000000000036d184	add	x20, x20, #0x1
000000000036d188	ldrb	w8, [x20]
000000000036d18c	cmp	w8, #0x20
000000000036d190	b.eq	0x36d184
000000000036d194	cbnz	w8, 0x36d178
000000000036d198	strb	wzr, [x21]
000000000036d19c	ldr	x0, [x19, #0x8]
000000000036d1a0	ldp	x29, x30, [sp, #0x20]
000000000036d1a4	ldp	x20, x19, [sp, #0x10]
000000000036d1a8	ldp	x22, x21, [sp], #0x30
000000000036d1ac	ret
```

### `AssociativeStringArray::AssociativeStringArray(AssociativeStringArray const&)`

- **符号原名**：`__ZN22AssociativeStringArrayC2ERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：34 行

```asm
00000000003bfb44	sub	sp, sp, #0x40
00000000003bfb48	stp	x22, x21, [sp, #0x10]
00000000003bfb4c	stp	x20, x19, [sp, #0x20]
00000000003bfb50	stp	x29, x30, [sp, #0x30]
00000000003bfb54	add	x29, sp, #0x30
00000000003bfb58	mov	x19, x0
00000000003bfb5c	adrp	x8, 740 ; 0x6a3000
00000000003bfb60	add	x8, x8, #0xfb8
00000000003bfb64	add	x8, x8, #0x10
00000000003bfb68	stp	x8, xzr, [x0]
00000000003bfb6c	str	wzr, [x0, #0x10]
00000000003bfb70	movi.2d	v0, #0000000000000000
00000000003bfb74	mov	x20, x0
00000000003bfb78	str	q0, [x20, #0x18]!
00000000003bfb7c	stur	q0, [x0, #0x28]
00000000003bfb80	stur	q0, [x0, #0x38]
00000000003bfb84	bl	__ZN22AssociativeStringArrayaSERKS_
00000000003bfb88	mov	x0, x19
00000000003bfb8c	ldp	x29, x30, [sp, #0x30]
00000000003bfb90	ldp	x20, x19, [sp, #0x20]
00000000003bfb94	ldp	x22, x21, [sp, #0x10]
00000000003bfb98	add	sp, sp, #0x40
00000000003bfb9c	ret
00000000003bfba0	mov	x21, x20
00000000003bfba4	mov	x20, x0
00000000003bfba8	add	x8, x19, #0x30
00000000003bfbac	str	x8, [sp, #0x8]
00000000003bfbb0	add	x0, sp, #0x8
00000000003bfbb4	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000003bfbb8	str	x21, [sp, #0x8]
00000000003bfbbc	add	x0, sp, #0x8
00000000003bfbc0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000003bfbc4	mov	x0, x20
00000000003bfbc8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `AssociativeStringArray::~AssociativeStringArray()`

- **符号原名**：`__ZN22AssociativeStringArrayD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
00000000003bf9c4	sub	sp, sp, #0x30
00000000003bf9c8	stp	x20, x19, [sp, #0x10]
00000000003bf9cc	stp	x29, x30, [sp, #0x20]
00000000003bf9d0	add	x29, sp, #0x20
00000000003bf9d4	mov	x19, x0
00000000003bf9d8	adrp	x8, 740 ; 0x6a3000
00000000003bf9dc	add	x8, x8, #0xfb8
00000000003bf9e0	add	x8, x8, #0x10
00000000003bf9e4	str	x8, [x0]
00000000003bf9e8	ldr	x0, [x0, #0x8]
00000000003bf9ec	cbz	x0, 0x3bf9f4
00000000003bf9f0	bl	0x575998 ; symbol stub for: __ZdaPv
00000000003bf9f4	add	x8, x19, #0x30
00000000003bf9f8	str	x8, [sp, #0x8]
00000000003bf9fc	add	x0, sp, #0x8
00000000003bfa00	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000003bfa04	add	x8, x19, #0x18
00000000003bfa08	str	x8, [sp, #0x8]
00000000003bfa0c	add	x0, sp, #0x8
00000000003bfa10	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000003bfa14	mov	x0, x19
00000000003bfa18	ldp	x29, x30, [sp, #0x20]
00000000003bfa1c	ldp	x20, x19, [sp, #0x10]
00000000003bfa20	add	sp, sp, #0x30
00000000003bfa24	ret
```

### `AssociativeStringArray::Clear()`

- **符号原名**：`__ZN22AssociativeStringArray5ClearEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
000000000036d358	stp	x20, x19, [sp, #-0x20]!
000000000036d35c	stp	x29, x30, [sp, #0x10]
000000000036d360	add	x29, sp, #0x10
000000000036d364	mov	x19, x0
000000000036d368	add	x0, x0, #0x18
000000000036d36c	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE7__clearB8ue170006Ev
000000000036d370	add	x0, x19, #0x30
000000000036d374	ldp	x29, x30, [sp, #0x10]
000000000036d378	ldp	x20, x19, [sp], #0x20
000000000036d37c	b	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE7__clearB8ue170006Ev
```

### `AssociativeStringArray::~AssociativeStringArray()`

- **符号原名**：`__ZN22AssociativeStringArrayD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000003bf904	stp	x29, x30, [sp, #-0x10]!
00000000003bf908	mov	x29, sp
00000000003bf90c	bl	__ZN22AssociativeStringArrayD2Ev
00000000003bf910	ldp	x29, x30, [sp], #0x10
00000000003bf914	b	0x5759a4 ; symbol stub for: __ZdlPv
```


# 类反汇编规范：`OSErrException`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：13

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `OSErrException::~OSErrException()` | 1 | Trivial/Inline |
| `OSErrException::~OSErrException()` | 16 | Medium |
| `OSErrException::~OSErrException()` | 5 | Medium |
| `OSErrException::what() const` | 7 | Medium |
| `OSErrException::OSErrException(OSErrException const&)` | 30 | Medium |
| `OSErrException::OSErrException(short)` | 110 | Complex |
| `OSErrException::GetRawDescription() const` | 2 | Trivial/Inline |
| `OSErrException::OSErrException(short)` | 1 | Trivial/Inline |
| `OSErrException::ErrorCodeToString(short)` | 253 | Complex |
| `OSErrException::ThrowIfErr(short)` | 24 | Medium |
| `OSErrException::TryCatchReturn(std::__1::function<short ()> const&)` | 79 | Complex |
| `OSErrException::CustomErrorMessage(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 9 | Medium |
| `OSErrException::TryCatch(std::__1::function<void ()> const&)` | 53 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `OSErrException::ErrorCodeToString(short)`

- **符号原名**：`__ZN14OSErrException17ErrorCodeToStringEs`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：253 行

```asm
00000000002ce2a0	sub	sp, sp, #0xc0
00000000002ce2a4	stp	x24, x23, [sp, #0x80]
00000000002ce2a8	stp	x22, x21, [sp, #0x90]
00000000002ce2ac	stp	x20, x19, [sp, #0xa0]
00000000002ce2b0	stp	x29, x30, [sp, #0xb0]
00000000002ce2b4	add	x29, sp, #0xb0
00000000002ce2b8	mov	x19, x8
00000000002ce2bc	stp	xzr, xzr, [x8]
00000000002ce2c0	str	xzr, [x8, #0x10]
00000000002ce2c4	cmp	w0, #0x3ad
00000000002ce2c8	b.ne	0x2ce2e0
00000000002ce2cc	adrp	x1, 1026 ; 0x6d0000
00000000002ce2d0	add	x1, x1, #0xd68
00000000002ce2d4	mov	x0, x19
00000000002ce2d8	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002ce2dc	b	0x2ce5d0
00000000002ce2e0	mov	x20, x0
00000000002ce2e4	sub	w8, w0, #0x1f5
00000000002ce2e8	cmp	w8, #0x1f2
00000000002ce2ec	b.hs	0x2ce3b4
00000000002ce2f0	adrp	x1, 838 ; 0x614000
00000000002ce2f4	add	x1, x1, #0xcff ; literal pool for: ""
00000000002ce2f8	add	x0, sp, #0x50
00000000002ce2fc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002ce300	adrp	x1, 838 ; 0x614000
00000000002ce304	add	x1, x1, #0xcff ; literal pool for: ""
00000000002ce308	add	x0, sp, #0x38
00000000002ce30c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002ce310	adrp	x1, 838 ; 0x614000
00000000002ce314	add	x1, x1, #0xcff ; literal pool for: ""
00000000002ce318	add	x0, sp, #0x20
00000000002ce31c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002ce320	adrp	x1, 838 ; 0x614000
00000000002ce324	add	x1, x1, #0xcff ; literal pool for: ""
00000000002ce328	add	x0, sp, #0x8
00000000002ce32c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002ce330	sub	x8, x29, #0x48
00000000002ce334	add	x1, sp, #0x50
00000000002ce338	add	x2, sp, #0x38
00000000002ce33c	add	x3, sp, #0x20
00000000002ce340	add	x4, sp, #0x8
00000000002ce344	mov	x0, x20
00000000002ce348	bl	__Z14Rsrc_GetStringiRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_S7_S7_
00000000002ce34c	ldrsb	w8, [x19, #0x17]
00000000002ce350	tbz	w8, #0x1f, 0x2ce35c
00000000002ce354	ldr	x0, [x19]
00000000002ce358	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ce35c	ldur	q0, [x29, #-0x48]
00000000002ce360	str	q0, [x19]
00000000002ce364	ldur	x8, [x29, #-0x38]
00000000002ce368	str	x8, [x19, #0x10]
00000000002ce36c	sturb	wzr, [x29, #-0x31]
00000000002ce370	sturb	wzr, [x29, #-0x48]
00000000002ce374	ldrsb	w8, [sp, #0x1f]
00000000002ce378	tbz	w8, #0x1f, 0x2ce384
00000000002ce37c	ldr	x0, [sp, #0x8]
00000000002ce380	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ce384	ldrsb	w8, [sp, #0x37]
00000000002ce388	tbz	w8, #0x1f, 0x2ce394
00000000002ce38c	ldr	x0, [sp, #0x20]
00000000002ce390	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ce394	ldrsb	w8, [sp, #0x4f]
00000000002ce398	tbz	w8, #0x1f, 0x2ce3a4
00000000002ce39c	ldr	x0, [sp, #0x38]
00000000002ce3a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ce3a4	ldrsb	w8, [sp, #0x67]
00000000002ce3a8	tbz	w8, #0x1f, 0x2ce5d0
00000000002ce3ac	ldr	x0, [sp, #0x50]
00000000002ce3b0	b	0x2ce5cc
00000000002ce3b4	mov	w8, #0x23
00000000002ce3b8	adrp	x9, 711 ; 0x595000
00000000002ce3bc	add	x9, x9, #0x908
00000000002ce3c0	adrp	x10, 711 ; 0x595000
00000000002ce3c4	add	x10, x10, #0x87a
00000000002ce3c8	ubfiz	x11, x8, #2, #32
00000000002ce3cc	ldrh	w11, [x10, x11]
00000000002ce3d0	cmp	w11, w20, uxth
00000000002ce3d4	b.eq	0x2ce3f0
00000000002ce3d8	sub	w8, w8, #0x1
00000000002ce3dc	sub	x9, x9, #0x4
00000000002ce3e0	cmn	w8, #0x1
00000000002ce3e4	b.ne	0x2ce3c8
00000000002ce3e8	mov	w21, #0x3b0
00000000002ce3ec	b	0x2ce3f4
00000000002ce3f0	ldrsh	w21, [x9]
00000000002ce3f4	adrp	x1, 838 ; 0x614000
00000000002ce3f8	add	x1, x1, #0xcff ; literal pool for: ""
00000000002ce3fc	add	x0, sp, #0x50
00000000002ce400	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002ce404	adrp	x1, 838 ; 0x614000
00000000002ce408	add	x1, x1, #0xcff ; literal pool for: ""
00000000002ce40c	add	x0, sp, #0x38
00000000002ce410	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002ce414	adrp	x1, 838 ; 0x614000
00000000002ce418	add	x1, x1, #0xcff ; literal pool for: ""
00000000002ce41c	add	x0, sp, #0x20
00000000002ce420	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002ce424	adrp	x1, 838 ; 0x614000
00000000002ce428	add	x1, x1, #0xcff ; literal pool for: ""
00000000002ce42c	add	x0, sp, #0x8
00000000002ce430	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002ce434	sub	x8, x29, #0x48
00000000002ce438	add	x1, sp, #0x50
00000000002ce43c	add	x2, sp, #0x38
00000000002ce440	add	x3, sp, #0x20
00000000002ce444	add	x4, sp, #0x8
00000000002ce448	mov	x0, x21
00000000002ce44c	bl	__Z14Rsrc_GetStringiRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_S7_S7_
00000000002ce450	ldrsb	w8, [x19, #0x17]
00000000002ce454	tbz	w8, #0x1f, 0x2ce460
00000000002ce458	ldr	x0, [x19]
00000000002ce45c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ce460	ldur	q0, [x29, #-0x48]
00000000002ce464	str	q0, [x19]
00000000002ce468	ldur	x8, [x29, #-0x38]
00000000002ce46c	str	x8, [x19, #0x10]
00000000002ce470	sturb	wzr, [x29, #-0x31]
00000000002ce474	sturb	wzr, [x29, #-0x48]
00000000002ce478	ldrsb	w8, [sp, #0x1f]
00000000002ce47c	tbz	w8, #0x1f, 0x2ce488
00000000002ce480	ldr	x0, [sp, #0x8]
00000000002ce484	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ce488	ldrsb	w8, [sp, #0x37]
00000000002ce48c	tbz	w8, #0x1f, 0x2ce498
00000000002ce490	ldr	x0, [sp, #0x20]
00000000002ce494	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ce498	ldrsb	w8, [sp, #0x4f]
00000000002ce49c	tbz	w8, #0x1f, 0x2ce4a8
00000000002ce4a0	ldr	x0, [sp, #0x38]
00000000002ce4a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ce4a8	ldrsb	w8, [sp, #0x67]
00000000002ce4ac	tbz	w8, #0x1f, 0x2ce4b8
00000000002ce4b0	ldr	x0, [sp, #0x50]
00000000002ce4b4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ce4b8	ldrb	w8, [x19, #0x17]
00000000002ce4bc	sxtb	w9, w8
00000000002ce4c0	ldp	x10, x11, [x19]
00000000002ce4c4	cmp	w9, #0x0
00000000002ce4c8	csel	x21, x10, x19, lt
00000000002ce4cc	csel	x8, x11, x8, lt
00000000002ce4d0	cbz	x8, 0x2ce5d0
00000000002ce4d4	add	x22, x21, x8
00000000002ce4d8	mov	x11, x21
00000000002ce4dc	mov	x0, x22
00000000002ce4e0	mov	x9, x11
00000000002ce4e4	mov	x10, x11
00000000002ce4e8	ldrb	w11, [x10], #0x1
00000000002ce4ec	cmp	w11, #0x23
00000000002ce4f0	b.eq	0x2ce504
00000000002ce4f4	mov	x9, x10
00000000002ce4f8	cmp	x10, x22
00000000002ce4fc	b.ne	0x2ce4e8
00000000002ce500	b	0x2ce518
00000000002ce504	add	x11, x9, #0x1
00000000002ce508	mov	x0, x9
00000000002ce50c	cmp	x10, x22
00000000002ce510	b.ne	0x2ce4e0
00000000002ce514	b	0x2ce51c
00000000002ce518	mov	x9, x0
00000000002ce51c	cmp	x9, x22
00000000002ce520	b.eq	0x2ce5d0
00000000002ce524	sub	x9, x9, x21
00000000002ce528	cmn	x9, #0x1
00000000002ce52c	b.eq	0x2ce5d0
00000000002ce530	cbz	x8, 0x2ce57c
00000000002ce534	mov	x9, x21
00000000002ce538	mov	x0, x22
00000000002ce53c	mov	x23, x9
00000000002ce540	mov	x8, x9
00000000002ce544	ldrb	w9, [x8], #0x1
00000000002ce548	cmp	w9, #0x23
00000000002ce54c	b.eq	0x2ce560
00000000002ce550	mov	x23, x8
00000000002ce554	cmp	x8, x22
00000000002ce558	b.ne	0x2ce544
00000000002ce55c	b	0x2ce574
00000000002ce560	add	x9, x23, #0x1
00000000002ce564	mov	x0, x23
00000000002ce568	cmp	x8, x22
00000000002ce56c	b.ne	0x2ce53c
00000000002ce570	b	0x2ce580
00000000002ce574	mov	x23, x0
00000000002ce578	b	0x2ce580
00000000002ce57c	mov	x23, x22
00000000002ce580	sub	x24, x29, #0x48
00000000002ce584	sub	x8, x29, #0x48
00000000002ce588	mov	x0, x20
00000000002ce58c	mov	x1, #0x0
00000000002ce590	bl	0x5743d8 ; symbol stub for: __ZN2cs8NumToStrEiPKc
00000000002ce594	sub	x8, x23, x21
00000000002ce598	cmp	x23, x22
00000000002ce59c	csinc	x1, xzr, x8, eq
00000000002ce5a0	ldurb	w8, [x29, #-0x31]
00000000002ce5a4	sxtb	w9, w8
00000000002ce5a8	ldp	x10, x11, [x29, #-0x48]
00000000002ce5ac	cmp	w9, #0x0
00000000002ce5b0	csel	x2, x10, x24, lt
00000000002ce5b4	csel	x3, x11, x8, lt
00000000002ce5b8	mov	x0, x19
00000000002ce5bc	bl	0x5754e8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKcm
00000000002ce5c0	ldursb	w8, [x29, #-0x31]
00000000002ce5c4	tbz	w8, #0x1f, 0x2ce5d0
00000000002ce5c8	ldur	x0, [x29, #-0x48]
00000000002ce5cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ce5d0	ldp	x29, x30, [sp, #0xb0]
00000000002ce5d4	ldp	x20, x19, [sp, #0xa0]
00000000002ce5d8	ldp	x22, x21, [sp, #0x90]
00000000002ce5dc	ldp	x24, x23, [sp, #0x80]
00000000002ce5e0	add	sp, sp, #0xc0
00000000002ce5e4	ret
00000000002ce5e8	mov	x20, x0
00000000002ce5ec	ldursb	w8, [x29, #-0x31]
00000000002ce5f0	tbz	w8, #0x1f, 0x2ce67c
00000000002ce5f4	ldur	x0, [x29, #-0x48]
00000000002ce5f8	b	0x2ce66c
00000000002ce5fc	b	0x2ce678
00000000002ce600	b	0x2ce614
00000000002ce604	b	0x2ce62c
00000000002ce608	b	0x2ce644
00000000002ce60c	b	0x2ce65c
00000000002ce610	b	0x2ce678
00000000002ce614	mov	x20, x0
00000000002ce618	ldrsb	w8, [sp, #0x1f]
00000000002ce61c	tbz	w8, #0x1f, 0x2ce630
00000000002ce620	ldr	x0, [sp, #0x8]
00000000002ce624	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ce628	b	0x2ce630
00000000002ce62c	mov	x20, x0
00000000002ce630	ldrsb	w8, [sp, #0x37]
00000000002ce634	tbz	w8, #0x1f, 0x2ce648
00000000002ce638	ldr	x0, [sp, #0x20]
00000000002ce63c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ce640	b	0x2ce648
00000000002ce644	mov	x20, x0
00000000002ce648	ldrsb	w8, [sp, #0x4f]
00000000002ce64c	tbz	w8, #0x1f, 0x2ce660
00000000002ce650	ldr	x0, [sp, #0x38]
00000000002ce654	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ce658	b	0x2ce660
00000000002ce65c	mov	x20, x0
00000000002ce660	ldrsb	w8, [sp, #0x67]
00000000002ce664	tbz	w8, #0x1f, 0x2ce67c
00000000002ce668	ldr	x0, [sp, #0x50]
00000000002ce66c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ce670	b	0x2ce67c
00000000002ce674	b	0x2ce678
00000000002ce678	mov	x20, x0
00000000002ce67c	ldrsb	w8, [x19, #0x17]
00000000002ce680	tbz	w8, #0x1f, 0x2ce68c
00000000002ce684	ldr	x0, [x19]
; ... (truncated 3 instructions)
```

### `OSErrException::OSErrException(short)`

- **符号原名**：`__ZN14OSErrExceptionC2Es`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：110 行

```asm
00000000002ce0dc	sub	sp, sp, #0x170
00000000002ce0e0	stp	x28, x27, [sp, #0x130]
00000000002ce0e4	stp	x22, x21, [sp, #0x140]
00000000002ce0e8	stp	x20, x19, [sp, #0x150]
00000000002ce0ec	stp	x29, x30, [sp, #0x160]
00000000002ce0f0	add	x29, sp, #0x160
00000000002ce0f4	mov	x19, x0
00000000002ce0f8	adrp	x8, 941 ; 0x67b000
00000000002ce0fc	add	x8, x8, #0x498
00000000002ce100	add	x8, x8, #0x10
00000000002ce104	str	x8, [x0]
00000000002ce108	mov	x21, x0
00000000002ce10c	str	xzr, [x21, #0x8]!
00000000002ce110	stp	xzr, xzr, [x0, #0x10]
00000000002ce114	strh	w1, [x0, #0x20]
00000000002ce118	add	x20, sp, #0x18
00000000002ce11c	add	x0, sp, #0x18
00000000002ce120	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000002ce124	ldrsh	w0, [x19, #0x20]
00000000002ce128	mov	x22, sp
00000000002ce12c	mov	x8, sp
00000000002ce130	bl	__ZN14OSErrException17ErrorCodeToStringEs
00000000002ce134	add	x20, x20, #0x10
00000000002ce138	ldrb	w8, [sp, #0x17]
00000000002ce13c	sxtb	w9, w8
00000000002ce140	ldp	x10, x11, [sp]
00000000002ce144	cmp	w9, #0x0
00000000002ce148	csel	x1, x10, x22, lt
00000000002ce14c	csel	x2, x11, x8, lt
00000000002ce150	mov	x0, x20
00000000002ce154	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002ce158	ldrsb	w8, [sp, #0x17]
00000000002ce15c	tbz	w8, #0x1f, 0x2ce168
00000000002ce160	ldr	x0, [sp]
00000000002ce164	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ce168	adrp	x1, 856 ; 0x626000
00000000002ce16c	add	x1, x1, #0x348 ; literal pool for: " ("
00000000002ce170	mov	x0, x20
00000000002ce174	mov	w2, #0x2
00000000002ce178	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002ce17c	ldrsh	w1, [x19, #0x20]
00000000002ce180	bl	0x5756ec ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEs
00000000002ce184	adrp	x1, 839 ; 0x615000
00000000002ce188	add	x1, x1, #0x84 ; literal pool for: ")"
00000000002ce18c	mov	w2, #0x1
00000000002ce190	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002ce194	add	x8, sp, #0x18
00000000002ce198	add	x20, x8, #0x18
00000000002ce19c	mov	x8, sp
00000000002ce1a0	mov	x0, x20
00000000002ce1a4	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000002ce1a8	ldrsb	w8, [x19, #0x1f]
00000000002ce1ac	tbz	w8, #0x1f, 0x2ce1b8
00000000002ce1b0	ldr	x0, [x21]
00000000002ce1b4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ce1b8	ldr	q0, [sp]
00000000002ce1bc	str	q0, [x21]
00000000002ce1c0	ldr	x8, [sp, #0x10]
00000000002ce1c4	str	x8, [x21, #0x10]
00000000002ce1c8	adrp	x21, 940 ; 0x67a000
00000000002ce1cc	ldr	x21, [x21, #0x9e0] ; literal pool symbol address: __ZTTNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000002ce1d0	ldr	x8, [x21]
00000000002ce1d4	str	x8, [sp, #0x18]
00000000002ce1d8	ldur	x8, [x8, #-0x18]
00000000002ce1dc	add	x22, sp, #0x18
00000000002ce1e0	ldp	x9, x10, [x21, #0x40]
00000000002ce1e4	str	x9, [x22, x8]
00000000002ce1e8	adrp	x8, 940 ; 0x67a000
00000000002ce1ec	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000002ce1f0	add	x8, x8, #0x10
00000000002ce1f4	stp	x10, x8, [sp, #0x28]
00000000002ce1f8	ldrsb	w8, [sp, #0x87]
00000000002ce1fc	tbz	w8, #0x1f, 0x2ce208
00000000002ce200	ldr	x0, [sp, #0x70]
00000000002ce204	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ce208	mov	x0, x20
00000000002ce20c	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000002ce210	add	x1, x21, #0x8
00000000002ce214	add	x0, sp, #0x18
00000000002ce218	bl	0x575710 ; symbol stub for: __ZNSt3__114basic_iostreamIcNS_11char_traitsIcEEED2Ev
00000000002ce21c	add	x0, x22, #0x80
00000000002ce220	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000002ce224	mov	x0, x19
00000000002ce228	ldp	x29, x30, [sp, #0x160]
00000000002ce22c	ldp	x20, x19, [sp, #0x150]
00000000002ce230	ldp	x22, x21, [sp, #0x140]
00000000002ce234	ldp	x28, x27, [sp, #0x130]
00000000002ce238	add	sp, sp, #0x170
00000000002ce23c	ret
00000000002ce240	b	0x2ce268
00000000002ce244	mov	x20, x0
00000000002ce248	ldrsb	w8, [sp, #0x17]
00000000002ce24c	tbz	w8, #0x1f, 0x2ce26c
00000000002ce250	ldr	x0, [sp]
00000000002ce254	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ce258	b	0x2ce26c
00000000002ce25c	b	0x2ce268
00000000002ce260	mov	x20, x0
00000000002ce264	b	0x2ce274
00000000002ce268	mov	x20, x0
00000000002ce26c	add	x0, sp, #0x18
00000000002ce270	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000002ce274	ldrsb	w8, [x19, #0x1f]
00000000002ce278	tbz	w8, #0x1f, 0x2ce284
00000000002ce27c	ldr	x0, [x21]
00000000002ce280	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ce284	mov	x0, x19
00000000002ce288	bl	0x575968 ; symbol stub for: __ZNSt9exceptionD2Ev
00000000002ce28c	mov	x0, x20
00000000002ce290	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `OSErrException::TryCatchReturn(std::__1::function<short ()> const&)`

- **符号原名**：`__ZN14OSErrException14TryCatchReturnERKNSt3__18functionIFsvEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：79 行

```asm
00000000002ce6f4	sub	sp, sp, #0x40
00000000002ce6f8	stp	x20, x19, [sp, #0x20]
00000000002ce6fc	stp	x29, x30, [sp, #0x30]
00000000002ce700	add	x29, sp, #0x30
00000000002ce704	ldr	x0, [x0, #0x18]
00000000002ce708	cbz	x0, 0x2ce730
00000000002ce70c	ldr	x8, [x0]
00000000002ce710	ldr	x8, [x8, #0x30]
00000000002ce714	blr	x8
00000000002ce718	mov	x19, x0
00000000002ce71c	sxth	w0, w19
00000000002ce720	ldp	x29, x30, [sp, #0x30]
00000000002ce724	ldp	x20, x19, [sp, #0x20]
00000000002ce728	add	sp, sp, #0x40
00000000002ce72c	ret
00000000002ce730	bl	__ZNSt3__125__throw_bad_function_callB8ue170006Ev
00000000002ce734	brk	#0x1
00000000002ce738	mov	x19, x1
00000000002ce73c	cmp	w19, #0x4
00000000002ce740	b.ne	0x2ce754
00000000002ce744	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
00000000002ce748	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
00000000002ce74c	mov	w19, #0x0
00000000002ce750	b	0x2ce71c
00000000002ce754	cmp	w19, #0x3
00000000002ce758	b.ne	0x2ce76c
00000000002ce75c	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
00000000002ce760	ldrh	w19, [x0, #0x20]
00000000002ce764	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
00000000002ce768	b	0x2ce71c
00000000002ce76c	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
00000000002ce770	cmp	w19, #0x2
00000000002ce774	b.ne	0x2ce7a4
00000000002ce778	ldr	x8, [x0]
00000000002ce77c	ldr	x8, [x8, #0x10]
00000000002ce780	blr	x8
00000000002ce784	mov	x1, x0
00000000002ce788	add	x0, sp, #0x8
00000000002ce78c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002ce790	adrp	x0, 1026 ; 0x6d0000
00000000002ce794	add	x0, x0, #0xd68
00000000002ce798	add	x1, sp, #0x8
00000000002ce79c	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002ce7a0	b	0x2ce7c4
00000000002ce7a4	adrp	x1, 857 ; 0x627000
00000000002ce7a8	add	x1, x1, #0xf9 ; literal pool for: "An unknown error occurred"
00000000002ce7ac	add	x0, sp, #0x8
00000000002ce7b0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002ce7b4	adrp	x0, 1026 ; 0x6d0000
00000000002ce7b8	add	x0, x0, #0xd68
00000000002ce7bc	add	x1, sp, #0x8
00000000002ce7c0	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002ce7c4	ldrsb	w8, [sp, #0x1f]
00000000002ce7c8	tbz	w8, #0x1f, 0x2ce7d4
00000000002ce7cc	ldr	x0, [sp, #0x8]
00000000002ce7d0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ce7d4	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
00000000002ce7d8	mov	w19, #0x3ad
00000000002ce7dc	b	0x2ce71c
00000000002ce7e0	mov	x19, x0
00000000002ce7e4	ldrsb	w8, [sp, #0x1f]
00000000002ce7e8	tbz	w8, #0x1f, 0x2ce7fc
00000000002ce7ec	ldr	x0, [sp, #0x8]
00000000002ce7f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ce7f4	b	0x2ce7fc
00000000002ce7f8	mov	x19, x0
00000000002ce7fc	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
00000000002ce800	b	0x2ce824
00000000002ce804	mov	x19, x0
00000000002ce808	ldrsb	w8, [sp, #0x1f]
00000000002ce80c	tbz	w8, #0x1f, 0x2ce820
00000000002ce810	ldr	x0, [sp, #0x8]
00000000002ce814	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ce818	b	0x2ce820
00000000002ce81c	mov	x19, x0
00000000002ce820	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
00000000002ce824	mov	x0, x19
00000000002ce828	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
00000000002ce82c	bl	___clang_call_terminate
```

### `OSErrException::TryCatch(std::__1::function<void ()> const&)`

- **符号原名**：`__ZN14OSErrException8TryCatchERKNSt3__18functionIFvvEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：53 行

```asm
00000000002ce854	sub	sp, sp, #0x50
00000000002ce858	stp	x20, x19, [sp, #0x30]
00000000002ce85c	stp	x29, x30, [sp, #0x40]
00000000002ce860	add	x29, sp, #0x40
00000000002ce864	adrp	x8, 940 ; 0x67a000
00000000002ce868	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000002ce86c	ldr	x8, [x8]
00000000002ce870	stur	x8, [x29, #-0x18]
00000000002ce874	adrp	x8, 973 ; 0x69b000
00000000002ce878	add	x8, x8, #0xa20
00000000002ce87c	stp	x8, x0, [sp, #0x8]
00000000002ce880	add	x20, sp, #0x8
00000000002ce884	str	x20, [sp, #0x20]
00000000002ce888	add	x0, sp, #0x8
00000000002ce88c	bl	__ZN14OSErrException14TryCatchReturnERKNSt3__18functionIFsvEEE
00000000002ce890	mov	x19, x0
00000000002ce894	ldr	x0, [sp, #0x20]
00000000002ce898	cmp	x0, x20
00000000002ce89c	b.eq	0x2ce8ac
00000000002ce8a0	cbz	x0, 0x2ce8c0
00000000002ce8a4	mov	w8, #0x5
00000000002ce8a8	b	0x2ce8b4
00000000002ce8ac	mov	w8, #0x4
00000000002ce8b0	add	x0, sp, #0x8
00000000002ce8b4	ldr	x9, [x0]
00000000002ce8b8	ldr	x8, [x9, x8, lsl #3]
00000000002ce8bc	blr	x8
00000000002ce8c0	ldur	x8, [x29, #-0x18]
00000000002ce8c4	adrp	x9, 940 ; 0x67a000
00000000002ce8c8	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000002ce8cc	ldr	x9, [x9]
00000000002ce8d0	cmp	x9, x8
00000000002ce8d4	b.ne	0x2ce8ec
00000000002ce8d8	mov	x0, x19
00000000002ce8dc	ldp	x29, x30, [sp, #0x40]
00000000002ce8e0	ldp	x20, x19, [sp, #0x30]
00000000002ce8e4	add	sp, sp, #0x50
00000000002ce8e8	ret
00000000002ce8ec	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000002ce8f0	mov	x19, x0
00000000002ce8f4	ldr	x0, [sp, #0x20]
00000000002ce8f8	cmp	x0, x20
00000000002ce8fc	b.ne	0x2ce90c
00000000002ce900	mov	w8, #0x4
00000000002ce904	add	x0, sp, #0x8
00000000002ce908	b	0x2ce914
00000000002ce90c	cbz	x0, 0x2ce920
00000000002ce910	mov	w8, #0x5
00000000002ce914	ldr	x9, [x0]
00000000002ce918	ldr	x8, [x9, x8, lsl #3]
00000000002ce91c	blr	x8
00000000002ce920	mov	x0, x19
00000000002ce924	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `OSErrException::OSErrException(OSErrException const&)`

- **符号原名**：`__ZN14OSErrExceptionC1ERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：30 行

```asm
000000000001e0d0	stp	x20, x19, [sp, #-0x20]!
000000000001e0d4	stp	x29, x30, [sp, #0x10]
000000000001e0d8	add	x29, sp, #0x10
000000000001e0dc	mov	x20, x1
000000000001e0e0	mov	x19, x0
000000000001e0e4	adrp	x8, 1629 ; 0x67b000
000000000001e0e8	add	x8, x8, #0x498
000000000001e0ec	add	x8, x8, #0x10
000000000001e0f0	str	x8, [x0], #0x8
000000000001e0f4	ldrsb	w8, [x1, #0x1f]
000000000001e0f8	tbnz	w8, #0x1f, 0x1e114
000000000001e0fc	add	x8, x20, #0x8
000000000001e100	ldr	q0, [x8]
000000000001e104	ldr	x8, [x8, #0x10]
000000000001e108	str	x8, [x0, #0x10]
000000000001e10c	str	q0, [x0]
000000000001e110	b	0x1e11c
000000000001e114	ldp	x1, x2, [x20, #0x8]
000000000001e118	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000001e11c	ldrh	w8, [x20, #0x20]
000000000001e120	strh	w8, [x19, #0x20]
000000000001e124	mov	x0, x19
000000000001e128	ldp	x29, x30, [sp, #0x10]
000000000001e12c	ldp	x20, x19, [sp], #0x20
000000000001e130	ret
000000000001e134	mov	x20, x0
000000000001e138	mov	x0, x19
000000000001e13c	bl	0x575968 ; symbol stub for: __ZNSt9exceptionD2Ev
000000000001e140	mov	x0, x20
000000000001e144	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `OSErrException::ThrowIfErr(short)`

- **符号原名**：`__ZN14OSErrException10ThrowIfErrEs`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
00000000002ce694	stp	x20, x19, [sp, #-0x20]!
00000000002ce698	stp	x29, x30, [sp, #0x10]
00000000002ce69c	add	x29, sp, #0x10
00000000002ce6a0	cbnz	w0, 0x2ce6b0
00000000002ce6a4	ldp	x29, x30, [sp, #0x10]
00000000002ce6a8	ldp	x20, x19, [sp], #0x20
00000000002ce6ac	ret
00000000002ce6b0	mov	x20, x0
00000000002ce6b4	mov	w0, #0x28
00000000002ce6b8	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000002ce6bc	mov	x19, x0
00000000002ce6c0	mov	x1, x20
00000000002ce6c4	bl	__ZN14OSErrExceptionC1Es
00000000002ce6c8	adrp	x1, 941 ; 0x67b000
00000000002ce6cc	add	x1, x1, #0x480
00000000002ce6d0	adrp	x2, -713 ; 0x5000
00000000002ce6d4	add	x2, x2, #0x68c
00000000002ce6d8	mov	x0, x19
00000000002ce6dc	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000002ce6e0	mov	x20, x0
00000000002ce6e4	mov	x0, x19
00000000002ce6e8	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000002ce6ec	mov	x0, x20
00000000002ce6f0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `OSErrException::~OSErrException()`

- **符号原名**：`__ZN14OSErrExceptionD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
0000000000005b38	stp	x20, x19, [sp, #-0x20]!
0000000000005b3c	stp	x29, x30, [sp, #0x10]
0000000000005b40	add	x29, sp, #0x10
0000000000005b44	mov	x19, x0
0000000000005b48	adrp	x8, 1654 ; 0x67b000
0000000000005b4c	add	x8, x8, #0x498
0000000000005b50	add	x8, x8, #0x10
0000000000005b54	str	x8, [x0]
0000000000005b58	ldrsb	w8, [x0, #0x1f]
0000000000005b5c	tbz	w8, #0x1f, 0x5b68
0000000000005b60	ldr	x0, [x19, #0x8]
0000000000005b64	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000005b68	mov	x0, x19
0000000000005b6c	ldp	x29, x30, [sp, #0x10]
0000000000005b70	ldp	x20, x19, [sp], #0x20
0000000000005b74	b	0x575968 ; symbol stub for: __ZNSt9exceptionD2Ev
```

### `OSErrException::CustomErrorMessage(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN14OSErrException18CustomErrorMessageERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
00000000002ce830	stp	x29, x30, [sp, #-0x10]!
00000000002ce834	mov	x29, sp
00000000002ce838	mov	x1, x0
00000000002ce83c	adrp	x0, 1026 ; 0x6d0000
00000000002ce840	add	x0, x0, #0xd68
00000000002ce844	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002ce848	mov	w0, #0x3ad
00000000002ce84c	ldp	x29, x30, [sp], #0x10
00000000002ce850	ret
```

### `OSErrException::what() const`

- **符号原名**：`__ZNK14OSErrException4whatEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
0000000000005b8c	mov	x8, x0
0000000000005b90	add	x0, x0, #0x8
0000000000005b94	ldrsb	w8, [x8, #0x1f]
0000000000005b98	tbnz	w8, #0x1f, 0x5ba0
0000000000005b9c	ret
0000000000005ba0	ldr	x0, [x0]
0000000000005ba4	ret
```

### `OSErrException::~OSErrException()`

- **符号原名**：`__ZN14OSErrExceptionD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000005b78	stp	x29, x30, [sp, #-0x10]!
0000000000005b7c	mov	x29, sp
0000000000005b80	bl	__ZN14OSErrExceptionD2Ev
0000000000005b84	ldp	x29, x30, [sp], #0x10
0000000000005b88	b	0x5759a4 ; symbol stub for: __ZdlPv
```


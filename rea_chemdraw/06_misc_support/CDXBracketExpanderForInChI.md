# 类反汇编规范：`CDXBracketExpanderForInChI`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：13

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXBracketExpanderForInChI::GetCDXBond(int)` | 51 | Complex |
| `CDXBracketExpanderForInChI::DuplicateAtom(int)` | 111 | Complex |
| `CDXBracketExpanderForInChI::DuplicateBond(int, int, int)` | 23 | Medium |
| `CDXBracketExpanderForInChI::DuplicateBond(int, int, int, int)` | 76 | Complex |
| `CDXBracketExpanderForInChI::DuplicateBonds(std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>> const&)` | 81 | Complex |
| `CDXBracketExpanderForInChI::GetAtoms(int, int&, int&)` | 148 | Complex |
| `CDXBracketExpanderForInChI::ChangeBondOnAtom(int, int, int)` | 73 | Complex |
| `CDXBracketExpanderForInChI::SetAtoms(int, int, int)` | 40 | Complex |
| `CDXBracketExpanderForInChI::UnsupportedType(char const*)` | 57 | Complex |
| `CDXBracketExpanderForInChI::CleanupAfterExpansionOneRepeat(std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&)` | 140 | Complex |
| `CDXBracketExpanderForInChI::~CDXBracketExpanderForInChI()` | 16 | Medium |
| `CDXBracketExpanderForInChI::~CDXBracketExpanderForInChI()` | 17 | Medium |
| `CDXBracketExpanderForInChI::CDXBracketExpanderForInChI(InChIData&, CDXObject const*, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, std::__1::map<int, std::__1::pair<int, int>, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, std::__1::pair<int, int>>>>&)` | 41 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXBracketExpanderForInChI::GetAtoms(int, int&, int&)`

- **符号原名**：`__ZN26CDXBracketExpanderForInChI8GetAtomsEiRiS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：148 行

```asm
00000000002efa6c	sub	sp, sp, #0x70
00000000002efa70	stp	x22, x21, [sp, #0x40]
00000000002efa74	stp	x20, x19, [sp, #0x50]
00000000002efa78	stp	x29, x30, [sp, #0x60]
00000000002efa7c	add	x29, sp, #0x60
00000000002efa80	mov	x19, x3
00000000002efa84	mov	x20, x2
00000000002efa88	mov	x21, x0
00000000002efa8c	stur	w1, [x29, #-0x24]
00000000002efa90	mov	x22, x0
00000000002efa94	ldr	x9, [x22, #0xa8]!
00000000002efa98	cbz	x9, 0x2efad0
00000000002efa9c	mov	x8, x22
00000000002efaa0	ldr	w10, [x9, #0x1c]
00000000002efaa4	add	x11, x9, #0x8
00000000002efaa8	cmp	w10, w1
00000000002efaac	csel	x10, x11, x9, lt
00000000002efab0	csel	x8, x8, x9, lt
00000000002efab4	ldr	x9, [x10]
00000000002efab8	cbnz	x9, 0x2efaa0
00000000002efabc	cmp	x8, x22
00000000002efac0	b.eq	0x2efad0
00000000002efac4	ldr	w9, [x8, #0x1c]
00000000002efac8	cmp	w9, w1
00000000002efacc	b.le	0x2efb48
00000000002efad0	mov	x0, x21
00000000002efad4	bl	__ZN26CDXBracketExpanderForInChI10GetCDXBondEi
00000000002efad8	cbz	x0, 0x2efb38
00000000002efadc	ldr	x9, [x21, #0x10]
00000000002efae0	ldr	x11, [x9, #0x8]!
00000000002efae4	cbz	x11, 0x2efbe8
00000000002efae8	mov	x8, x0
00000000002efaec	sub	x0, x22, #0x8
00000000002efaf0	ldr	w12, [x8, #0x138]
00000000002efaf4	mov	x10, x9
00000000002efaf8	mov	x13, x9
00000000002efafc	mov	x14, x11
00000000002efb00	ldr	w15, [x14, #0x1c]
00000000002efb04	add	x16, x14, #0x8
00000000002efb08	cmp	w15, w12
00000000002efb0c	csel	x15, x16, x14, lt
00000000002efb10	csel	x13, x13, x14, lt
00000000002efb14	ldr	x14, [x15]
00000000002efb18	cbnz	x14, 0x2efb00
00000000002efb1c	cmp	x13, x9
00000000002efb20	b.eq	0x2efb30
00000000002efb24	ldr	w14, [x13, #0x1c]
00000000002efb28	cmp	w14, w12
00000000002efb2c	b.le	0x2efb5c
00000000002efb30	mov	w12, #-0x1
00000000002efb34	b	0x2efb60
00000000002efb38	mov	w8, #-0x1
00000000002efb3c	str	w8, [x19]
00000000002efb40	str	w8, [x20]
00000000002efb44	b	0x2efbd4
00000000002efb48	ldr	w9, [x8, #0x20]
00000000002efb4c	str	w9, [x20]
00000000002efb50	ldr	w8, [x8, #0x24]
00000000002efb54	str	w8, [x19]
00000000002efb58	b	0x2efbd4
00000000002efb5c	ldr	w12, [x13, #0x20]
00000000002efb60	str	w12, [x20]
00000000002efb64	ldr	w8, [x8, #0x13c]
00000000002efb68	ldr	w12, [x11, #0x1c]
00000000002efb6c	add	x13, x11, #0x8
00000000002efb70	cmp	w12, w8
00000000002efb74	csel	x12, x13, x11, lt
00000000002efb78	csel	x10, x10, x11, lt
00000000002efb7c	ldr	x11, [x12]
00000000002efb80	cbnz	x11, 0x2efb68
00000000002efb84	cmp	x10, x9
00000000002efb88	b.eq	0x2efbf0
00000000002efb8c	ldr	w9, [x10, #0x1c]
00000000002efb90	cmp	w9, w8
00000000002efb94	b.gt	0x2efbf0
00000000002efb98	ldr	w21, [x10, #0x20]
00000000002efb9c	str	w21, [x19]
00000000002efba0	ldr	w19, [x20]
00000000002efba4	cmn	w19, #0x1
00000000002efba8	ccmn	w21, #0x1, #0x4, ne
00000000002efbac	b.eq	0x2efbf8
00000000002efbb0	sub	x8, x29, #0x24
00000000002efbb4	str	x8, [sp, #0x20]
00000000002efbb8	adrp	x2, 1717 ; 0x9a4000
00000000002efbbc	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000002efbc0	sub	x1, x29, #0x24
00000000002efbc4	add	x3, sp, #0x20
00000000002efbc8	add	x4, sp, #0x8
00000000002efbcc	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairIiiEEEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS2_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000002efbd0	stp	w19, w21, [x0, #0x20]
00000000002efbd4	ldp	x29, x30, [sp, #0x60]
00000000002efbd8	ldp	x20, x19, [sp, #0x50]
00000000002efbdc	ldp	x22, x21, [sp, #0x40]
00000000002efbe0	add	sp, sp, #0x70
00000000002efbe4	ret
00000000002efbe8	mov	w8, #-0x1
00000000002efbec	str	w8, [x20]
00000000002efbf0	mov	w8, #-0x1
00000000002efbf4	str	w8, [x19]
00000000002efbf8	mov	w0, #0x30
00000000002efbfc	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000002efc00	mov	x19, x0
00000000002efc04	adrp	x1, 1588 ; 0x923000
00000000002efc08	add	x1, x1, #0x2b4 ; literal pool for: "Cannot expand bracketed group containing contracted label"
00000000002efc0c	add	x0, sp, #0x20
00000000002efc10	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002efc14	adrp	x1, 1574 ; 0x915000
00000000002efc18	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000002efc1c	add	x0, sp, #0x8
00000000002efc20	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002efc24	mov	w21, #0x1
00000000002efc28	add	x1, sp, #0x20
00000000002efc2c	add	x3, sp, #0x8
00000000002efc30	mov	x0, x19
00000000002efc34	mov	w2, #-0x1
00000000002efc38	bl	__ZN11ffTextErrorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiS8_
00000000002efc3c	mov	w21, #0x0
00000000002efc40	adrp	x1, 1745 ; 0x9c0000
00000000002efc44	add	x1, x1, #0x148
00000000002efc48	adrp	x2, -470 ; 0x119000
00000000002efc4c	add	x2, x2, #0xd48
00000000002efc50	mov	x0, x19
00000000002efc54	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000002efc58	brk	#0x1
00000000002efc5c	mov	x20, x0
00000000002efc60	ldrsb	w8, [sp, #0x1f]
00000000002efc64	tbz	w8, #0x1f, 0x2efc70
00000000002efc68	ldr	x0, [sp, #0x8]
00000000002efc6c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002efc70	ldrsb	w8, [sp, #0x37]
00000000002efc74	tbz	w8, #0x1f, 0x2efc88
00000000002efc78	ldr	x0, [sp, #0x20]
00000000002efc7c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002efc80	tbnz	w21, #0x0, 0x2efcac
00000000002efc84	b	0x2efcb4
00000000002efc88	cbnz	w21, 0x2efcac
00000000002efc8c	b	0x2efcb4
00000000002efc90	mov	x20, x0
00000000002efc94	ldrsb	w8, [sp, #0x37]
00000000002efc98	tbz	w8, #0x1f, 0x2efcac
00000000002efc9c	ldr	x0, [sp, #0x20]
00000000002efca0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002efca4	b	0x2efcac
00000000002efca8	mov	x20, x0
00000000002efcac	mov	x0, x19
00000000002efcb0	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000002efcb4	mov	x0, x20
00000000002efcb8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXBracketExpanderForInChI::CleanupAfterExpansionOneRepeat(std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&)`

- **符号原名**：`__ZN26CDXBracketExpanderForInChI30CleanupAfterExpansionOneRepeatERNSt3__13mapIiiNS0_4lessIiEENS0_9allocatorINS0_4pairIKiiEEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：140 行

```asm
00000000002eff64	sub	sp, sp, #0x70
00000000002eff68	stp	x28, x27, [sp, #0x10]
00000000002eff6c	stp	x26, x25, [sp, #0x20]
00000000002eff70	stp	x24, x23, [sp, #0x30]
00000000002eff74	stp	x22, x21, [sp, #0x40]
00000000002eff78	stp	x20, x19, [sp, #0x50]
00000000002eff7c	stp	x29, x30, [sp, #0x60]
00000000002eff80	add	x29, sp, #0x60
00000000002eff84	ldr	x8, [x0, #0x80]
00000000002eff88	ldp	x8, x9, [x8, #0x58]
00000000002eff8c	sub	x8, x9, x8
00000000002eff90	asr	x8, x8, #2
00000000002eff94	mov	x9, #-0x5555555555555556
00000000002eff98	movk	x9, #0xaaab
00000000002eff9c	mul	x8, x8, x9
00000000002effa0	cmp	w8, #0x1
00000000002effa4	b.lt	0x2f016c
00000000002effa8	mov	x19, x0
00000000002effac	mov	x22, #0x0
00000000002effb0	mov	x23, #0x5555555555555555
00000000002effb4	movk	x23, #0x1555, lsl #48
00000000002effb8	add	x24, x1, #0x8
00000000002effbc	and	x25, x8, #0xffffffff
00000000002effc0	mov	w26, #0xc
00000000002effc4	mov	x27, sp
00000000002effc8	ldr	x9, [x24]
00000000002effcc	cbz	x9, 0x2f0160
00000000002effd0	ldr	x28, [x19, #0x80]
00000000002effd4	mov	x20, x28
00000000002effd8	ldr	x8, [x20, #0x58]!
00000000002effdc	madd	x11, x22, x26, x8
00000000002effe0	ldrsh	w10, [x11, #0x8]
00000000002effe4	mov	x12, x24
00000000002effe8	mov	x13, x9
00000000002effec	ldr	w14, [x13, #0x1c]
00000000002efff0	add	x15, x13, #0x8
00000000002efff4	cmp	w14, w10
00000000002efff8	csel	x14, x15, x13, lt
00000000002efffc	csel	x12, x12, x13, lt
00000000002f0000	ldr	x13, [x14]
00000000002f0004	cbnz	x13, 0x2effec
00000000002f0008	cmp	x12, x24
00000000002f000c	b.eq	0x2f0160
00000000002f0010	ldr	w13, [x12, #0x1c]
00000000002f0014	cmp	w13, w10
00000000002f0018	b.gt	0x2f0160
00000000002f001c	mov	x10, #0x0
00000000002f0020	ldr	w13, [x11, #0x8]
00000000002f0024	str	w13, [sp, #0x8]
00000000002f0028	ldr	x11, [x11]
00000000002f002c	str	x11, [sp]
00000000002f0030	ldr	w11, [x12, #0x20]
00000000002f0034	strh	w11, [sp, #0x8]
00000000002f0038	ldrsh	w12, [x27, x10, lsl #1]
00000000002f003c	mov	x11, x24
00000000002f0040	mov	x13, x9
00000000002f0044	ldr	w14, [x13, #0x1c]
00000000002f0048	add	x15, x13, #0x8
00000000002f004c	cmp	w14, w12
00000000002f0050	csel	x14, x15, x13, lt
00000000002f0054	csel	x11, x11, x13, lt
00000000002f0058	ldr	x13, [x14]
00000000002f005c	cbnz	x13, 0x2f0044
00000000002f0060	cmp	x11, x24
00000000002f0064	b.eq	0x2f007c
00000000002f0068	ldr	w13, [x11, #0x1c]
00000000002f006c	cmp	w13, w12
00000000002f0070	b.gt	0x2f007c
00000000002f0074	ldr	w11, [x11, #0x20]
00000000002f0078	strh	w11, [x27, x10, lsl #1]
00000000002f007c	add	x10, x10, #0x1
00000000002f0080	cmp	x10, #0x4
00000000002f0084	b.ne	0x2f0038
00000000002f0088	mov	x0, x28
00000000002f008c	ldr	x10, [x0, #0x68]!
00000000002f0090	ldur	x9, [x0, #-0x8]
00000000002f0094	cmp	x9, x10
00000000002f0098	b.eq	0x2f00b8
00000000002f009c	ldr	x8, [sp]
00000000002f00a0	str	x8, [x9]
00000000002f00a4	ldr	w8, [sp, #0x8]
00000000002f00a8	str	w8, [x9, #0x8]
00000000002f00ac	add	x8, x9, #0xc
00000000002f00b0	str	x8, [x28, #0x60]
00000000002f00b4	b	0x2f0160
00000000002f00b8	sub	x8, x9, x8
00000000002f00bc	asr	x8, x8, #2
00000000002f00c0	mov	x9, #-0x5555555555555556
00000000002f00c4	movk	x9, #0xaaab
00000000002f00c8	mul	x21, x8, x9
00000000002f00cc	add	x8, x21, #0x1
00000000002f00d0	cmp	x8, x23
00000000002f00d4	b.hi	0x2f018c
00000000002f00d8	lsl	x9, x21, #1
00000000002f00dc	cmp	x9, x8
00000000002f00e0	csel	x8, x9, x8, hi
00000000002f00e4	mov	x9, #-0x5555555555555556
00000000002f00e8	movk	x9, #0xaaa, lsl #48
00000000002f00ec	cmp	x21, x9
00000000002f00f0	csel	x1, x8, x23, lo
00000000002f00f4	cbz	x1, 0x2f0100
00000000002f00f8	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorI16tagINCHIStereo0DEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS6_m
00000000002f00fc	b	0x2f0104
00000000002f0100	mov	x0, #0x0
00000000002f0104	madd	x9, x21, x26, x0
00000000002f0108	ldr	x8, [sp]
00000000002f010c	str	x8, [x9]
00000000002f0110	ldr	w8, [sp, #0x8]
00000000002f0114	str	w8, [x9, #0x8]
00000000002f0118	ldp	x11, x8, [x28, #0x58]
00000000002f011c	mov	x10, x9
00000000002f0120	cmp	x8, x11
00000000002f0124	b.eq	0x2f0144
00000000002f0128	ldr	x12, [x8, #-0xc]!
00000000002f012c	ldr	w13, [x8, #0x8]
00000000002f0130	str	x12, [x10, #-0xc]!
00000000002f0134	str	w13, [x10, #0x8]
00000000002f0138	cmp	x8, x11
00000000002f013c	b.ne	0x2f0128
00000000002f0140	ldr	x8, [x20]
00000000002f0144	madd	x11, x1, x26, x0
00000000002f0148	add	x9, x9, #0xc
00000000002f014c	stp	x10, x9, [x28, #0x58]
00000000002f0150	str	x11, [x28, #0x68]
00000000002f0154	cbz	x8, 0x2f0160
00000000002f0158	mov	x0, x8
00000000002f015c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f0160	add	x22, x22, #0x1
00000000002f0164	cmp	x22, x25
00000000002f0168	b.ne	0x2effc8
00000000002f016c	ldp	x29, x30, [sp, #0x60]
00000000002f0170	ldp	x20, x19, [sp, #0x50]
00000000002f0174	ldp	x22, x21, [sp, #0x40]
00000000002f0178	ldp	x24, x23, [sp, #0x30]
00000000002f017c	ldp	x26, x25, [sp, #0x20]
00000000002f0180	ldp	x28, x27, [sp, #0x10]
00000000002f0184	add	sp, sp, #0x70
00000000002f0188	ret
00000000002f018c	mov	x0, x20
00000000002f0190	bl	__ZNKSt3__16vectorI16tagINCHIStereo0DNS_9allocatorIS1_EEE20__throw_length_errorB8ue170006Ev
```

### `CDXBracketExpanderForInChI::DuplicateAtom(int)`

- **符号原名**：`__ZN26CDXBracketExpanderForInChI13DuplicateAtomEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：111 行

```asm
00000000002ef4d4	stp	x24, x23, [sp, #-0x40]!
00000000002ef4d8	stp	x22, x21, [sp, #0x10]
00000000002ef4dc	stp	x20, x19, [sp, #0x20]
00000000002ef4e0	stp	x29, x30, [sp, #0x30]
00000000002ef4e4	add	x29, sp, #0x30
00000000002ef4e8	mov	x19, x0
00000000002ef4ec	ldr	x21, [x0, #0x80]
00000000002ef4f0	mov	x20, x21
00000000002ef4f4	ldr	x10, [x20, #0x40]!
00000000002ef4f8	mov	w8, #0x78
00000000002ef4fc	smaddl	x22, w1, w8, x10
00000000002ef500	ldr	x8, [x21, #0x48]
00000000002ef504	mov	x0, x21
00000000002ef508	ldr	x9, [x0, #0x50]!
00000000002ef50c	cmp	x8, x9
00000000002ef510	b.eq	0x2ef548
00000000002ef514	ldp	q0, q1, [x22]
00000000002ef518	ldp	q2, q3, [x22, #0x20]
00000000002ef51c	stp	q2, q3, [x8, #0x20]
00000000002ef520	stp	q0, q1, [x8]
00000000002ef524	ldp	q0, q1, [x22, #0x40]
00000000002ef528	ldr	q2, [x22, #0x60]
00000000002ef52c	ldr	x9, [x22, #0x70]
00000000002ef530	str	x9, [x8, #0x70]
00000000002ef534	stp	q1, q2, [x8, #0x50]
00000000002ef538	str	q0, [x8, #0x40]
00000000002ef53c	add	x8, x8, #0x78
00000000002ef540	str	x8, [x21, #0x48]
00000000002ef544	b	0x2ef648
00000000002ef548	mov	x9, #0x2222222222222222
00000000002ef54c	movk	x9, #0x222, lsl #48
00000000002ef550	sub	x8, x8, x10
00000000002ef554	asr	x8, x8, #3
00000000002ef558	mov	x10, #-0x1111111111111112
00000000002ef55c	movk	x10, #0xeeef
00000000002ef560	mul	x23, x8, x10
00000000002ef564	add	x8, x23, #0x1
00000000002ef568	cmp	x8, x9
00000000002ef56c	b.hi	0x2ef688
00000000002ef570	lsl	x10, x23, #1
00000000002ef574	cmp	x10, x8
00000000002ef578	csel	x8, x10, x8, hi
00000000002ef57c	mov	x10, #0x1111111111111111
00000000002ef580	movk	x10, #0x111, lsl #48
00000000002ef584	cmp	x23, x10
00000000002ef588	csel	x1, x8, x9, lo
00000000002ef58c	cbz	x1, 0x2ef598
00000000002ef590	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorI12tagInchiAtomEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS6_m
00000000002ef594	b	0x2ef59c
00000000002ef598	mov	x0, #0x0
00000000002ef59c	mov	w8, #0x78
00000000002ef5a0	madd	x10, x23, x8, x0
00000000002ef5a4	madd	x8, x1, x8, x0
00000000002ef5a8	ldp	q0, q1, [x22]
00000000002ef5ac	ldp	q2, q3, [x22, #0x20]
00000000002ef5b0	stp	q2, q3, [x10, #0x20]
00000000002ef5b4	stp	q0, q1, [x10]
00000000002ef5b8	ldp	q0, q1, [x22, #0x40]
00000000002ef5bc	ldr	q2, [x22, #0x60]
00000000002ef5c0	ldr	x9, [x22, #0x70]
00000000002ef5c4	str	x9, [x10, #0x70]
00000000002ef5c8	stp	q1, q2, [x10, #0x50]
00000000002ef5cc	str	q0, [x10, #0x40]
00000000002ef5d0	add	x9, x10, #0x78
00000000002ef5d4	ldp	x11, x0, [x21, #0x40]
00000000002ef5d8	cmp	x0, x11
00000000002ef5dc	b.eq	0x2ef638
00000000002ef5e0	ldur	q0, [x0, #-0x78]
00000000002ef5e4	ldur	q1, [x0, #-0x68]
00000000002ef5e8	ldur	q2, [x0, #-0x58]
00000000002ef5ec	ldur	q3, [x0, #-0x48]
00000000002ef5f0	stur	q3, [x10, #-0x48]
00000000002ef5f4	stur	q2, [x10, #-0x58]
00000000002ef5f8	stur	q1, [x10, #-0x68]
00000000002ef5fc	stur	q0, [x10, #-0x78]
00000000002ef600	ldur	q0, [x0, #-0x38]
00000000002ef604	ldur	q1, [x0, #-0x28]
00000000002ef608	ldur	q2, [x0, #-0x18]
00000000002ef60c	ldur	x12, [x0, #-0x8]
00000000002ef610	sub	x13, x0, #0x78
00000000002ef614	stur	x12, [x10, #-0x8]
00000000002ef618	stur	q2, [x10, #-0x18]
00000000002ef61c	stur	q1, [x10, #-0x28]
00000000002ef620	stur	q0, [x10, #-0x38]
00000000002ef624	sub	x10, x10, #0x78
00000000002ef628	mov	x0, x13
00000000002ef62c	cmp	x13, x11
00000000002ef630	b.ne	0x2ef5e0
00000000002ef634	ldr	x0, [x20]
00000000002ef638	stp	x10, x9, [x21, #0x40]
00000000002ef63c	str	x8, [x21, #0x50]
00000000002ef640	cbz	x0, 0x2ef648
00000000002ef644	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ef648	ldr	x0, [x19, #0x80]
00000000002ef64c	bl	__ZN9InChIData19ThrowIfTooManyAtomsEv
00000000002ef650	ldr	x8, [x19, #0x80]
00000000002ef654	ldp	x8, x9, [x8, #0x40]
00000000002ef658	sturh	wzr, [x9, #-0xa]
00000000002ef65c	sub	x8, x9, x8
00000000002ef660	lsr	x8, x8, #3
00000000002ef664	mov	w9, #0xeeef
00000000002ef668	movk	w9, #0xeeee, lsl #16
00000000002ef66c	mov	w10, #-0x1
00000000002ef670	madd	w0, w8, w9, w10
00000000002ef674	ldp	x29, x30, [sp, #0x30]
00000000002ef678	ldp	x20, x19, [sp, #0x20]
00000000002ef67c	ldp	x22, x21, [sp, #0x10]
00000000002ef680	ldp	x24, x23, [sp], #0x40
00000000002ef684	ret
00000000002ef688	mov	x0, x20
00000000002ef68c	bl	__ZNKSt3__16vectorI12tagInchiAtomNS_9allocatorIS1_EEE20__throw_length_errorB8ue170006Ev
```

### `CDXBracketExpanderForInChI::DuplicateBonds(std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>> const&)`

- **符号原名**：`__ZN26CDXBracketExpanderForInChI14DuplicateBondsERKNSt3__13mapIiiNS0_4lessIiEENS0_9allocatorINS0_4pairIKiiEEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：81 行

```asm
00000000002ef928	stp	x28, x27, [sp, #-0x60]!
00000000002ef92c	stp	x26, x25, [sp, #0x10]
00000000002ef930	stp	x24, x23, [sp, #0x20]
00000000002ef934	stp	x22, x21, [sp, #0x30]
00000000002ef938	stp	x20, x19, [sp, #0x40]
00000000002ef93c	stp	x29, x30, [sp, #0x50]
00000000002ef940	add	x29, sp, #0x50
00000000002ef944	ldr	x8, [x0, #0x80]
00000000002ef948	ldp	x24, x9, [x8, #0x40]
00000000002ef94c	cmp	x9, x24
00000000002ef950	b.eq	0x2efa50
00000000002ef954	mov	x19, x0
00000000002ef958	mov	x20, #0x0
00000000002ef95c	add	x21, x1, #0x8
00000000002ef960	mov	x22, #-0x1111111111111112
00000000002ef964	movk	x22, #0xeeef
00000000002ef968	mov	w23, #0x78
00000000002ef96c	ldr	x9, [x21]
00000000002ef970	cbz	x9, 0x2efa34
00000000002ef974	mov	x25, x21
00000000002ef978	ldrsw	x10, [x9, #0x1c]
00000000002ef97c	add	x11, x9, #0x8
00000000002ef980	cmp	x20, x10
00000000002ef984	csel	x10, x11, x9, gt
00000000002ef988	csel	x25, x25, x9, gt
00000000002ef98c	ldr	x9, [x10]
00000000002ef990	cbnz	x9, 0x2ef978
00000000002ef994	cmp	x25, x21
00000000002ef998	b.eq	0x2efa34
00000000002ef99c	ldrsw	x9, [x25, #0x1c]
00000000002ef9a0	cmp	x20, x9
00000000002ef9a4	b.lt	0x2efa34
00000000002ef9a8	madd	x26, x20, x23, x24
00000000002ef9ac	ldrsh	w9, [x26, #0x6e]!
00000000002ef9b0	cmp	w9, #0x1
00000000002ef9b4	b.lt	0x2efa34
00000000002ef9b8	mov	x27, #0x0
00000000002ef9bc	madd	x8, x20, x23, x24
00000000002ef9c0	add	x8, x8, x27, lsl #1
00000000002ef9c4	ldrsh	x2, [x8, #0x18]
00000000002ef9c8	ldr	x10, [x21]
00000000002ef9cc	cmp	x20, x2
00000000002ef9d0	ccmp	x10, #0x0, #0x4, lt
00000000002ef9d4	b.eq	0x2efa24
00000000002ef9d8	mov	x8, x21
00000000002ef9dc	ldr	w11, [x10, #0x1c]
00000000002ef9e0	add	x12, x10, #0x8
00000000002ef9e4	cmp	w11, w2
00000000002ef9e8	csel	x11, x12, x10, lt
00000000002ef9ec	csel	x8, x8, x10, lt
00000000002ef9f0	ldr	x10, [x11]
00000000002ef9f4	cbnz	x10, 0x2ef9dc
00000000002ef9f8	cmp	x8, x21
00000000002ef9fc	b.eq	0x2efa24
00000000002efa00	ldr	w10, [x8, #0x1c]
00000000002efa04	cmp	w10, w2
00000000002efa08	b.gt	0x2efa24
00000000002efa0c	ldr	w3, [x25, #0x20]
00000000002efa10	ldr	w4, [x8, #0x20]
00000000002efa14	mov	x0, x19
00000000002efa18	mov	x1, x20
00000000002efa1c	bl	__ZN26CDXBracketExpanderForInChI13DuplicateBondEiiii
00000000002efa20	ldrh	w9, [x26]
00000000002efa24	add	x27, x27, #0x1
00000000002efa28	cmp	x27, w9, sxth
00000000002efa2c	b.lt	0x2ef9bc
00000000002efa30	ldr	x8, [x19, #0x80]
00000000002efa34	add	x20, x20, #0x1
00000000002efa38	ldp	x24, x9, [x8, #0x40]
00000000002efa3c	sub	x9, x9, x24
00000000002efa40	asr	x9, x9, #3
00000000002efa44	mul	x9, x9, x22
00000000002efa48	cmp	x9, x20
00000000002efa4c	b.hi	0x2ef96c
00000000002efa50	ldp	x29, x30, [sp, #0x50]
00000000002efa54	ldp	x20, x19, [sp, #0x40]
00000000002efa58	ldp	x22, x21, [sp, #0x30]
00000000002efa5c	ldp	x24, x23, [sp, #0x20]
00000000002efa60	ldp	x26, x25, [sp, #0x10]
00000000002efa64	ldp	x28, x27, [sp], #0x60
00000000002efa68	ret
```

### `CDXBracketExpanderForInChI::DuplicateBond(int, int, int, int)`

- **符号原名**：`__ZN26CDXBracketExpanderForInChI13DuplicateBondEiiii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：76 行

```asm
00000000002ef7f8	ldr	x8, [x0, #0x80]
00000000002ef7fc	ldr	x8, [x8, #0x40]
00000000002ef800	mov	w9, #0x78
00000000002ef804	smaddl	x10, w1, w9, x8
00000000002ef808	ldrsh	w12, [x10, #0x6e]
00000000002ef80c	cmp	w12, #0x1
00000000002ef810	b.lt	0x2ef898
00000000002ef814	mov	x10, #0x0
00000000002ef818	sxtw	x11, w1
00000000002ef81c	and	x12, x12, #0xffff
00000000002ef820	mov	w13, #0x78
00000000002ef824	smaddl	x13, w11, w13, x8
00000000002ef828	add	x14, x13, x10, lsl #1
00000000002ef82c	ldrsh	w14, [x14, #0x18]
00000000002ef830	cmp	w14, w2
00000000002ef834	b.eq	0x2ef848
00000000002ef838	add	x10, x10, #0x1
00000000002ef83c	cmp	x12, x10
00000000002ef840	b.ne	0x2ef828
00000000002ef844	b	0x2ef898
00000000002ef848	mov	w12, #0x78
00000000002ef84c	smaddl	x13, w3, w12, x8
00000000002ef850	ldrsh	x14, [x13, #0x6e]
00000000002ef854	add	x14, x13, x14, lsl #1
00000000002ef858	strh	w4, [x14, #0x18]
00000000002ef85c	smaddl	x8, w11, w12, x8
00000000002ef860	add	x8, x8, x10
00000000002ef864	ldrb	w10, [x8, #0x40]
00000000002ef868	ldrsh	x11, [x13, #0x6e]
00000000002ef86c	add	x11, x13, x11
00000000002ef870	strb	w10, [x11, #0x40]
00000000002ef874	ldrb	w8, [x8, #0x54]
00000000002ef878	ldrsh	x10, [x13, #0x6e]
00000000002ef87c	add	x10, x13, x10
00000000002ef880	strb	w8, [x10, #0x54]
00000000002ef884	ldrh	w8, [x13, #0x6e]
00000000002ef888	add	w8, w8, #0x1
00000000002ef88c	strh	w8, [x13, #0x6e]
00000000002ef890	ldr	x8, [x0, #0x80]
00000000002ef894	ldr	x8, [x8, #0x40]
00000000002ef898	smaddl	x9, w2, w9, x8
00000000002ef89c	ldrsh	w11, [x9, #0x6e]
00000000002ef8a0	cmp	w11, #0x1
00000000002ef8a4	b.lt	0x2ef8d8
00000000002ef8a8	mov	x9, #0x0
00000000002ef8ac	sxtw	x10, w2
00000000002ef8b0	and	x11, x11, #0xffff
00000000002ef8b4	mov	w12, #0x78
00000000002ef8b8	smaddl	x12, w10, w12, x8
00000000002ef8bc	add	x13, x12, x9, lsl #1
00000000002ef8c0	ldrsh	w13, [x13, #0x18]
00000000002ef8c4	cmp	w13, w1
00000000002ef8c8	b.eq	0x2ef8dc
00000000002ef8cc	add	x9, x9, #0x1
00000000002ef8d0	cmp	x11, x9
00000000002ef8d4	b.ne	0x2ef8bc
00000000002ef8d8	ret
00000000002ef8dc	mov	w11, #0x78
00000000002ef8e0	smaddl	x12, w4, w11, x8
00000000002ef8e4	ldrsh	x13, [x12, #0x6e]
00000000002ef8e8	add	x13, x12, x13, lsl #1
00000000002ef8ec	strh	w3, [x13, #0x18]
00000000002ef8f0	smaddl	x8, w10, w11, x8
00000000002ef8f4	add	x8, x8, x9
00000000002ef8f8	ldrb	w9, [x8, #0x40]
00000000002ef8fc	ldrsh	x10, [x12, #0x6e]
00000000002ef900	add	x10, x12, x10
00000000002ef904	strb	w9, [x10, #0x40]
00000000002ef908	ldrb	w8, [x8, #0x54]
00000000002ef90c	ldrsh	x9, [x12, #0x6e]
00000000002ef910	add	x9, x12, x9
00000000002ef914	strb	w8, [x9, #0x54]
00000000002ef918	ldrh	w8, [x12, #0x6e]
00000000002ef91c	add	w8, w8, #0x1
00000000002ef920	strh	w8, [x12, #0x6e]
00000000002ef924	ret
```

### `CDXBracketExpanderForInChI::ChangeBondOnAtom(int, int, int)`

- **符号原名**：`__ZN26CDXBracketExpanderForInChI16ChangeBondOnAtomEiii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：73 行

```asm
00000000002efcbc	stp	x22, x21, [sp, #-0x20]!
00000000002efcc0	stp	x20, x19, [sp, #0x10]
00000000002efcc4	cmp	w2, w3
00000000002efcc8	b.eq	0x2efdd4
00000000002efccc	ldr	x8, [x0, #0x80]
00000000002efcd0	ldr	x14, [x8, #0x40]
00000000002efcd4	mov	w8, #0x78
00000000002efcd8	smaddl	x8, w1, w8, x14
00000000002efcdc	ldrsh	w9, [x8, #0x6e]!
00000000002efce0	cmp	w9, #0x1
00000000002efce4	b.lt	0x2efdd4
00000000002efce8	mov	x9, #0x0
00000000002efcec	sxtw	x15, w1
00000000002efcf0	sxtw	x10, w2
00000000002efcf4	sbfiz	x11, x2, #7, #32
00000000002efcf8	sub	x12, x11, w2, sxtw #3
00000000002efcfc	add	x11, x12, #0x55
00000000002efd00	add	x12, x12, #0x1a
00000000002efd04	mov	w13, #0x78
00000000002efd08	smaddl	x14, w15, w13, x14
00000000002efd0c	add	x15, x14, x9, lsl #1
00000000002efd10	ldrsh	w16, [x15, #0x18]!
00000000002efd14	cmp	w16, w2
00000000002efd18	b.ne	0x2efdc4
00000000002efd1c	strh	w3, [x15]
00000000002efd20	ldr	x15, [x0, #0x80]
00000000002efd24	ldr	x15, [x15, #0x40]
00000000002efd28	smaddl	x16, w10, w13, x15
00000000002efd2c	ldrsh	w7, [x16, #0x6e]!
00000000002efd30	cmp	w7, #0x1
00000000002efd34	b.lt	0x2efdc4
00000000002efd38	mov	x17, #0x0
00000000002efd3c	add	x4, x15, x11
00000000002efd40	add	x5, x15, x12
00000000002efd44	mov	w6, #0x1
00000000002efd48	smaddl	x19, w10, w13, x15
00000000002efd4c	add	x19, x19, x17, lsl #1
00000000002efd50	ldrsh	w19, [x19, #0x18]
00000000002efd54	add	x17, x17, #0x1
00000000002efd58	cmp	w19, w1
00000000002efd5c	b.ne	0x2efdb0
00000000002efd60	cmp	x17, w7, sxth
00000000002efd64	b.ge	0x2efda8
00000000002efd68	mov	x7, #0x0
00000000002efd6c	mov	x19, x5
00000000002efd70	ldrh	w20, [x19]
00000000002efd74	sturh	w20, [x19, #-0x2]
00000000002efd78	add	x20, x4, x7
00000000002efd7c	ldurb	w21, [x20, #-0x14]
00000000002efd80	sturb	w21, [x20, #-0x15]
00000000002efd84	ldrb	w21, [x20]
00000000002efd88	sturb	w21, [x20, #-0x1]
00000000002efd8c	ldrsh	x20, [x16]
00000000002efd90	add	x7, x7, #0x1
00000000002efd94	add	x19, x19, #0x2
00000000002efd98	add	x21, x6, x7
00000000002efd9c	cmp	x21, x20
00000000002efda0	b.lt	0x2efd70
00000000002efda4	and	w7, w20, #0xffff
00000000002efda8	sub	w7, w7, #0x1
00000000002efdac	strh	w7, [x16]
00000000002efdb0	add	x6, x6, #0x1
00000000002efdb4	add	x4, x4, #0x1
00000000002efdb8	add	x5, x5, #0x2
00000000002efdbc	cmp	x17, w7, sxth
00000000002efdc0	b.lt	0x2efd48
00000000002efdc4	add	x9, x9, #0x1
00000000002efdc8	ldrsh	x15, [x8]
00000000002efdcc	cmp	x9, x15
00000000002efdd0	b.lt	0x2efd0c
00000000002efdd4	ldp	x20, x19, [sp, #0x10]
00000000002efdd8	ldp	x22, x21, [sp], #0x20
00000000002efddc	ret
```

### `CDXBracketExpanderForInChI::UnsupportedType(char const*)`

- **符号原名**：`__ZN26CDXBracketExpanderForInChI15UnsupportedTypeEPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：57 行

```asm
00000000002efe80	sub	sp, sp, #0x60
00000000002efe84	stp	x22, x21, [sp, #0x30]
00000000002efe88	stp	x20, x19, [sp, #0x40]
00000000002efe8c	stp	x29, x30, [sp, #0x50]
00000000002efe90	add	x29, sp, #0x50
00000000002efe94	mov	x20, x1
00000000002efe98	mov	w0, #0x30
00000000002efe9c	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000002efea0	mov	x19, x0
00000000002efea4	adrp	x8, 1588 ; 0x923000
00000000002efea8	add	x8, x8, #0x2ee ; literal pool for: "Bracketed groups are not supported by InChI"
00000000002efeac	cmp	x20, #0x0
00000000002efeb0	csel	x1, x8, x20, eq
00000000002efeb4	add	x0, sp, #0x18
00000000002efeb8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002efebc	adrp	x1, 1574 ; 0x915000
00000000002efec0	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000002efec4	mov	x0, sp
00000000002efec8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002efecc	mov	w21, #0x1
00000000002efed0	add	x1, sp, #0x18
00000000002efed4	mov	x3, sp
00000000002efed8	mov	x0, x19
00000000002efedc	mov	w2, #-0x1
00000000002efee0	bl	__ZN11ffTextErrorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiS8_
00000000002efee4	mov	w21, #0x0
00000000002efee8	adrp	x1, 1745 ; 0x9c0000
00000000002efeec	add	x1, x1, #0x148
00000000002efef0	adrp	x2, -470 ; 0x119000
00000000002efef4	add	x2, x2, #0xd48
00000000002efef8	mov	x0, x19
00000000002efefc	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000002eff00	brk	#0x1
00000000002eff04	mov	x20, x0
00000000002eff08	ldrsb	w8, [sp, #0x17]
00000000002eff0c	tbz	w8, #0x1f, 0x2eff18
00000000002eff10	ldr	x0, [sp]
00000000002eff14	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002eff18	ldrsb	w8, [sp, #0x2f]
00000000002eff1c	tbz	w8, #0x1f, 0x2eff30
00000000002eff20	ldr	x0, [sp, #0x18]
00000000002eff24	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002eff28	tbnz	w21, #0x0, 0x2eff54
00000000002eff2c	b	0x2eff5c
00000000002eff30	cbnz	w21, 0x2eff54
00000000002eff34	b	0x2eff5c
00000000002eff38	mov	x20, x0
00000000002eff3c	ldrsb	w8, [sp, #0x2f]
00000000002eff40	tbz	w8, #0x1f, 0x2eff54
00000000002eff44	ldr	x0, [sp, #0x18]
00000000002eff48	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002eff4c	b	0x2eff54
00000000002eff50	mov	x20, x0
00000000002eff54	mov	x0, x19
00000000002eff58	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000002eff5c	mov	x0, x20
00000000002eff60	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXBracketExpanderForInChI::GetCDXBond(int)`

- **符号原名**：`__ZN26CDXBracketExpanderForInChI10GetCDXBondEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：51 行

```asm
00000000002ef408	sub	sp, sp, #0x40
00000000002ef40c	stp	x20, x19, [sp, #0x20]
00000000002ef410	stp	x29, x30, [sp, #0x30]
00000000002ef414	add	x29, sp, #0x30
00000000002ef418	str	w1, [sp, #0xc]
00000000002ef41c	mov	x20, x0
00000000002ef420	ldr	x9, [x20, #0x90]!
00000000002ef424	cbz	x9, 0x2ef45c
00000000002ef428	mov	x8, x20
00000000002ef42c	ldr	w10, [x9, #0x20]
00000000002ef430	add	x11, x9, #0x8
00000000002ef434	cmp	w10, w1
00000000002ef438	csel	x10, x11, x9, lt
00000000002ef43c	csel	x8, x8, x9, lt
00000000002ef440	ldr	x9, [x10]
00000000002ef444	cbnz	x9, 0x2ef42c
00000000002ef448	cmp	x8, x20
00000000002ef44c	b.eq	0x2ef45c
00000000002ef450	ldr	w9, [x8, #0x20]
00000000002ef454	cmp	w9, w1
00000000002ef458	b.le	0x2ef4bc
00000000002ef45c	ldr	x0, [x0, #0x8]
00000000002ef460	bl	__ZNK9CDXObject17FindByIDRecursiveEi
00000000002ef464	cbz	x0, 0x2ef4b4
00000000002ef468	adrp	x1, 1766 ; 0x9d5000
00000000002ef46c	add	x1, x1, #0x3e0
00000000002ef470	adrp	x2, 1766 ; 0x9d5000
00000000002ef474	add	x2, x2, #0x4f8
00000000002ef478	mov	x3, #0x0
00000000002ef47c	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000002ef480	mov	x19, x0
00000000002ef484	cbz	x0, 0x2ef4c0
00000000002ef488	sub	x0, x20, #0x8
00000000002ef48c	add	x8, sp, #0xc
00000000002ef490	str	x8, [sp, #0x18]
00000000002ef494	adrp	x2, 1717 ; 0x9a4000
00000000002ef498	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000002ef49c	add	x1, sp, #0xc
00000000002ef4a0	add	x3, sp, #0x18
00000000002ef4a4	add	x4, sp, #0x10
00000000002ef4a8	bl	__ZNSt3__16__treeINS_12__value_typeIiPK7CDXBondEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000002ef4ac	str	x19, [x0, #0x28]
00000000002ef4b0	b	0x2ef4c0
00000000002ef4b4	mov	x19, #0x0
00000000002ef4b8	b	0x2ef4c0
00000000002ef4bc	ldr	x19, [x8, #0x28]
00000000002ef4c0	mov	x0, x19
00000000002ef4c4	ldp	x29, x30, [sp, #0x30]
00000000002ef4c8	ldp	x20, x19, [sp, #0x20]
00000000002ef4cc	add	sp, sp, #0x40
00000000002ef4d0	ret
```

### `CDXBracketExpanderForInChI::CDXBracketExpanderForInChI(InChIData&, CDXObject const*, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, std::__1::map<int, std::__1::pair<int, int>, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, std::__1::pair<int, int>>>>&)`

- **符号原名**：`__ZN26CDXBracketExpanderForInChIC2ER9InChIDataPK9CDXObjectRNSt3__13mapIiiNS5_4lessIiEENS5_9allocatorINS5_4pairIKiiEEEEEERNS6_IiNSA_IiiEES8_NS9_INSA_ISB_SG_EEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：41 行

```asm
00000000002f2da0	stp	x22, x21, [sp, #-0x30]!
00000000002f2da4	stp	x20, x19, [sp, #0x10]
00000000002f2da8	stp	x29, x30, [sp, #0x20]
00000000002f2dac	add	x29, sp, #0x20
00000000002f2db0	mov	x19, x0
00000000002f2db4	stp	x2, x3, [x0, #0x8]
00000000002f2db8	mov	w8, #-0x1
00000000002f2dbc	str	w8, [x0, #0x18]
00000000002f2dc0	stp	xzr, xzr, [x0, #0x68]
00000000002f2dc4	mov	x8, x0
00000000002f2dc8	str	xzr, [x8, #0x60]!
00000000002f2dcc	movi.2d	v0, #0000000000000000
00000000002f2dd0	stp	q0, q0, [x0, #0x20]
00000000002f2dd4	str	q0, [x0, #0x40]
00000000002f2dd8	stp	xzr, x8, [x0, #0x50]
00000000002f2ddc	adrp	x8, 1747 ; 0x9c5000
00000000002f2de0	add	x8, x8, #0x8d0
00000000002f2de4	stur	xzr, [x0, #0x75]
00000000002f2de8	str	x8, [x0]
00000000002f2dec	mov	x8, x0
00000000002f2df0	str	xzr, [x8, #0x90]!
00000000002f2df4	str	x1, [x0, #0x80]
00000000002f2df8	mov	x20, x0
00000000002f2dfc	str	x8, [x20, #0x88]!
00000000002f2e00	add	x0, x0, #0xa0
00000000002f2e04	str	xzr, [x19, #0x98]
00000000002f2e08	mov	x1, x4
00000000002f2e0c	bl	__ZNSt3__13mapIiNS_4pairIiiEENS_4lessIiEENS_9allocatorINS1_IKiS2_EEEEEC2B8ue170006ERKS9_
00000000002f2e10	mov	x0, x19
00000000002f2e14	ldp	x29, x30, [sp, #0x20]
00000000002f2e18	ldp	x20, x19, [sp, #0x10]
00000000002f2e1c	ldp	x22, x21, [sp], #0x30
00000000002f2e20	ret
00000000002f2e24	mov	x21, x0
00000000002f2e28	ldr	x1, [x19, #0x90]
00000000002f2e2c	mov	x0, x20
00000000002f2e30	bl	__ZNSt3__16__treeINS_12__value_typeIiPK7CDXBondEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
00000000002f2e34	mov	x0, x19
00000000002f2e38	bl	__ZN18CDXBracketExpanderD2Ev
00000000002f2e3c	mov	x0, x21
00000000002f2e40	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXBracketExpanderForInChI::SetAtoms(int, int, int)`

- **符号原名**：`__ZN26CDXBracketExpanderForInChI8SetAtomsEiii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：40 行

```asm
00000000002efde0	sub	sp, sp, #0x50
00000000002efde4	stp	x22, x21, [sp, #0x20]
00000000002efde8	stp	x20, x19, [sp, #0x30]
00000000002efdec	stp	x29, x30, [sp, #0x40]
00000000002efdf0	add	x29, sp, #0x40
00000000002efdf4	mov	x19, x3
00000000002efdf8	mov	x20, x2
00000000002efdfc	mov	x21, x0
00000000002efe00	str	w1, [sp, #0xc]
00000000002efe04	ldr	x8, [x0]
00000000002efe08	ldr	x8, [x8, #0x30]
00000000002efe0c	add	x2, sp, #0x8
00000000002efe10	add	x3, sp, #0x4
00000000002efe14	blr	x8
00000000002efe18	ldp	w2, w1, [sp, #0x4]
00000000002efe1c	cmn	w1, #0x1
00000000002efe20	ccmn	w2, #0x1, #0x4, ne
00000000002efe24	b.eq	0x2efe44
00000000002efe28	mov	x0, x21
00000000002efe2c	mov	x3, x19
00000000002efe30	bl	__ZN26CDXBracketExpanderForInChI16ChangeBondOnAtomEiii
00000000002efe34	ldp	w1, w2, [sp, #0x4]
00000000002efe38	mov	x0, x21
00000000002efe3c	mov	x3, x20
00000000002efe40	bl	__ZN26CDXBracketExpanderForInChI16ChangeBondOnAtomEiii
00000000002efe44	add	x0, x21, #0xa0
00000000002efe48	add	x8, sp, #0xc
00000000002efe4c	str	x8, [sp, #0x18]
00000000002efe50	adrp	x2, 1717 ; 0x9a4000
00000000002efe54	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000002efe58	add	x1, sp, #0xc
00000000002efe5c	add	x3, sp, #0x18
00000000002efe60	add	x4, sp, #0x10
00000000002efe64	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairIiiEEEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS2_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000002efe68	stp	w20, w19, [x0, #0x20]
00000000002efe6c	ldp	x29, x30, [sp, #0x40]
00000000002efe70	ldp	x20, x19, [sp, #0x30]
00000000002efe74	ldp	x22, x21, [sp, #0x20]
00000000002efe78	add	sp, sp, #0x50
00000000002efe7c	ret
```

### `CDXBracketExpanderForInChI::DuplicateBond(int, int, int)`

- **符号原名**：`__ZN26CDXBracketExpanderForInChI13DuplicateBondEiii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
00000000002ef79c	sub	sp, sp, #0x40
00000000002ef7a0	stp	x22, x21, [sp, #0x10]
00000000002ef7a4	stp	x20, x19, [sp, #0x20]
00000000002ef7a8	stp	x29, x30, [sp, #0x30]
00000000002ef7ac	add	x29, sp, #0x30
00000000002ef7b0	mov	x19, x3
00000000002ef7b4	mov	x20, x2
00000000002ef7b8	mov	x21, x0
00000000002ef7bc	ldr	x8, [x0]
00000000002ef7c0	ldr	x8, [x8, #0x30]
00000000002ef7c4	add	x2, sp, #0xc
00000000002ef7c8	add	x3, sp, #0x8
00000000002ef7cc	blr	x8
00000000002ef7d0	ldp	w2, w1, [sp, #0x8]
00000000002ef7d4	mov	x0, x21
00000000002ef7d8	mov	x3, x20
00000000002ef7dc	mov	x4, x19
00000000002ef7e0	bl	__ZN26CDXBracketExpanderForInChI13DuplicateBondEiiii
00000000002ef7e4	ldp	x29, x30, [sp, #0x30]
00000000002ef7e8	ldp	x20, x19, [sp, #0x20]
00000000002ef7ec	ldp	x22, x21, [sp, #0x10]
00000000002ef7f0	add	sp, sp, #0x40
00000000002ef7f4	ret
```

### `CDXBracketExpanderForInChI::~CDXBracketExpanderForInChI()`

- **符号原名**：`__ZN26CDXBracketExpanderForInChID0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
00000000002f2d5c	stp	x20, x19, [sp, #-0x20]!
00000000002f2d60	stp	x29, x30, [sp, #0x10]
00000000002f2d64	add	x29, sp, #0x10
00000000002f2d68	mov	x19, x0
00000000002f2d6c	adrp	x8, 1747 ; 0x9c5000
00000000002f2d70	add	x8, x8, #0x8d0
00000000002f2d74	str	x8, [x0], #0xa0
00000000002f2d78	ldr	x1, [x19, #0xa8]
00000000002f2d7c	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairIiiEEEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000002f2d80	add	x0, x19, #0x88
00000000002f2d84	ldr	x1, [x19, #0x90]
00000000002f2d88	bl	__ZNSt3__16__treeINS_12__value_typeIiPK7CDXBondEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
00000000002f2d8c	mov	x0, x19
00000000002f2d90	bl	__ZN18CDXBracketExpanderD2Ev
00000000002f2d94	ldp	x29, x30, [sp, #0x10]
00000000002f2d98	ldp	x20, x19, [sp], #0x20
00000000002f2d9c	b	0x889280 ; symbol stub for: __ZdlPv
```

### `CDXBracketExpanderForInChI::~CDXBracketExpanderForInChI()`

- **符号原名**：`__ZN26CDXBracketExpanderForInChID1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000002f277c	stp	x20, x19, [sp, #-0x20]!
00000000002f2780	stp	x29, x30, [sp, #0x10]
00000000002f2784	add	x29, sp, #0x10
00000000002f2788	mov	x19, x0
00000000002f278c	adrp	x8, 1747 ; 0x9c5000
00000000002f2790	add	x8, x8, #0x8d0
00000000002f2794	str	x8, [x0], #0xa0
00000000002f2798	ldr	x1, [x19, #0xa8]
00000000002f279c	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairIiiEEEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000002f27a0	add	x0, x19, #0x88
00000000002f27a4	ldr	x1, [x19, #0x90]
00000000002f27a8	bl	__ZNSt3__16__treeINS_12__value_typeIiPK7CDXBondEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
00000000002f27ac	mov	x0, x19
00000000002f27b0	ldp	x29, x30, [sp, #0x10]
00000000002f27b4	ldp	x20, x19, [sp], #0x20
00000000002f27b8	b	__ZN18CDXBracketExpanderD2Ev
```


# 类反汇编规范：`cceMolecule`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：14

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `cceMolecule::Dump(unsigned long, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, bool) const` | 47 | Complex |
| `cceMolecule::NumAtoms() const` | 4 | Trivial/Inline |
| `cceMolecule::GetAtom(unsigned long) const` | 12 | Medium |
| `cceMolecule::GetAtom(unsigned long)` | 12 | Medium |
| `cceMolecule::NumBonds() const` | 4 | Trivial/Inline |
| `cceMolecule::GetBond(unsigned long) const` | 2 | Trivial/Inline |
| `cceMolecule::GetBond(unsigned long)` | 2 | Trivial/Inline |
| `cceMolecule::CreateFromCCMolecule(ccMolecule const&)` | 249 | Complex |
| `cceMolecule::~cceMolecule()` | 18 | Medium |
| `cceMolecule::~cceMolecule()` | 19 | Medium |
| `cceMolecule::GetType() const` | 2 | Trivial/Inline |
| `cceMolecule::GetTypePlusBases() const` | 3 | Trivial/Inline |
| `cceMolecule::GenerateHELMString(std::__1::basic_ostringstream<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const` | 1 | Trivial/Inline |
| `cceMolecule::GenerateFASTAString(std::__1::basic_ostringstream<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `cceMolecule::CreateFromCCMolecule(ccMolecule const&)`

- **符号原名**：`__ZN11cceMolecule20CreateFromCCMoleculeERK10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：249 行

```asm
00000000006da020	sub	sp, sp, #0x80
00000000006da024	stp	x28, x27, [sp, #0x20]
00000000006da028	stp	x26, x25, [sp, #0x30]
00000000006da02c	stp	x24, x23, [sp, #0x40]
00000000006da030	stp	x22, x21, [sp, #0x50]
00000000006da034	stp	x20, x19, [sp, #0x60]
00000000006da038	stp	x29, x30, [sp, #0x70]
00000000006da03c	add	x29, sp, #0x70
00000000006da040	mov	x21, x0
00000000006da044	mov	x20, x8
00000000006da048	mov	w0, #0xb8
00000000006da04c	bl	0x889298 ; symbol stub for: __Znwm
00000000006da050	mov	x19, x0
00000000006da054	mov	w1, #0x1
00000000006da058	mov	w2, #0x1
00000000006da05c	bl	__ZN8cceGroupC2Ebb
00000000006da060	adrp	x8, 741 ; 0x9bf000
00000000006da064	add	x8, x8, #0x8f8
00000000006da068	add	x8, x8, #0x10
00000000006da06c	str	x8, [x19, #0x98]
00000000006da070	mov	x8, x19
00000000006da074	str	xzr, [x8, #0xa0]!
00000000006da078	stp	x20, x8, [sp, #0x8]
00000000006da07c	stp	xzr, xzr, [x19, #0xa8]
00000000006da080	adrp	x8, 764 ; 0x9d6000
00000000006da084	add	x8, x8, #0x580
00000000006da088	str	x8, [x19]
00000000006da08c	str	x19, [x20]
00000000006da090	ldr	x8, [x21]
00000000006da094	ldr	x8, [x8, #0x130]
00000000006da098	mov	x0, x21
00000000006da09c	blr	x8
00000000006da0a0	cmp	w0, #0x1
00000000006da0a4	b.lt	0x6da1e4
00000000006da0a8	mov	x23, #0x0
00000000006da0ac	mov	w20, w0
00000000006da0b0	adrp	x8, 740 ; 0x9be000
00000000006da0b4	add	x8, x8, #0xd78
00000000006da0b8	add	x28, x8, #0x10
00000000006da0bc	adrp	x8, 764 ; 0x9d6000
00000000006da0c0	add	x8, x8, #0x650
00000000006da0c4	add	x22, x8, #0x10
00000000006da0c8	ldr	x8, [x21]
00000000006da0cc	ldr	x8, [x8, #0x198]
00000000006da0d0	mov	x0, x21
00000000006da0d4	mov	x1, x23
00000000006da0d8	blr	x8
00000000006da0dc	mov	x25, x0
00000000006da0e0	mov	w0, #0x98
00000000006da0e4	bl	0x889298 ; symbol stub for: __Znwm
00000000006da0e8	mov	x24, x0
00000000006da0ec	movi.2d	v0, #0000000000000000
00000000006da0f0	stur	q0, [x0, #0x28]
00000000006da0f4	mov	x26, x0
00000000006da0f8	str	q0, [x26, #0x8]!
00000000006da0fc	stur	q0, [x0, #0x18]
00000000006da100	stp	xzr, x28, [x0, #0x38]
00000000006da104	stur	q0, [x0, #0x48]
00000000006da108	stur	q0, [x0, #0x58]
00000000006da10c	str	x22, [x0]
00000000006da110	str	xzr, [x0, #0x68]
00000000006da114	strh	wzr, [x0, #0x70]
00000000006da118	stp	xzr, xzr, [x0, #0x80]
00000000006da11c	str	xzr, [x0, #0x78]
00000000006da120	str	wzr, [x0, #0x90]
00000000006da124	mov	x0, x25
00000000006da128	bl	__ZNK6ccAtom8GetLabelEv
00000000006da12c	mov	x1, x0
00000000006da130	mov	x0, x26
00000000006da134	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000006da138	ldr	w26, [x25, #0x14]
00000000006da13c	ldrh	w27, [x25, #0x38]
00000000006da140	bl	__ZN18cceCSPeriodicTable11GetInstanceEv
00000000006da144	ldr	x8, [x0]
00000000006da148	ldr	x8, [x8, #0x10]
00000000006da14c	mov	x1, x26
00000000006da150	mov	x2, x27
00000000006da154	blr	x8
00000000006da158	str	x0, [x24, #0x68]
00000000006da15c	ldr	w8, [x25, #0x30]
00000000006da160	strb	w8, [x24, #0x70]
00000000006da164	ldr	w8, [x25, #0x48]
00000000006da168	ubfx	x8, x8, #11, #3
00000000006da16c	cmp	w8, #0x4
00000000006da170	b.hs	0x6da184
00000000006da174	adrp	x9, 656 ; 0x96a000
00000000006da178	add	x9, x9, #0x310
00000000006da17c	ldr	w8, [x9, x8, lsl #2]
00000000006da180	str	w8, [x24, #0x90]
00000000006da184	ldr	d0, [x25, #0x28]
00000000006da188	ldur	q1, [x25, #0x18]
00000000006da18c	stur	q1, [x24, #0x78]
00000000006da190	str	d0, [x24, #0x88]
00000000006da194	str	x19, [x24, #0x20]
00000000006da198	str	x23, [sp, #0x18]
00000000006da19c	ldr	x0, [x19, #0x68]
00000000006da1a0	ldr	x8, [x0]
00000000006da1a4	ldr	x8, [x8, #0x48]
00000000006da1a8	add	x1, sp, #0x18
00000000006da1ac	mov	x2, x24
00000000006da1b0	blr	x8
00000000006da1b4	cbz	w0, 0x6da1bc
00000000006da1b8	str	x19, [x24, #0x20]
00000000006da1bc	ldr	x8, [x19, #0x60]
00000000006da1c0	add	x8, x8, #0x1
00000000006da1c4	str	x8, [x24, #0x60]
00000000006da1c8	ldr	x8, [x24]
00000000006da1cc	ldr	x8, [x8, #0x50]
00000000006da1d0	mov	x0, x24
00000000006da1d4	blr	x8
00000000006da1d8	add	x23, x23, #0x1
00000000006da1dc	cmp	x20, x23
00000000006da1e0	b.ne	0x6da0c8
00000000006da1e4	ldr	x8, [x21]
00000000006da1e8	ldr	x8, [x8, #0x138]
00000000006da1ec	mov	x0, x21
00000000006da1f0	blr	x8
00000000006da1f4	cmp	w0, #0x1
00000000006da1f8	ldr	x22, [sp, #0x10]
00000000006da1fc	b.lt	0x6da35c
00000000006da200	mov	x23, #0x0
00000000006da204	mov	w28, w0
00000000006da208	adrp	x8, 764 ; 0x9d6000
00000000006da20c	add	x8, x8, #0x6d0
00000000006da210	add	x20, x8, #0x10
00000000006da214	ldr	x8, [x21]
00000000006da218	ldr	x8, [x8, #0x1a8]
00000000006da21c	mov	x0, x21
00000000006da220	mov	x1, x23
00000000006da224	blr	x8
00000000006da228	mov	x25, x0
00000000006da22c	mov	w0, #0x70
00000000006da230	bl	0x889298 ; symbol stub for: __Znwm
00000000006da234	mov	x24, x0
00000000006da238	str	xzr, [x0, #0x38]
00000000006da23c	movi.2d	v0, #0000000000000000
00000000006da240	stur	q0, [x0, #0x28]
00000000006da244	stur	q0, [x0, #0x18]
00000000006da248	stur	q0, [x0, #0x8]
00000000006da24c	str	x20, [x0]
00000000006da250	mov	x26, x0
00000000006da254	str	q0, [x26, #0x40]!
00000000006da258	stp	q0, q0, [x0, #0x50]
00000000006da25c	ldrsw	x8, [x25, #0x14]
00000000006da260	str	x8, [sp, #0x18]
00000000006da264	ldr	x0, [x19, #0x68]
00000000006da268	ldr	x8, [x0]
00000000006da26c	ldr	x8, [x8, #0x40]
00000000006da270	add	x1, sp, #0x18
00000000006da274	blr	x8
00000000006da278	mov	x27, x0
00000000006da27c	str	x0, [x24, #0x28]
00000000006da280	bl	__ZNK7cceAtom13checkExpandedEv
00000000006da284	ldr	x0, [x27, #0x68]
00000000006da288	ldr	x8, [x0]
00000000006da28c	ldr	x8, [x8, #0x30]
00000000006da290	blr	x8
00000000006da294	mov	x1, x0
00000000006da298	mov	x0, x26
00000000006da29c	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000006da2a0	ldrsw	x8, [x25, #0x18]
00000000006da2a4	str	x8, [sp, #0x18]
00000000006da2a8	ldr	x0, [x19, #0x68]
00000000006da2ac	ldr	x8, [x0]
00000000006da2b0	ldr	x8, [x8, #0x40]
00000000006da2b4	add	x1, sp, #0x18
00000000006da2b8	blr	x8
00000000006da2bc	mov	x26, x0
00000000006da2c0	str	x0, [x24, #0x30]
00000000006da2c4	bl	__ZNK7cceAtom13checkExpandedEv
00000000006da2c8	ldr	x0, [x26, #0x68]
00000000006da2cc	ldr	x8, [x0]
00000000006da2d0	ldr	x8, [x8, #0x30]
00000000006da2d4	blr	x8
00000000006da2d8	mov	x1, x0
00000000006da2dc	add	x0, x24, #0x58
00000000006da2e0	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000006da2e4	ldr	w8, [x25, #0x1c]
00000000006da2e8	sub	w9, w8, #0x1
00000000006da2ec	cmp	w9, #0x8
00000000006da2f0	csel	w8, w8, wzr, lo
00000000006da2f4	str	w8, [x24, #0x38]
00000000006da2f8	str	x19, [x24, #0x20]
00000000006da2fc	ldp	x8, x9, [x19, #0xa0]
00000000006da300	sub	x9, x9, x8
00000000006da304	cmp	x23, x9, asr #3
00000000006da308	b.hs	0x6da318
00000000006da30c	ldr	x8, [x8, x23, lsl #3]
00000000006da310	cbnz	x8, 0x6da350
00000000006da314	b	0x6da324
00000000006da318	add	x1, x23, #0x1
00000000006da31c	mov	x0, x22
00000000006da320	bl	__ZN5boost20ptr_sequence_adapterI7cceEdgeNSt3__16vectorIPvNS2_9allocatorIS4_EEEENS_20heap_clone_allocatorEE6resizeEm
00000000006da324	add	x8, sp, #0x18
00000000006da328	mov	x0, x22
00000000006da32c	mov	x1, x23
00000000006da330	mov	x2, x24
00000000006da334	bl	__ZN5boost20ptr_container_detail24reversible_ptr_containerINS0_15sequence_configI7cceEdgeNSt3__16vectorIPvNS4_9allocatorIS6_EEEEEENS_20heap_clone_allocatorEE7replaceEmPS3_
00000000006da338	ldr	x0, [sp, #0x18]
00000000006da33c	cbz	x0, 0x6da34c
00000000006da340	ldr	x8, [x0]
00000000006da344	ldr	x8, [x8, #0x8]
00000000006da348	blr	x8
00000000006da34c	str	x19, [x24, #0x20]
00000000006da350	add	x23, x23, #0x1
00000000006da354	cmp	x28, x23
00000000006da358	b.ne	0x6da214
00000000006da35c	ldp	x29, x30, [sp, #0x70]
00000000006da360	ldp	x20, x19, [sp, #0x60]
00000000006da364	ldp	x22, x21, [sp, #0x50]
00000000006da368	ldp	x24, x23, [sp, #0x40]
00000000006da36c	ldp	x26, x25, [sp, #0x30]
00000000006da370	ldp	x28, x27, [sp, #0x20]
00000000006da374	add	sp, sp, #0x80
00000000006da378	ret
00000000006da37c	b	0x6da3a8
00000000006da380	b	0x6da3a8
00000000006da384	mov	x21, x0
00000000006da388	mov	x0, x19
00000000006da38c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006da390	b	0x6da3fc
00000000006da394	b	0x6da3a8
00000000006da398	b	0x6da3a8
00000000006da39c	b	0x6da3a8
00000000006da3a0	b	0x6da3a8
00000000006da3a4	b	0x6da3a8
00000000006da3a8	mov	x21, x0
00000000006da3ac	b	0x6da3c4
00000000006da3b0	mov	x21, x0
00000000006da3b4	ldr	x8, [x24]
00000000006da3b8	ldr	x8, [x8, #0x8]
00000000006da3bc	mov	x0, x24
00000000006da3c0	blr	x8
00000000006da3c4	ldr	x20, [sp, #0x8]
00000000006da3c8	b	0x6da3e8
00000000006da3cc	b	0x6da3d0
00000000006da3d0	mov	x21, x0
00000000006da3d4	ldr	x20, [sp, #0x8]
00000000006da3d8	ldr	x8, [x24]
00000000006da3dc	ldr	x8, [x8, #0x8]
00000000006da3e0	mov	x0, x24
00000000006da3e4	blr	x8
00000000006da3e8	str	xzr, [x20]
00000000006da3ec	ldr	x8, [x19]
00000000006da3f0	ldr	x8, [x8, #0x8]
00000000006da3f4	mov	x0, x19
00000000006da3f8	blr	x8
00000000006da3fc	mov	x0, x21
00000000006da400	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMolecule::Dump(unsigned long, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, bool) const`

- **符号原名**：`__ZNK11cceMolecule4DumpEmRNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：47 行

```asm
00000000006d9ed4	sub	sp, sp, #0x50
00000000006d9ed8	stp	x22, x21, [sp, #0x20]
00000000006d9edc	stp	x20, x19, [sp, #0x30]
00000000006d9ee0	stp	x29, x30, [sp, #0x40]
00000000006d9ee4	add	x29, sp, #0x40
00000000006d9ee8	mov	x20, x2
00000000006d9eec	mov	x19, x0
00000000006d9ef0	add	x21, sp, #0x8
00000000006d9ef4	add	x0, sp, #0x8
00000000006d9ef8	mov	w2, #0x20
00000000006d9efc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006Emc
00000000006d9f00	ldrb	w8, [sp, #0x1f]
00000000006d9f04	sxtb	w9, w8
00000000006d9f08	ldp	x10, x11, [sp, #0x8]
00000000006d9f0c	cmp	w9, #0x0
00000000006d9f10	csel	x1, x10, x21, lt
00000000006d9f14	csel	x2, x11, x8, lt
00000000006d9f18	mov	x0, x20
00000000006d9f1c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006d9f20	adrp	x1, 577 ; 0x91a000
00000000006d9f24	add	x1, x1, #0x7da ; literal pool for: "Group: "
00000000006d9f28	mov	w2, #0x7
00000000006d9f2c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006d9f30	ldr	x8, [x19, #0x8]!
00000000006d9f34	ldrb	w9, [x19, #0x17]
00000000006d9f38	sxtb	w10, w9
00000000006d9f3c	ldr	x11, [x19, #0x8]
00000000006d9f40	cmp	w10, #0x0
00000000006d9f44	csel	x1, x8, x19, lt
00000000006d9f48	csel	x2, x11, x9, lt
00000000006d9f4c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006d9f50	ldrsb	w8, [sp, #0x1f]
00000000006d9f54	tbz	w8, #0x1f, 0x6d9f60
00000000006d9f58	ldr	x0, [sp, #0x8]
00000000006d9f5c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d9f60	ldp	x29, x30, [sp, #0x40]
00000000006d9f64	ldp	x20, x19, [sp, #0x30]
00000000006d9f68	ldp	x22, x21, [sp, #0x20]
00000000006d9f6c	add	sp, sp, #0x50
00000000006d9f70	ret
00000000006d9f74	mov	x19, x0
00000000006d9f78	ldrsb	w8, [sp, #0x1f]
00000000006d9f7c	tbz	w8, #0x1f, 0x6d9f88
00000000006d9f80	ldr	x0, [sp, #0x8]
00000000006d9f84	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d9f88	mov	x0, x19
00000000006d9f8c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMolecule::~cceMolecule()`

- **符号原名**：`__ZN11cceMoleculeD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
00000000006da44c	stp	x20, x19, [sp, #-0x20]!
00000000006da450	stp	x29, x30, [sp, #0x10]
00000000006da454	add	x29, sp, #0x10
00000000006da458	mov	x19, x0
00000000006da45c	adrp	x8, 763 ; 0x9d5000
00000000006da460	add	x8, x8, #0xcc8
00000000006da464	add	x8, x8, #0x10
00000000006da468	str	x8, [x0]
00000000006da46c	adrp	x8, 741 ; 0x9bf000
00000000006da470	add	x8, x8, #0x8f8
00000000006da474	add	x8, x8, #0x10
00000000006da478	str	x8, [x0, #0x98]
00000000006da47c	add	x0, x0, #0xa0
00000000006da480	bl	__ZN5boost20ptr_container_detail24reversible_ptr_containerINS0_15sequence_configI7cceEdgeNSt3__16vectorIPvNS4_9allocatorIS6_EEEEEENS_20heap_clone_allocatorEED2Ev
00000000006da484	mov	x0, x19
00000000006da488	bl	__ZN8cceGroupD2Ev
00000000006da48c	ldp	x29, x30, [sp, #0x10]
00000000006da490	ldp	x20, x19, [sp], #0x20
00000000006da494	b	0x889280 ; symbol stub for: __ZdlPv
```

### `cceMolecule::~cceMolecule()`

- **符号原名**：`__ZN11cceMoleculeD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
00000000006da404	stp	x20, x19, [sp, #-0x20]!
00000000006da408	stp	x29, x30, [sp, #0x10]
00000000006da40c	add	x29, sp, #0x10
00000000006da410	mov	x19, x0
00000000006da414	adrp	x8, 763 ; 0x9d5000
00000000006da418	add	x8, x8, #0xcc8
00000000006da41c	add	x8, x8, #0x10
00000000006da420	str	x8, [x0]
00000000006da424	adrp	x8, 741 ; 0x9bf000
00000000006da428	add	x8, x8, #0x8f8
00000000006da42c	add	x8, x8, #0x10
00000000006da430	str	x8, [x0, #0x98]
00000000006da434	add	x0, x0, #0xa0
00000000006da438	bl	__ZN5boost20ptr_container_detail24reversible_ptr_containerINS0_15sequence_configI7cceEdgeNSt3__16vectorIPvNS4_9allocatorIS6_EEEEEENS_20heap_clone_allocatorEED2Ev
00000000006da43c	mov	x0, x19
00000000006da440	ldp	x29, x30, [sp, #0x10]
00000000006da444	ldp	x20, x19, [sp], #0x20
00000000006da448	b	__ZN8cceGroupD2Ev
```

### `cceMolecule::GetAtom(unsigned long) const`

- **符号原名**：`__ZNK11cceMolecule7GetAtomEm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
00000000006d9fa0	sub	sp, sp, #0x20
00000000006d9fa4	stp	x29, x30, [sp, #0x10]
00000000006d9fa8	add	x29, sp, #0x10
00000000006d9fac	str	x1, [sp, #0x8]
00000000006d9fb0	ldr	x0, [x0, #0x68]
00000000006d9fb4	ldr	x8, [x0]
00000000006d9fb8	ldr	x8, [x8, #0x20]
00000000006d9fbc	add	x1, sp, #0x8
00000000006d9fc0	blr	x8
00000000006d9fc4	ldp	x29, x30, [sp, #0x10]
00000000006d9fc8	add	sp, sp, #0x20
00000000006d9fcc	ret
```

### `cceMolecule::GetAtom(unsigned long)`

- **符号原名**：`__ZN11cceMolecule7GetAtomEm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
00000000006d9fd0	sub	sp, sp, #0x20
00000000006d9fd4	stp	x29, x30, [sp, #0x10]
00000000006d9fd8	add	x29, sp, #0x10
00000000006d9fdc	str	x1, [sp, #0x8]
00000000006d9fe0	ldr	x0, [x0, #0x68]
00000000006d9fe4	ldr	x8, [x0]
00000000006d9fe8	ldr	x8, [x8, #0x20]
00000000006d9fec	add	x1, sp, #0x8
00000000006d9ff0	blr	x8
00000000006d9ff4	ldp	x29, x30, [sp, #0x10]
00000000006d9ff8	add	sp, sp, #0x20
00000000006d9ffc	ret
```


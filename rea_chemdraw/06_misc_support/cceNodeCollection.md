# 类反汇编规范：`cceNodeCollection`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：12

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `cceNodeCollection::Dump(unsigned long, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, bool) const` | 146 | Complex |
| `cceNodeCollection::AddNodeWithProperties(cceNode*, unsigned long, double)` | 42 | Complex |
| `cceNodeCollection::RemoveNodeWithProperties(unsigned long)` | 27 | Medium |
| `cceNodeCollection::RemoveProbability(unsigned long)` | 21 | Medium |
| `cceNodeCollection::GenerateHELMString(std::__1::basic_ostringstream<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const` | 144 | Complex |
| `cceNodeCollection::GetMonomerSeparator() const` | 8 | Medium |
| `cceNodeCollection::GenerateFASTAString(std::__1::basic_ostringstream<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const` | 80 | Complex |
| `cceNodeCollection::~cceNodeCollection()` | 16 | Medium |
| `cceNodeCollection::~cceNodeCollection()` | 17 | Medium |
| `cceNodeCollection::GetType() const` | 2 | Trivial/Inline |
| `cceNodeCollection::GetTypePlusBases() const` | 3 | Trivial/Inline |
| `cceNodeCollection::cceNodeCollection(bool, bool)` | 29 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `cceNodeCollection::Dump(unsigned long, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, bool) const`

- **符号原名**：`__ZNK17cceNodeCollection4DumpEmRNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：146 行

```asm
0000000000124884	sub	sp, sp, #0x60
0000000000124888	stp	x24, x23, [sp, #0x20]
000000000012488c	stp	x22, x21, [sp, #0x30]
0000000000124890	stp	x20, x19, [sp, #0x40]
0000000000124894	stp	x29, x30, [sp, #0x50]
0000000000124898	add	x29, sp, #0x50
000000000012489c	mov	x22, x3
00000000001248a0	mov	x19, x2
00000000001248a4	mov	x21, x1
00000000001248a8	mov	x20, x0
00000000001248ac	add	x23, sp, #0x8
00000000001248b0	add	x0, sp, #0x8
00000000001248b4	mov	w2, #0x20
00000000001248b8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006Emc
00000000001248bc	ldrb	w8, [sp, #0x1f]
00000000001248c0	sxtb	w9, w8
00000000001248c4	ldp	x10, x11, [sp, #0x8]
00000000001248c8	cmp	w9, #0x0
00000000001248cc	csel	x1, x10, x23, lt
00000000001248d0	csel	x2, x11, x8, lt
00000000001248d4	mov	x0, x19
00000000001248d8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001248dc	adrp	x1, 2038 ; 0x91a000
00000000001248e0	add	x1, x1, #0x5a9 ; literal pool for: "NodeCollection: "
00000000001248e4	mov	w2, #0x10
00000000001248e8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001248ec	mov	x8, x20
00000000001248f0	ldr	x9, [x8, #0x8]!
00000000001248f4	ldrb	w10, [x8, #0x17]
00000000001248f8	sxtb	w11, w10
00000000001248fc	ldr	x12, [x8, #0x8]
0000000000124900	cmp	w11, #0x0
0000000000124904	csel	x1, x9, x8, lt
0000000000124908	csel	x2, x12, x10, lt
000000000012490c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000124910	tbnz	w22, #0x0, 0x124a80
0000000000124914	ldrb	w8, [sp, #0x1f]
0000000000124918	sxtb	w9, w8
000000000012491c	ldp	x10, x11, [sp, #0x8]
0000000000124920	cmp	w9, #0x0
0000000000124924	add	x9, sp, #0x8
0000000000124928	csel	x1, x10, x9, lt
000000000012492c	csel	x2, x11, x8, lt
0000000000124930	mov	x0, x19
0000000000124934	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000124938	adrp	x1, 2036 ; 0x918000
000000000012493c	add	x1, x1, #0xff8 ; literal pool for: "\n"
0000000000124940	mov	w2, #0x1
0000000000124944	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000124948	ldrb	w8, [sp, #0x1f]
000000000012494c	sxtb	w9, w8
0000000000124950	ldp	x10, x11, [sp, #0x8]
0000000000124954	cmp	w9, #0x0
0000000000124958	add	x9, sp, #0x8
000000000012495c	csel	x1, x10, x9, lt
0000000000124960	csel	x2, x11, x8, lt
0000000000124964	mov	x0, x19
0000000000124968	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000012496c	adrp	x1, 2038 ; 0x91a000
0000000000124970	add	x1, x1, #0x5ba ; literal pool for: "Collection Type: "
0000000000124974	mov	w2, #0x11
0000000000124978	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000012497c	ldr	w1, [x20, #0x98]
0000000000124980	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
0000000000124984	adrp	x1, 2036 ; 0x918000
0000000000124988	add	x1, x1, #0xff8 ; literal pool for: "\n"
000000000012498c	mov	w2, #0x1
0000000000124990	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000124994	ldr	x8, [x20, #0xa0]
0000000000124998	ldp	x24, x23, [x8, #0x10]
000000000012499c	ldrb	w8, [sp, #0x1f]
00000000001249a0	sxtb	w9, w8
00000000001249a4	ldp	x10, x11, [sp, #0x8]
00000000001249a8	cmp	w9, #0x0
00000000001249ac	add	x9, sp, #0x8
00000000001249b0	csel	x1, x10, x9, lt
00000000001249b4	csel	x2, x11, x8, lt
00000000001249b8	mov	x0, x19
00000000001249bc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001249c0	adrp	x1, 2038 ; 0x91a000
00000000001249c4	add	x1, x1, #0x5cc ; literal pool for: "NumProbabilities: "
00000000001249c8	mov	w2, #0x12
00000000001249cc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001249d0	sub	x8, x23, x24
00000000001249d4	asr	x22, x8, #3
00000000001249d8	mov	x1, x22
00000000001249dc	bl	0x888fa4 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEm
00000000001249e0	adrp	x1, 2033 ; 0x915000
00000000001249e4	add	x1, x1, #0x8eb ; literal pool for: " = "
00000000001249e8	mov	w2, #0x3
00000000001249ec	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001249f0	cmp	x23, x24
00000000001249f4	b.eq	0x124a38
00000000001249f8	mov	x23, #0x0
00000000001249fc	cmp	x22, #0x1
0000000000124a00	csinc	x24, x22, xzr, hi
0000000000124a04	adrp	x22, 2033 ; 0x915000
0000000000124a08	add	x22, x22, #0x6c1 ; literal pool for: " "
0000000000124a0c	ldr	x8, [x20, #0xa0]
0000000000124a10	ldr	x8, [x8, #0x10]
0000000000124a14	ldr	d0, [x8, x23, lsl #3]
0000000000124a18	mov	x0, x19
0000000000124a1c	bl	0x888f68 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
0000000000124a20	mov	x1, x22
0000000000124a24	mov	w2, #0x1
0000000000124a28	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000124a2c	add	x23, x23, #0x1
0000000000124a30	cmp	x24, x23
0000000000124a34	b.ne	0x124a0c
0000000000124a38	ldrb	w8, [sp, #0x1f]
0000000000124a3c	sxtb	w9, w8
0000000000124a40	ldp	x10, x11, [sp, #0x8]
0000000000124a44	cmp	w9, #0x0
0000000000124a48	add	x9, sp, #0x8
0000000000124a4c	csel	x1, x10, x9, lt
0000000000124a50	csel	x2, x11, x8, lt
0000000000124a54	mov	x0, x19
0000000000124a58	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000124a5c	adrp	x1, 2036 ; 0x918000
0000000000124a60	add	x1, x1, #0xff8 ; literal pool for: "\n"
0000000000124a64	mov	w2, #0x1
0000000000124a68	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000124a6c	add	x1, x21, #0x1
0000000000124a70	mov	x0, x20
0000000000124a74	mov	x2, x19
0000000000124a78	mov	w3, #0x0
0000000000124a7c	bl	__ZNK8cceGroup4DumpEmRNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEb
0000000000124a80	ldrsb	w8, [sp, #0x1f]
0000000000124a84	tbz	w8, #0x1f, 0x124a90
0000000000124a88	ldr	x0, [sp, #0x8]
0000000000124a8c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000124a90	ldp	x29, x30, [sp, #0x50]
0000000000124a94	ldp	x20, x19, [sp, #0x40]
0000000000124a98	ldp	x22, x21, [sp, #0x30]
0000000000124a9c	ldp	x24, x23, [sp, #0x20]
0000000000124aa0	add	sp, sp, #0x60
0000000000124aa4	ret
0000000000124aa8	b	0x124ab0
0000000000124aac	b	0x124ab0
0000000000124ab0	mov	x19, x0
0000000000124ab4	ldrsb	w8, [sp, #0x1f]
0000000000124ab8	tbz	w8, #0x1f, 0x124ac4
0000000000124abc	ldr	x0, [sp, #0x8]
0000000000124ac0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000124ac4	mov	x0, x19
0000000000124ac8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceNodeCollection::GenerateHELMString(std::__1::basic_ostringstream<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const`

- **符号原名**：`__ZNK17cceNodeCollection18GenerateHELMStringERNSt3__119basic_ostringstreamIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：144 行

```asm
0000000000124c34	sub	sp, sp, #0xa0
0000000000124c38	stp	d11, d10, [sp, #0x20]
0000000000124c3c	stp	d9, d8, [sp, #0x30]
0000000000124c40	stp	x28, x27, [sp, #0x40]
0000000000124c44	stp	x26, x25, [sp, #0x50]
0000000000124c48	stp	x24, x23, [sp, #0x60]
0000000000124c4c	stp	x22, x21, [sp, #0x70]
0000000000124c50	stp	x20, x19, [sp, #0x80]
0000000000124c54	stp	x29, x30, [sp, #0x90]
0000000000124c58	add	x29, sp, #0x90
0000000000124c5c	mov	x19, x1
0000000000124c60	mov	x20, x0
0000000000124c64	ldr	w8, [x0, #0x98]
0000000000124c68	mov	w9, #0x2c
0000000000124c6c	cmp	w8, #0x1
0000000000124c70	csel	w9, w9, wzr, eq
0000000000124c74	mov	w10, #0x2b
0000000000124c78	cmp	w8, #0x0
0000000000124c7c	csel	w25, w10, w9, eq
0000000000124c80	adrp	x1, 2038 ; 0x91a000
0000000000124c84	add	x1, x1, #0x5df ; literal pool for: "("
0000000000124c88	mov	x0, x19
0000000000124c8c	mov	w2, #0x1
0000000000124c90	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000124c94	ldr	x0, [x20, #0x68]
0000000000124c98	ldr	x8, [x0]
0000000000124c9c	ldr	x8, [x8, #0x10]
0000000000124ca0	blr	x8
0000000000124ca4	cbz	x0, 0x124dc8
0000000000124ca8	mov	x26, #0x0
0000000000124cac	adrp	x21, 2202 ; 0x9be000
0000000000124cb0	add	x21, x21, #0xd60
0000000000124cb4	adrp	x22, 2203 ; 0x9bf000
0000000000124cb8	add	x22, x22, #0x680
0000000000124cbc	add	x27, sp, #0x8
0000000000124cc0	fmov	d9, #-0.50000000
0000000000124cc4	fmov	d10, #0.50000000
0000000000124cc8	fmov	d11, #1.00000000
0000000000124ccc	adrp	x23, 2036 ; 0x918000
0000000000124cd0	add	x23, x23, #0x660 ; literal pool for: ":"
0000000000124cd4	str	x26, [sp, #0x8]
0000000000124cd8	ldr	x0, [x20, #0x68]
0000000000124cdc	ldr	x8, [x0]
0000000000124ce0	ldr	x8, [x8, #0x40]
0000000000124ce4	add	x1, sp, #0x8
0000000000124ce8	blr	x8
0000000000124cec	cbz	x0, 0x124e1c
0000000000124cf0	mov	x1, x21
0000000000124cf4	mov	x2, x22
0000000000124cf8	mov	x3, #0x0
0000000000124cfc	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000124d00	cbz	x0, 0x124e1c
0000000000124d04	mov	x24, x0
0000000000124d08	cbz	x26, 0x124d20
0000000000124d0c	strb	w25, [sp, #0x8]
0000000000124d10	add	x1, sp, #0x8
0000000000124d14	mov	x0, x19
0000000000124d18	mov	w2, #0x1
0000000000124d1c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000124d20	add	x8, sp, #0x8
0000000000124d24	mov	x0, x24
0000000000124d28	bl	__ZNK10cceMonomer22GenerateHELMStringNameEv
0000000000124d2c	ldrb	w8, [sp, #0x1f]
0000000000124d30	sxtb	w9, w8
0000000000124d34	ldp	x10, x11, [sp, #0x8]
0000000000124d38	cmp	w9, #0x0
0000000000124d3c	csel	x1, x10, x27, lt
0000000000124d40	csel	x2, x11, x8, lt
0000000000124d44	mov	x0, x19
0000000000124d48	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000124d4c	ldrsb	w8, [sp, #0x1f]
0000000000124d50	tbz	w8, #0x1f, 0x124d5c
0000000000124d54	ldr	x0, [sp, #0x8]
0000000000124d58	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000124d5c	ldr	x8, [x20, #0xa0]
0000000000124d60	ldr	x8, [x8, #0x10]
0000000000124d64	ldr	d8, [x8, x26, lsl #3]
0000000000124d68	fmov	d0, #3.00000000
0000000000124d6c	bl	0x889358 ; symbol stub for: ___exp10
0000000000124d70	fmul	d1, d8, d0
0000000000124d74	fcmp	d1, #0.0
0000000000124d78	fcsel	d2, d10, d9, gt
0000000000124d7c	fadd	d1, d1, d2
0000000000124d80	fcvtzs	w8, d1
0000000000124d84	scvtf	d1, w8
0000000000124d88	fdiv	d8, d1, d0
0000000000124d8c	fcmp	d8, d11
0000000000124d90	b.eq	0x124dac
0000000000124d94	mov	x0, x19
0000000000124d98	mov	x1, x23
0000000000124d9c	mov	w2, #0x1
0000000000124da0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000124da4	fmov	d0, d8
0000000000124da8	bl	0x888f68 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
0000000000124dac	add	x26, x26, #0x1
0000000000124db0	ldr	x0, [x20, #0x68]
0000000000124db4	ldr	x8, [x0]
0000000000124db8	ldr	x8, [x8, #0x10]
0000000000124dbc	blr	x8
0000000000124dc0	cmp	x26, x0
0000000000124dc4	b.lo	0x124cd4
0000000000124dc8	adrp	x1, 2034 ; 0x916000
0000000000124dcc	add	x1, x1, #0x395 ; literal pool for: ")"
0000000000124dd0	mov	x0, x19
0000000000124dd4	mov	w2, #0x1
0000000000124dd8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000124ddc	mov	x0, x20
0000000000124de0	mov	x1, x19
0000000000124de4	bl	__ZNK8cceGroup20GenerateRepeatCountsERNSt3__119basic_ostringstreamIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000124de8	mov	x0, x20
0000000000124dec	mov	x1, x19
0000000000124df0	bl	__ZNK7cceNode24GenerateInlineAnnotationERNSt3__119basic_ostringstreamIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000124df4	ldp	x29, x30, [sp, #0x90]
0000000000124df8	ldp	x20, x19, [sp, #0x80]
0000000000124dfc	ldp	x22, x21, [sp, #0x70]
0000000000124e00	ldp	x24, x23, [sp, #0x60]
0000000000124e04	ldp	x26, x25, [sp, #0x50]
0000000000124e08	ldp	x28, x27, [sp, #0x40]
0000000000124e0c	ldp	d9, d8, [sp, #0x30]
0000000000124e10	ldp	d11, d10, [sp, #0x20]
0000000000124e14	add	sp, sp, #0xa0
0000000000124e18	ret
0000000000124e1c	mov	w0, #0x18
0000000000124e20	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000124e24	mov	x20, x0
0000000000124e28	mov	w1, #0xa
0000000000124e2c	bl	__ZN12cceExceptionC1E12cceErrorCode
0000000000124e30	adrp	x1, 2203 ; 0x9bf000
0000000000124e34	add	x1, x1, #0x668
0000000000124e38	adrp	x2, -48 ; 0xf4000
0000000000124e3c	add	x2, x2, #0x5b4
0000000000124e40	mov	x0, x20
0000000000124e44	bl	0x889334 ; symbol stub for: ___cxa_throw
0000000000124e48	mov	x19, x0
0000000000124e4c	mov	x0, x20
0000000000124e50	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
0000000000124e54	b	0x124e6c
0000000000124e58	mov	x19, x0
0000000000124e5c	ldrsb	w8, [sp, #0x1f]
0000000000124e60	tbz	w8, #0x1f, 0x124e6c
0000000000124e64	ldr	x0, [sp, #0x8]
0000000000124e68	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000124e6c	mov	x0, x19
0000000000124e70	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceNodeCollection::GenerateFASTAString(std::__1::basic_ostringstream<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const`

- **符号原名**：`__ZNK17cceNodeCollection19GenerateFASTAStringERNSt3__119basic_ostringstreamIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：80 行

```asm
0000000000124e94	sub	sp, sp, #0x60
0000000000124e98	stp	x24, x23, [sp, #0x20]
0000000000124e9c	stp	x22, x21, [sp, #0x30]
0000000000124ea0	stp	x20, x19, [sp, #0x40]
0000000000124ea4	stp	x29, x30, [sp, #0x50]
0000000000124ea8	add	x29, sp, #0x50
0000000000124eac	mov	x19, x1
0000000000124eb0	mov	x20, x0
0000000000124eb4	ldr	x0, [x0, #0x68]
0000000000124eb8	ldr	x8, [x0]
0000000000124ebc	ldr	x8, [x8, #0x10]
0000000000124ec0	blr	x8
0000000000124ec4	cbz	x0, 0x124f64
0000000000124ec8	mov	x23, #0x0
0000000000124ecc	add	x24, sp, #0x8
0000000000124ed0	adrp	x21, 2202 ; 0x9be000
0000000000124ed4	add	x21, x21, #0xd60
0000000000124ed8	adrp	x22, 2203 ; 0x9bf000
0000000000124edc	add	x22, x22, #0x680
0000000000124ee0	str	x23, [sp, #0x8]
0000000000124ee4	ldr	x0, [x20, #0x68]
0000000000124ee8	ldr	x8, [x0]
0000000000124eec	ldr	x8, [x8, #0x40]
0000000000124ef0	add	x1, sp, #0x8
0000000000124ef4	blr	x8
0000000000124ef8	cbz	x0, 0x124f7c
0000000000124efc	mov	x1, x21
0000000000124f00	mov	x2, x22
0000000000124f04	mov	x3, #0x0
0000000000124f08	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000124f0c	cbz	x0, 0x124f7c
0000000000124f10	add	x8, sp, #0x8
0000000000124f14	bl	__ZNK10cceMonomer23GenerateFASTAStringNameEv
0000000000124f18	ldrb	w8, [sp, #0x1f]
0000000000124f1c	sxtb	w9, w8
0000000000124f20	ldp	x10, x11, [sp, #0x8]
0000000000124f24	cmp	w9, #0x0
0000000000124f28	csel	x1, x10, x24, lt
0000000000124f2c	csel	x2, x11, x8, lt
0000000000124f30	mov	x0, x19
0000000000124f34	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000124f38	ldrsb	w8, [sp, #0x1f]
0000000000124f3c	tbz	w8, #0x1f, 0x124f48
0000000000124f40	ldr	x0, [sp, #0x8]
0000000000124f44	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000124f48	add	x23, x23, #0x1
0000000000124f4c	ldr	x0, [x20, #0x68]
0000000000124f50	ldr	x8, [x0]
0000000000124f54	ldr	x8, [x8, #0x10]
0000000000124f58	blr	x8
0000000000124f5c	cmp	x23, x0
0000000000124f60	b.lo	0x124ee0
0000000000124f64	ldp	x29, x30, [sp, #0x50]
0000000000124f68	ldp	x20, x19, [sp, #0x40]
0000000000124f6c	ldp	x22, x21, [sp, #0x30]
0000000000124f70	ldp	x24, x23, [sp, #0x20]
0000000000124f74	add	sp, sp, #0x60
0000000000124f78	ret
0000000000124f7c	mov	w0, #0x18
0000000000124f80	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000124f84	mov	x20, x0
0000000000124f88	mov	w1, #0xc
0000000000124f8c	bl	__ZN12cceExceptionC1E12cceErrorCode
0000000000124f90	adrp	x1, 2203 ; 0x9bf000
0000000000124f94	add	x1, x1, #0x668
0000000000124f98	adrp	x2, -48 ; 0xf4000
0000000000124f9c	add	x2, x2, #0x5b4
0000000000124fa0	mov	x0, x20
0000000000124fa4	bl	0x889334 ; symbol stub for: ___cxa_throw
0000000000124fa8	mov	x19, x0
0000000000124fac	mov	x0, x20
0000000000124fb0	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
0000000000124fb4	b	0x124fcc
0000000000124fb8	mov	x19, x0
0000000000124fbc	ldrsb	w8, [sp, #0x1f]
0000000000124fc0	tbz	w8, #0x1f, 0x124fcc
0000000000124fc4	ldr	x0, [sp, #0x8]
0000000000124fc8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000124fcc	mov	x0, x19
0000000000124fd0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceNodeCollection::AddNodeWithProperties(cceNode*, unsigned long, double)`

- **符号原名**：`__ZN17cceNodeCollection21AddNodeWithPropertiesEP7cceNodemd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
0000000000124acc	sub	sp, sp, #0x50
0000000000124ad0	stp	d9, d8, [sp, #0x10]
0000000000124ad4	stp	x22, x21, [sp, #0x20]
0000000000124ad8	stp	x20, x19, [sp, #0x30]
0000000000124adc	stp	x29, x30, [sp, #0x40]
0000000000124ae0	add	x29, sp, #0x40
0000000000124ae4	fmov	d8, d0
0000000000124ae8	mov	x19, x2
0000000000124aec	mov	x21, x1
0000000000124af0	mov	x20, x0
0000000000124af4	str	x2, [sp, #0x8]
0000000000124af8	ldr	x0, [x0, #0x68]
0000000000124afc	ldr	x8, [x0]
0000000000124b00	ldr	x8, [x8, #0x48]
0000000000124b04	add	x1, sp, #0x8
0000000000124b08	mov	x2, x21
0000000000124b0c	blr	x8
0000000000124b10	cbz	w0, 0x124b18
0000000000124b14	str	x20, [x21, #0x20]
0000000000124b18	ldr	x8, [x20, #0x60]
0000000000124b1c	add	x8, x8, #0x1
0000000000124b20	str	x8, [x21, #0x60]
0000000000124b24	ldr	x8, [x21]
0000000000124b28	ldr	x8, [x8, #0x50]
0000000000124b2c	mov	x0, x21
0000000000124b30	blr	x8
0000000000124b34	ldr	x20, [x20, #0xa0]
0000000000124b38	ldp	x8, x9, [x20, #0x10]!
0000000000124b3c	sub	x9, x9, x8
0000000000124b40	cmp	x19, x9, asr #3
0000000000124b44	b.lo	0x124b58
0000000000124b48	add	x1, x19, #0x1
0000000000124b4c	mov	x0, x20
0000000000124b50	bl	__ZNSt3__16vectorIdNS_9allocatorIdEEE6resizeEm
0000000000124b54	ldr	x8, [x20]
0000000000124b58	str	d8, [x8, x19, lsl #3]
0000000000124b5c	ldp	x29, x30, [sp, #0x40]
0000000000124b60	ldp	x20, x19, [sp, #0x30]
0000000000124b64	ldp	x22, x21, [sp, #0x20]
0000000000124b68	ldp	d9, d8, [sp, #0x10]
0000000000124b6c	add	sp, sp, #0x50
0000000000124b70	ret
```

### `cceNodeCollection::cceNodeCollection(bool, bool)`

- **符号原名**：`__ZN17cceNodeCollectionC2Ebb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：29 行

```asm
000000000035e410	stp	x20, x19, [sp, #-0x20]!
000000000035e414	stp	x29, x30, [sp, #0x10]
000000000035e418	add	x29, sp, #0x10
000000000035e41c	mov	x19, x0
000000000035e420	bl	__ZN8cceGroupC2Ebb
000000000035e424	adrp	x8, 1634 ; 0x9c0000
000000000035e428	add	x8, x8, #0xcf0
000000000035e42c	add	x8, x8, #0x10
000000000035e430	str	x8, [x0]
000000000035e434	str	wzr, [x0, #0x98]
000000000035e438	mov	w0, #0x28
000000000035e43c	bl	0x889298 ; symbol stub for: __Znwm
000000000035e440	adrp	x8, 1640 ; 0x9c6000
000000000035e444	add	x8, x8, #0xac0
000000000035e448	add	x8, x8, #0x10
000000000035e44c	mov	x9, #0x7fefffffffffffff
000000000035e450	stp	x8, x9, [x0]
000000000035e454	stp	xzr, xzr, [x0, #0x18]
000000000035e458	str	xzr, [x0, #0x10]
000000000035e45c	str	x0, [x19, #0xa0]
000000000035e460	mov	x0, x19
000000000035e464	ldp	x29, x30, [sp, #0x10]
000000000035e468	ldp	x20, x19, [sp], #0x20
000000000035e46c	ret
000000000035e470	mov	x20, x0
000000000035e474	mov	x0, x19
000000000035e478	bl	__ZN8cceGroupD2Ev
000000000035e47c	mov	x0, x20
000000000035e480	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceNodeCollection::RemoveNodeWithProperties(unsigned long)`

- **符号原名**：`__ZN17cceNodeCollection24RemoveNodeWithPropertiesEm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
0000000000124b74	sub	sp, sp, #0x40
0000000000124b78	stp	x22, x21, [sp, #0x10]
0000000000124b7c	stp	x20, x19, [sp, #0x20]
0000000000124b80	stp	x29, x30, [sp, #0x30]
0000000000124b84	add	x29, sp, #0x30
0000000000124b88	mov	x20, x1
0000000000124b8c	mov	x19, x0
0000000000124b90	mov	x21, x8
0000000000124b94	bl	__ZN17cceNodeCollection17RemoveProbabilityEm
0000000000124b98	str	x20, [sp, #0x8]
0000000000124b9c	ldr	x0, [x19, #0x68]
0000000000124ba0	ldr	x8, [x0]
0000000000124ba4	ldr	x9, [x8, #0x58]
0000000000124ba8	add	x1, sp, #0x8
0000000000124bac	mov	x8, x21
0000000000124bb0	blr	x9
0000000000124bb4	ldr	x8, [x21]
0000000000124bb8	cbz	x8, 0x124bcc
0000000000124bbc	ldr	x9, [x8, #0x20]
0000000000124bc0	cmp	x9, x19
0000000000124bc4	b.ne	0x124bcc
0000000000124bc8	str	xzr, [x8, #0x20]
0000000000124bcc	ldp	x29, x30, [sp, #0x30]
0000000000124bd0	ldp	x20, x19, [sp, #0x20]
0000000000124bd4	ldp	x22, x21, [sp, #0x10]
0000000000124bd8	add	sp, sp, #0x40
0000000000124bdc	ret
```

### `cceNodeCollection::RemoveProbability(unsigned long)`

- **符号原名**：`__ZN17cceNodeCollection17RemoveProbabilityEm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
0000000000124be0	ldr	x0, [x0, #0xa0]
0000000000124be4	ldp	x9, x8, [x0, #0x10]!
0000000000124be8	sub	x8, x8, x9
0000000000124bec	asr	x8, x8, #3
0000000000124bf0	cmp	x8, x1
0000000000124bf4	b.ls	0x124c30
0000000000124bf8	add	x10, x1, #0x1
0000000000124bfc	cmp	x10, x8
0000000000124c00	b.hs	0x124c28
0000000000124c04	add	x9, x9, x1, lsl #3
0000000000124c08	add	x9, x9, #0x8
0000000000124c0c	mvn	x10, x1
0000000000124c10	add	x10, x10, x8
0000000000124c14	ldr	d0, [x9]
0000000000124c18	stur	d0, [x9, #-0x8]
0000000000124c1c	add	x9, x9, #0x8
0000000000124c20	subs	x10, x10, #0x1
0000000000124c24	b.ne	0x124c14
0000000000124c28	sub	x1, x8, #0x1
0000000000124c2c	b	__ZNSt3__16vectorIdNS_9allocatorIdEEE6resizeEm
0000000000124c30	ret
```

### `cceNodeCollection::~cceNodeCollection()`

- **符号原名**：`__ZN17cceNodeCollectionD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
0000000000125014	stp	x20, x19, [sp, #-0x20]!
0000000000125018	stp	x29, x30, [sp, #0x10]
000000000012501c	add	x29, sp, #0x10
0000000000125020	mov	x19, x0
0000000000125024	adrp	x8, 2203 ; 0x9c0000
0000000000125028	add	x8, x8, #0xd00
000000000012502c	str	x8, [x0]
0000000000125030	ldr	x0, [x0, #0xa0]
0000000000125034	cbz	x0, 0x125044
0000000000125038	ldr	x8, [x0]
000000000012503c	ldr	x8, [x8, #0x8]
0000000000125040	blr	x8
0000000000125044	mov	x0, x19
0000000000125048	bl	__ZN8cceGroupD2Ev
000000000012504c	ldp	x29, x30, [sp, #0x10]
0000000000125050	ldp	x20, x19, [sp], #0x20
0000000000125054	b	0x889280 ; symbol stub for: __ZdlPv
```

### `cceNodeCollection::~cceNodeCollection()`

- **符号原名**：`__ZN17cceNodeCollectionD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
0000000000124fd4	stp	x20, x19, [sp, #-0x20]!
0000000000124fd8	stp	x29, x30, [sp, #0x10]
0000000000124fdc	add	x29, sp, #0x10
0000000000124fe0	mov	x19, x0
0000000000124fe4	adrp	x8, 2204 ; 0x9c0000
0000000000124fe8	add	x8, x8, #0xd00
0000000000124fec	str	x8, [x0]
0000000000124ff0	ldr	x0, [x0, #0xa0]
0000000000124ff4	cbz	x0, 0x125004
0000000000124ff8	ldr	x8, [x0]
0000000000124ffc	ldr	x8, [x8, #0x8]
0000000000125000	blr	x8
0000000000125004	mov	x0, x19
0000000000125008	ldp	x29, x30, [sp, #0x10]
000000000012500c	ldp	x20, x19, [sp], #0x20
0000000000125010	b	__ZN8cceGroupD2Ev
```

### `cceNodeCollection::GetMonomerSeparator() const`

- **符号原名**：`__ZNK17cceNodeCollection19GetMonomerSeparatorEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
0000000000124e74	ldr	w8, [x0, #0x98]
0000000000124e78	mov	w9, #0x2c
0000000000124e7c	cmp	w8, #0x1
0000000000124e80	csel	w9, w9, wzr, eq
0000000000124e84	mov	w10, #0x2b
0000000000124e88	cmp	w8, #0x0
0000000000124e8c	csel	w0, w10, w9, eq
0000000000124e90	ret
```


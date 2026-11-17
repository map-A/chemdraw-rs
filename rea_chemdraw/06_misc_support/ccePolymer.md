# 类反汇编规范：`ccePolymer`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：15

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccePolymer::GetInlineMonomerPrefix(ccePolymerType)` | 12 | Medium |
| `ccePolymer::Dump(unsigned long, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, bool) const` | 90 | Complex |
| `ccePolymer::FindNodePtr(unsigned long) const` | 36 | Complex |
| `ccePolymer::FindNodePtr(unsigned long)` | 36 | Complex |
| `ccePolymer::FindNode(unsigned long) const` | 27 | Medium |
| `ccePolymer::FindNode(unsigned long)` | 27 | Medium |
| `ccePolymer::GenerateHELMStringForCHEMAndBLOB(std::__1::basic_ostringstream<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const` | 19 | Medium |
| `ccePolymer::GenerateHELMString(std::__1::basic_ostringstream<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const` | 32 | Medium |
| `ccePolymer::GenerateFASTAString(std::__1::basic_ostringstream<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const` | 6 | Medium |
| `ccePolymer::GenerateComplementaryHELMString() const` | 373 | Complex |
| `ccePolymer::SetInlineAnnotation(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 2 | Trivial/Inline |
| `ccePolymer::~ccePolymer()` | 18 | Medium |
| `ccePolymer::~ccePolymer()` | 19 | Medium |
| `ccePolymer::GetType() const` | 2 | Trivial/Inline |
| `ccePolymer::GetTypePlusBases() const` | 3 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccePolymer::GenerateComplementaryHELMString() const`

- **符号原名**：`__ZNK10ccePolymer31GenerateComplementaryHELMStringEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：373 行

```asm
000000000048d9c4	sub	sp, sp, #0xd0
000000000048d9c8	stp	x24, x23, [sp, #0x90]
000000000048d9cc	stp	x22, x21, [sp, #0xa0]
000000000048d9d0	stp	x20, x19, [sp, #0xb0]
000000000048d9d4	stp	x29, x30, [sp, #0xc0]
000000000048d9d8	add	x29, sp, #0xc0
000000000048d9dc	mov	x20, x0
000000000048d9e0	mov	x19, x8
000000000048d9e4	adrp	x8, 1303 ; 0x9a4000
000000000048d9e8	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000048d9ec	ldr	x8, [x8]
000000000048d9f0	stur	x8, [x29, #-0x38]
000000000048d9f4	adrp	x8, 1340 ; 0x9c9000
000000000048d9f8	add	x8, x8, #0x848
000000000048d9fc	add	x21, sp, #0x60
000000000048da00	str	x8, [sp, #0x60]
000000000048da04	str	x21, [sp, #0x78]
000000000048da08	add	x8, sp, #0x8
000000000048da0c	add	x1, sp, #0x60
000000000048da10	bl	__ZNK8cceGroup23GenerateHELMStringPartsERKNSt3__18functionIFNS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPK7cceNodeEEE
000000000048da14	ldr	x0, [sp, #0x78]
000000000048da18	cmp	x0, x21
000000000048da1c	b.eq	0x48da2c
000000000048da20	cbz	x0, 0x48da40
000000000048da24	mov	w8, #0x5
000000000048da28	b	0x48da34
000000000048da2c	mov	w8, #0x4
000000000048da30	add	x0, sp, #0x60
000000000048da34	ldr	x9, [x0]
000000000048da38	ldr	x8, [x9, x8, lsl #3]
000000000048da3c	blr	x8
000000000048da40	ldp	x21, x8, [sp, #0x8]
000000000048da44	cmp	x8, x21
000000000048da48	b.eq	0x48dd3c
000000000048da4c	mov	x0, x21
000000000048da50	bl	__ZN12_GLOBAL__N_126FindPhosphateInMonomerUnitERNSt3__16vectorIN8cceGroup14HELMStringItemENS0_9allocatorIS3_EEEE
000000000048da54	ldr	x8, [x21, #0x8]
000000000048da58	cmp	x8, x0
000000000048da5c	b.eq	0x48db2c
000000000048da60	ldr	x9, [x21]
000000000048da64	sub	x8, x8, x9
000000000048da68	cmp	x8, #0x20
000000000048da6c	b.ne	0x48db2c
000000000048da70	ldp	x3, x2, [sp, #0x8]
000000000048da74	add	x1, x3, #0x18
000000000048da78	add	x0, sp, #0x60
000000000048da7c	bl	__ZNKSt3__111__move_loopINS_17_ClassicAlgPolicyEEclB8ue170006IPNS_6vectorIN8cceGroup14HELMStringItemENS_9allocatorIS6_EEEESA_SA_EENS_4pairIT_T1_EESC_T0_SD_
000000000048da80	mov	x21, x1
000000000048da84	ldr	x22, [sp, #0x10]
000000000048da88	cmp	x22, x21
000000000048da8c	b.eq	0x48daa4
000000000048da90	sub	x22, x22, #0x18
000000000048da94	str	x22, [sp, #0x60]
000000000048da98	add	x0, sp, #0x60
000000000048da9c	bl	__ZNSt3__16vectorIN8cceGroup14HELMStringItemENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
000000000048daa0	b	0x48da88
000000000048daa4	str	x21, [sp, #0x10]
000000000048daa8	ldr	x3, [sp, #0x8]
000000000048daac	cmp	x3, x21
000000000048dab0	b.eq	0x48db2c
000000000048dab4	ldp	x8, x9, [x3]
000000000048dab8	sub	x9, x9, x8
000000000048dabc	cmp	x9, #0x20
000000000048dac0	b.ne	0x48db2c
000000000048dac4	ldrsb	w9, [x8, #0x17]
000000000048dac8	tbnz	w9, #0x1f, 0x48dad8
000000000048dacc	cmp	w9, #0x1
000000000048dad0	b.eq	0x48dae8
000000000048dad4	b	0x48db2c
000000000048dad8	ldr	x9, [x8, #0x8]
000000000048dadc	cmp	x9, #0x1
000000000048dae0	b.ne	0x48db2c
000000000048dae4	ldr	x8, [x8]
000000000048dae8	ldrb	w8, [x8]
000000000048daec	cmp	w8, #0x2e
000000000048daf0	b.ne	0x48db2c
000000000048daf4	add	x1, x3, #0x18
000000000048daf8	add	x0, sp, #0x60
000000000048dafc	mov	x2, x21
000000000048db00	bl	__ZNKSt3__111__move_loopINS_17_ClassicAlgPolicyEEclB8ue170006IPNS_6vectorIN8cceGroup14HELMStringItemENS_9allocatorIS6_EEEESA_SA_EENS_4pairIT_T1_EESC_T0_SD_
000000000048db04	mov	x21, x1
000000000048db08	ldr	x22, [sp, #0x10]
000000000048db0c	cmp	x22, x21
000000000048db10	b.eq	0x48db28
000000000048db14	sub	x22, x22, #0x18
000000000048db18	str	x22, [sp, #0x60]
000000000048db1c	add	x0, sp, #0x60
000000000048db20	bl	__ZNSt3__16vectorIN8cceGroup14HELMStringItemENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
000000000048db24	b	0x48db0c
000000000048db28	str	x21, [sp, #0x10]
000000000048db2c	ldp	x8, x22, [sp, #0x8]
000000000048db30	cmp	x22, x8
000000000048db34	b.eq	0x48dda0
000000000048db38	sub	x21, x22, #0x18
000000000048db3c	mov	x0, x21
000000000048db40	bl	__ZN12_GLOBAL__N_126FindPhosphateInMonomerUnitERNSt3__16vectorIN8cceGroup14HELMStringItemENS0_9allocatorIS3_EEEE
000000000048db44	ldur	x8, [x22, #-0x10]
000000000048db48	cmp	x8, x0
000000000048db4c	b.ne	0x48dca4
000000000048db50	adrp	x1, 1161 ; 0x916000
000000000048db54	add	x1, x1, #0x58c ; literal pool for: "P"
000000000048db58	add	x0, sp, #0x20
000000000048db5c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000048db60	str	xzr, [sp, #0x38]
000000000048db64	mov	x0, x22
000000000048db68	ldr	x8, [x0, #-0x8]!
000000000048db6c	ldur	x9, [x0, #-0x8]
000000000048db70	cmp	x9, x8
000000000048db74	b.hs	0x48dba4
000000000048db78	ldr	q0, [sp, #0x20]
000000000048db7c	ldr	x8, [sp, #0x30]
000000000048db80	str	x8, [x9, #0x10]
000000000048db84	str	q0, [x9]
000000000048db88	stp	xzr, xzr, [sp, #0x28]
000000000048db8c	str	xzr, [sp, #0x20]
000000000048db90	ldr	x8, [sp, #0x38]
000000000048db94	str	x8, [x9, #0x18]
000000000048db98	add	x8, x9, #0x20
000000000048db9c	stur	x8, [x22, #-0x10]
000000000048dba0	b	0x48dc30
000000000048dba4	ldr	x10, [x21]
000000000048dba8	sub	x9, x9, x10
000000000048dbac	asr	x22, x9, #5
000000000048dbb0	add	x9, x22, #0x1
000000000048dbb4	lsr	x11, x9, #59
000000000048dbb8	cbnz	x11, 0x48de6c
000000000048dbbc	mov	x11, #0x7fffffffffffffe0
000000000048dbc0	sub	x8, x8, x10
000000000048dbc4	asr	x10, x8, #4
000000000048dbc8	cmp	x10, x9
000000000048dbcc	csel	x9, x10, x9, hi
000000000048dbd0	cmp	x8, x11
000000000048dbd4	mov	x8, #0x7ffffffffffffff
000000000048dbd8	csel	x1, x9, x8, lo
000000000048dbdc	str	x0, [sp, #0x80]
000000000048dbe0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIN8cceGroup14HELMStringItemEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000048dbe4	add	x8, x0, x22, lsl #5
000000000048dbe8	stp	x0, x8, [sp, #0x60]
000000000048dbec	add	x9, x0, x1, lsl #5
000000000048dbf0	str	x9, [sp, #0x78]
000000000048dbf4	ldr	q0, [sp, #0x20]
000000000048dbf8	ldr	x9, [sp, #0x30]
000000000048dbfc	str	x9, [x8, #0x10]
000000000048dc00	str	q0, [x8]
000000000048dc04	stp	xzr, xzr, [sp, #0x28]
000000000048dc08	str	xzr, [sp, #0x20]
000000000048dc0c	ldr	x9, [sp, #0x38]
000000000048dc10	str	x9, [x8, #0x18]
000000000048dc14	add	x8, x8, #0x20
000000000048dc18	str	x8, [sp, #0x70]
000000000048dc1c	add	x1, sp, #0x60
000000000048dc20	mov	x0, x21
000000000048dc24	bl	__ZNSt3__16vectorIN8cceGroup14HELMStringItemENS_9allocatorIS2_EEE26__swap_out_circular_bufferERNS_14__split_bufferIS2_RS4_EE
000000000048dc28	add	x0, sp, #0x60
000000000048dc2c	bl	__ZNSt3__114__split_bufferIN8cceGroup14HELMStringItemERNS_9allocatorIS2_EEED2Ev
000000000048dc30	ldrsb	w8, [sp, #0x37]
000000000048dc34	tbz	w8, #0x1f, 0x48dc40
000000000048dc38	ldr	x0, [sp, #0x20]
000000000048dc3c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000048dc40	ldp	x21, x8, [sp, #0x8]
000000000048dc44	cmp	x8, x21
000000000048dc48	b.eq	0x48de08
000000000048dc4c	mov	x0, x21
000000000048dc50	bl	__ZN12_GLOBAL__N_126FindPhosphateInMonomerUnitERNSt3__16vectorIN8cceGroup14HELMStringItemENS0_9allocatorIS3_EEEE
000000000048dc54	mov	x3, x0
000000000048dc58	ldr	x2, [x21, #0x8]
000000000048dc5c	cmp	x2, x0
000000000048dc60	b.eq	0x48dca4
000000000048dc64	add	x1, x3, #0x20
000000000048dc68	add	x0, sp, #0x60
000000000048dc6c	bl	__ZNKSt3__111__move_loopINS_17_ClassicAlgPolicyEEclB8ue170006IPN8cceGroup14HELMStringItemES6_S6_EENS_4pairIT_T1_EES8_T0_S9_
000000000048dc70	mov	x22, x1
000000000048dc74	ldr	x8, [x21, #0x8]
000000000048dc78	cmp	x8, x1
000000000048dc7c	b.eq	0x48dca0
000000000048dc80	sub	x23, x8, #0x20
000000000048dc84	ldursb	w9, [x8, #-0x9]
000000000048dc88	tbz	w9, #0x1f, 0x48dc94
000000000048dc8c	ldur	x0, [x8, #-0x20]
000000000048dc90	bl	0x889280 ; symbol stub for: __ZdlPv
000000000048dc94	mov	x8, x23
000000000048dc98	cmp	x23, x22
000000000048dc9c	b.ne	0x48dc80
000000000048dca0	str	x22, [x21, #0x8]
000000000048dca4	ldp	x0, x1, [sp, #0x8]
000000000048dca8	bl	__ZNSt3__19__reverseB8ue170006INS_17_ClassicAlgPolicyENS_11__wrap_iterIPNS_6vectorIN8cceGroup14HELMStringItemENS_9allocatorIS5_EEEEEESA_EEvT0_T1_
000000000048dcac	add	x1, sp, #0x8
000000000048dcb0	mov	x8, x19
000000000048dcb4	mov	x0, x20
000000000048dcb8	bl	__ZNK8cceGroup19JoinHELMStringUnitsERKNSt3__16vectorINS1_INS_14HELMStringItemENS0_9allocatorIS2_EEEENS3_IS5_EEEE
000000000048dcbc	adrp	x8, 1164 ; 0x919000
000000000048dcc0	add	x8, x8, #0xc5f ; literal pool for: "."
000000000048dcc4	add	x9, x8, #0x1
000000000048dcc8	stp	x8, x9, [sp, #0x60]
000000000048dccc	add	x0, sp, #0x48
000000000048dcd0	add	x1, sp, #0x60
000000000048dcd4	bl	__ZN5boost9algorithm6detail10is_any_ofFIcEC2INS_14iterator_rangeIPKcEEEERKT_
000000000048dcd8	add	x1, sp, #0x48
000000000048dcdc	mov	x0, x19
000000000048dce0	bl	__ZN5boost9algorithm7trim_ifINSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEENS0_6detail10is_any_ofFIcEEEEvRT_T0_
000000000048dce4	ldr	x8, [sp, #0x58]
000000000048dce8	cmp	x8, #0x11
000000000048dcec	b.lo	0x48dcfc
000000000048dcf0	ldr	x0, [sp, #0x48]
000000000048dcf4	cbz	x0, 0x48dcfc
000000000048dcf8	bl	0x889274 ; symbol stub for: __ZdaPv
000000000048dcfc	add	x8, sp, #0x8
000000000048dd00	str	x8, [sp, #0x60]
000000000048dd04	add	x0, sp, #0x60
000000000048dd08	bl	__ZNSt3__16vectorINS0_IN8cceGroup14HELMStringItemENS_9allocatorIS2_EEEENS3_IS5_EEE16__destroy_vectorclB8ue170006Ev
000000000048dd0c	ldur	x8, [x29, #-0x38]
000000000048dd10	adrp	x9, 1303 ; 0x9a4000
000000000048dd14	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000048dd18	ldr	x9, [x9]
000000000048dd1c	cmp	x9, x8
000000000048dd20	b.ne	0x48de04
000000000048dd24	ldp	x29, x30, [sp, #0xc0]
000000000048dd28	ldp	x20, x19, [sp, #0xb0]
000000000048dd2c	ldp	x22, x21, [sp, #0xa0]
000000000048dd30	ldp	x24, x23, [sp, #0x90]
000000000048dd34	add	sp, sp, #0xd0
000000000048dd38	ret
000000000048dd3c	mov	w0, #0x20
000000000048dd40	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000048dd44	mov	x19, x0
000000000048dd48	adrp	x1, 1181 ; 0x92a000
000000000048dd4c	add	x1, x1, #0x5f5 ; literal pool for: "helmStringUnits.size() > 0"
000000000048dd50	add	x0, sp, #0x60
000000000048dd54	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000048dd58	adrp	x1, 1181 ; 0x92a000
000000000048dd5c	add	x1, x1, #0x610 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/CommonCS/LibCCE/src/ccePolymer.cpp"
000000000048dd60	add	x0, sp, #0x20
000000000048dd64	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000048dd68	mov	w21, #0x1
000000000048dd6c	add	x1, sp, #0x60
000000000048dd70	add	x2, sp, #0x20
000000000048dd74	mov	x0, x19
000000000048dd78	mov	w3, #0x1f
000000000048dd7c	bl	__ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
000000000048dd80	mov	w21, #0x0
000000000048dd84	adrp	x1, 1332 ; 0x9c1000
000000000048dd88	add	x1, x1, #0x48
000000000048dd8c	adrp	x2, -856 ; 0x135000
000000000048dd90	add	x2, x2, #0x1c0
000000000048dd94	mov	x0, x19
000000000048dd98	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000048dd9c	b	0x48de74
000000000048dda0	mov	w0, #0x20
000000000048dda4	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000048dda8	mov	x19, x0
; ... (truncated 123 instructions)
```

### `ccePolymer::Dump(unsigned long, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, bool) const`

- **符号原名**：`__ZNK10ccePolymer4DumpEmRNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：90 行

```asm
000000000048d580	sub	sp, sp, #0x60
000000000048d584	stp	x24, x23, [sp, #0x20]
000000000048d588	stp	x22, x21, [sp, #0x30]
000000000048d58c	stp	x20, x19, [sp, #0x40]
000000000048d590	stp	x29, x30, [sp, #0x50]
000000000048d594	add	x29, sp, #0x50
000000000048d598	mov	x22, x3
000000000048d59c	mov	x19, x2
000000000048d5a0	mov	x21, x1
000000000048d5a4	mov	x20, x0
000000000048d5a8	add	x23, sp, #0x8
000000000048d5ac	add	x0, sp, #0x8
000000000048d5b0	mov	w2, #0x20
000000000048d5b4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006Emc
000000000048d5b8	ldrb	w8, [sp, #0x1f]
000000000048d5bc	sxtb	w9, w8
000000000048d5c0	ldp	x10, x11, [sp, #0x8]
000000000048d5c4	cmp	w9, #0x0
000000000048d5c8	csel	x1, x10, x23, lt
000000000048d5cc	csel	x2, x11, x8, lt
000000000048d5d0	mov	x0, x19
000000000048d5d4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000048d5d8	adrp	x1, 1181 ; 0x92a000
000000000048d5dc	add	x1, x1, #0x5c4 ; literal pool for: "Polymer: "
000000000048d5e0	mov	w2, #0x9
000000000048d5e4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000048d5e8	mov	x8, x20
000000000048d5ec	ldr	x9, [x8, #0x8]!
000000000048d5f0	ldrb	w10, [x8, #0x17]
000000000048d5f4	sxtb	w11, w10
000000000048d5f8	ldr	x12, [x8, #0x8]
000000000048d5fc	cmp	w11, #0x0
000000000048d600	csel	x1, x9, x8, lt
000000000048d604	csel	x2, x12, x10, lt
000000000048d608	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000048d60c	tbnz	w22, #0x0, 0x48d6a4
000000000048d610	ldrb	w8, [sp, #0x1f]
000000000048d614	sxtb	w9, w8
000000000048d618	ldp	x10, x11, [sp, #0x8]
000000000048d61c	cmp	w9, #0x0
000000000048d620	add	x9, sp, #0x8
000000000048d624	csel	x1, x10, x9, lt
000000000048d628	csel	x2, x11, x8, lt
000000000048d62c	mov	x0, x19
000000000048d630	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000048d634	adrp	x1, 1163 ; 0x918000
000000000048d638	add	x1, x1, #0xff8 ; literal pool for: "\n"
000000000048d63c	mov	w2, #0x1
000000000048d640	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000048d644	ldrb	w8, [sp, #0x1f]
000000000048d648	sxtb	w9, w8
000000000048d64c	ldp	x10, x11, [sp, #0x8]
000000000048d650	cmp	w9, #0x0
000000000048d654	add	x9, sp, #0x8
000000000048d658	csel	x1, x10, x9, lt
000000000048d65c	csel	x2, x11, x8, lt
000000000048d660	mov	x0, x19
000000000048d664	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000048d668	adrp	x1, 1181 ; 0x92a000
000000000048d66c	add	x1, x1, #0x5ce ; literal pool for: "Polymer Type: "
000000000048d670	mov	w2, #0xe
000000000048d674	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000048d678	ldr	w1, [x20, #0xb8]
000000000048d67c	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000048d680	adrp	x1, 1163 ; 0x918000
000000000048d684	add	x1, x1, #0xff8 ; literal pool for: "\n"
000000000048d688	mov	w2, #0x1
000000000048d68c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000048d690	add	x1, x21, #0x1
000000000048d694	mov	x0, x20
000000000048d698	mov	x2, x19
000000000048d69c	mov	w3, #0x0
000000000048d6a0	bl	__ZNK8cceGraph4DumpEmRNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEb
000000000048d6a4	ldrsb	w8, [sp, #0x1f]
000000000048d6a8	tbz	w8, #0x1f, 0x48d6b4
000000000048d6ac	ldr	x0, [sp, #0x8]
000000000048d6b0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000048d6b4	ldp	x29, x30, [sp, #0x50]
000000000048d6b8	ldp	x20, x19, [sp, #0x40]
000000000048d6bc	ldp	x22, x21, [sp, #0x30]
000000000048d6c0	ldp	x24, x23, [sp, #0x20]
000000000048d6c4	add	sp, sp, #0x60
000000000048d6c8	ret
000000000048d6cc	mov	x19, x0
000000000048d6d0	ldrsb	w8, [sp, #0x1f]
000000000048d6d4	tbz	w8, #0x1f, 0x48d6e0
000000000048d6d8	ldr	x0, [sp, #0x8]
000000000048d6dc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000048d6e0	mov	x0, x19
000000000048d6e4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccePolymer::FindNodePtr(unsigned long) const`

- **符号原名**：`__ZNK10ccePolymer11FindNodePtrEm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
000000000048d6e8	sub	sp, sp, #0x100
000000000048d6ec	stp	x20, x19, [sp, #0xe0]
000000000048d6f0	stp	x29, x30, [sp, #0xf0]
000000000048d6f4	add	x29, sp, #0xf0
000000000048d6f8	mov	x19, x1
000000000048d6fc	mov	x1, x0
000000000048d700	mov	x0, sp
000000000048d704	mov	w2, #0x0
000000000048d708	mov	w3, #0x0
000000000048d70c	bl	__ZN27ccePolymerMonomerEnumeratorC1ERK10ccePolymerNS_19ccePMEAmbiguityTypeENS_27ccePMERepeatCountExpandTypeE
000000000048d710	mov	x0, sp
000000000048d714	sub	x1, x29, #0x18
000000000048d718	sub	x2, x29, #0x20
000000000048d71c	sub	x3, x29, #0x28
000000000048d720	sub	x4, x29, #0x30
000000000048d724	bl	__ZN27ccePolymerMonomerEnumerator4NextERmRP10cceMonomerS3_S0_
000000000048d728	ldur	x8, [x29, #-0x18]
000000000048d72c	cmp	w0, #0x1
000000000048d730	b.eq	0x48d73c
000000000048d734	cmp	x8, x19
000000000048d738	b.lo	0x48d710
000000000048d73c	ldur	x9, [x29, #-0x20]
000000000048d740	cmp	x8, x19
000000000048d744	csel	x19, x9, xzr, eq
000000000048d748	mov	x0, sp
000000000048d74c	bl	__ZN27ccePolymerMonomerEnumeratorD1Ev
000000000048d750	mov	x0, x19
000000000048d754	ldp	x29, x30, [sp, #0xf0]
000000000048d758	ldp	x20, x19, [sp, #0xe0]
000000000048d75c	add	sp, sp, #0x100
000000000048d760	ret
000000000048d764	mov	x19, x0
000000000048d768	mov	x0, sp
000000000048d76c	bl	__ZN27ccePolymerMonomerEnumeratorD1Ev
000000000048d770	mov	x0, x19
000000000048d774	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccePolymer::FindNodePtr(unsigned long)`

- **符号原名**：`__ZN10ccePolymer11FindNodePtrEm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
000000000048d778	sub	sp, sp, #0x100
000000000048d77c	stp	x20, x19, [sp, #0xe0]
000000000048d780	stp	x29, x30, [sp, #0xf0]
000000000048d784	add	x29, sp, #0xf0
000000000048d788	mov	x19, x1
000000000048d78c	mov	x1, x0
000000000048d790	mov	x0, sp
000000000048d794	mov	w2, #0x0
000000000048d798	mov	w3, #0x0
000000000048d79c	bl	__ZN27ccePolymerMonomerEnumeratorC1ERK10ccePolymerNS_19ccePMEAmbiguityTypeENS_27ccePMERepeatCountExpandTypeE
000000000048d7a0	mov	x0, sp
000000000048d7a4	sub	x1, x29, #0x18
000000000048d7a8	sub	x2, x29, #0x20
000000000048d7ac	sub	x3, x29, #0x28
000000000048d7b0	sub	x4, x29, #0x30
000000000048d7b4	bl	__ZN27ccePolymerMonomerEnumerator4NextERmRP10cceMonomerS3_S0_
000000000048d7b8	ldur	x8, [x29, #-0x18]
000000000048d7bc	cmp	w0, #0x1
000000000048d7c0	b.eq	0x48d7cc
000000000048d7c4	cmp	x8, x19
000000000048d7c8	b.lo	0x48d7a0
000000000048d7cc	ldur	x9, [x29, #-0x20]
000000000048d7d0	cmp	x8, x19
000000000048d7d4	csel	x19, x9, xzr, eq
000000000048d7d8	mov	x0, sp
000000000048d7dc	bl	__ZN27ccePolymerMonomerEnumeratorD1Ev
000000000048d7e0	mov	x0, x19
000000000048d7e4	ldp	x29, x30, [sp, #0xf0]
000000000048d7e8	ldp	x20, x19, [sp, #0xe0]
000000000048d7ec	add	sp, sp, #0x100
000000000048d7f0	ret
000000000048d7f4	mov	x19, x0
000000000048d7f8	mov	x0, sp
000000000048d7fc	bl	__ZN27ccePolymerMonomerEnumeratorD1Ev
000000000048d800	mov	x0, x19
000000000048d804	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccePolymer::GenerateHELMString(std::__1::basic_ostringstream<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const`

- **符号原名**：`__ZNK10ccePolymer18GenerateHELMStringERNSt3__119basic_ostringstreamIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
000000000048d92c	sub	sp, sp, #0x30
000000000048d930	stp	x20, x19, [sp, #0x10]
000000000048d934	stp	x29, x30, [sp, #0x20]
000000000048d938	add	x29, sp, #0x20
000000000048d93c	mov	x19, x1
000000000048d940	ldr	w8, [x0, #0xb8]
000000000048d944	sub	w9, w8, #0x4
000000000048d948	extr	w8, w8, w9, #0x2
000000000048d94c	cmp	w8, #0x2
000000000048d950	b.lo	0x48d998
000000000048d954	cmp	w8, #0x3
000000000048d958	ccmp	w8, #0x7, #0x4, ne
000000000048d95c	b.ne	0x48d988
000000000048d960	str	xzr, [sp, #0x8]
000000000048d964	ldr	x0, [x0, #0x68]
000000000048d968	ldr	x8, [x0]
000000000048d96c	ldr	x8, [x8, #0x20]
000000000048d970	add	x1, sp, #0x8
000000000048d974	blr	x8
000000000048d978	ldr	x8, [x0]
000000000048d97c	ldr	x8, [x8, #0x28]
000000000048d980	mov	x1, x19
000000000048d984	blr	x8
000000000048d988	ldp	x29, x30, [sp, #0x20]
000000000048d98c	ldp	x20, x19, [sp, #0x10]
000000000048d990	add	sp, sp, #0x30
000000000048d994	ret
000000000048d998	mov	x1, x19
000000000048d99c	ldp	x29, x30, [sp, #0x20]
000000000048d9a0	ldp	x20, x19, [sp, #0x10]
000000000048d9a4	add	sp, sp, #0x30
000000000048d9a8	b	__ZNK8cceGroup18GenerateHELMStringERNSt3__119basic_ostringstreamIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
```

### `ccePolymer::FindNode(unsigned long) const`

- **符号原名**：`__ZNK10ccePolymer8FindNodeEm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
000000000048d808	stp	x20, x19, [sp, #-0x20]!
000000000048d80c	stp	x29, x30, [sp, #0x10]
000000000048d810	add	x29, sp, #0x10
000000000048d814	ldr	x8, [x0]
000000000048d818	ldr	x8, [x8, #0x68]
000000000048d81c	blr	x8
000000000048d820	cbz	x0, 0x48d830
000000000048d824	ldp	x29, x30, [sp, #0x10]
000000000048d828	ldp	x20, x19, [sp], #0x20
000000000048d82c	ret
000000000048d830	mov	w0, #0x10
000000000048d834	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000048d838	mov	x19, x0
000000000048d83c	adrp	x1, 1181 ; 0x92a000
000000000048d840	add	x1, x1, #0x5dd ; literal pool for: "Cannot get the instance"
000000000048d844	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
000000000048d848	adrp	x1, 1303 ; 0x9a4000
000000000048d84c	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
000000000048d850	adrp	x2, 1303 ; 0x9a4000
000000000048d854	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
000000000048d858	mov	x0, x19
000000000048d85c	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000048d860	mov	x20, x0
000000000048d864	mov	x0, x19
000000000048d868	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000048d86c	mov	x0, x20
000000000048d870	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccePolymer::FindNode(unsigned long)`

- **符号原名**：`__ZN10ccePolymer8FindNodeEm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
000000000048d874	stp	x20, x19, [sp, #-0x20]!
000000000048d878	stp	x29, x30, [sp, #0x10]
000000000048d87c	add	x29, sp, #0x10
000000000048d880	ldr	x8, [x0]
000000000048d884	ldr	x8, [x8, #0x70]
000000000048d888	blr	x8
000000000048d88c	cbz	x0, 0x48d89c
000000000048d890	ldp	x29, x30, [sp, #0x10]
000000000048d894	ldp	x20, x19, [sp], #0x20
000000000048d898	ret
000000000048d89c	mov	w0, #0x10
000000000048d8a0	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000048d8a4	mov	x19, x0
000000000048d8a8	adrp	x1, 1181 ; 0x92a000
000000000048d8ac	add	x1, x1, #0x5dd ; literal pool for: "Cannot get the instance"
000000000048d8b0	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
000000000048d8b4	adrp	x1, 1303 ; 0x9a4000
000000000048d8b8	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
000000000048d8bc	adrp	x2, 1303 ; 0x9a4000
000000000048d8c0	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
000000000048d8c4	mov	x0, x19
000000000048d8c8	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000048d8cc	mov	x20, x0
000000000048d8d0	mov	x0, x19
000000000048d8d4	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000048d8d8	mov	x0, x20
000000000048d8dc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccePolymer::GenerateHELMStringForCHEMAndBLOB(std::__1::basic_ostringstream<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const`

- **符号原名**：`__ZNK10ccePolymer32GenerateHELMStringForCHEMAndBLOBERNSt3__119basic_ostringstreamIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
000000000048d8e0	sub	sp, sp, #0x30
000000000048d8e4	stp	x20, x19, [sp, #0x10]
000000000048d8e8	stp	x29, x30, [sp, #0x20]
000000000048d8ec	add	x29, sp, #0x20
000000000048d8f0	mov	x19, x1
000000000048d8f4	str	xzr, [sp, #0x8]
000000000048d8f8	ldr	x0, [x0, #0x68]
000000000048d8fc	ldr	x8, [x0]
000000000048d900	ldr	x8, [x8, #0x20]
000000000048d904	add	x1, sp, #0x8
000000000048d908	blr	x8
000000000048d90c	ldr	x8, [x0]
000000000048d910	ldr	x8, [x8, #0x28]
000000000048d914	mov	x1, x19
000000000048d918	blr	x8
000000000048d91c	ldp	x29, x30, [sp, #0x20]
000000000048d920	ldp	x20, x19, [sp, #0x10]
000000000048d924	add	sp, sp, #0x30
000000000048d928	ret
```

### `ccePolymer::~ccePolymer()`

- **符号原名**：`__ZN10ccePolymerD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
000000000048e13c	stp	x20, x19, [sp, #-0x20]!
000000000048e140	stp	x29, x30, [sp, #0x10]
000000000048e144	add	x29, sp, #0x10
000000000048e148	mov	x19, x0
000000000048e14c	adrp	x8, 1351 ; 0x9d5000
000000000048e150	add	x8, x8, #0xcc8
000000000048e154	add	x8, x8, #0x10
000000000048e158	str	x8, [x0]
000000000048e15c	adrp	x8, 1329 ; 0x9bf000
000000000048e160	add	x8, x8, #0x8f8
000000000048e164	add	x8, x8, #0x10
000000000048e168	str	x8, [x0, #0x98]
000000000048e16c	add	x0, x0, #0xa0
000000000048e170	bl	__ZN5boost20ptr_container_detail24reversible_ptr_containerINS0_15sequence_configI7cceEdgeNSt3__16vectorIPvNS4_9allocatorIS6_EEEEEENS_20heap_clone_allocatorEED2Ev
000000000048e174	mov	x0, x19
000000000048e178	bl	__ZN8cceGroupD2Ev
000000000048e17c	ldp	x29, x30, [sp, #0x10]
000000000048e180	ldp	x20, x19, [sp], #0x20
000000000048e184	b	0x889280 ; symbol stub for: __ZdlPv
```

### `ccePolymer::~ccePolymer()`

- **符号原名**：`__ZN10ccePolymerD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
000000000048e0f4	stp	x20, x19, [sp, #-0x20]!
000000000048e0f8	stp	x29, x30, [sp, #0x10]
000000000048e0fc	add	x29, sp, #0x10
000000000048e100	mov	x19, x0
000000000048e104	adrp	x8, 1351 ; 0x9d5000
000000000048e108	add	x8, x8, #0xcc8
000000000048e10c	add	x8, x8, #0x10
000000000048e110	str	x8, [x0]
000000000048e114	adrp	x8, 1329 ; 0x9bf000
000000000048e118	add	x8, x8, #0x8f8
000000000048e11c	add	x8, x8, #0x10
000000000048e120	str	x8, [x0, #0x98]
000000000048e124	add	x0, x0, #0xa0
000000000048e128	bl	__ZN5boost20ptr_container_detail24reversible_ptr_containerINS0_15sequence_configI7cceEdgeNSt3__16vectorIPvNS4_9allocatorIS6_EEEEEENS_20heap_clone_allocatorEED2Ev
000000000048e12c	mov	x0, x19
000000000048e130	ldp	x29, x30, [sp, #0x10]
000000000048e134	ldp	x20, x19, [sp], #0x20
000000000048e138	b	__ZN8cceGroupD2Ev
```

### `ccePolymer::GetInlineMonomerPrefix(ccePolymerType)`

- **符号原名**：`__ZN10ccePolymer22GetInlineMonomerPrefixE14ccePolymerType`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
000000000048d550	adrp	x9, 1181 ; 0x92a000
000000000048d554	add	x9, x9, #0x5be ; literal pool for: "CHEM#"
000000000048d558	adrp	x10, 1181 ; 0x92a000
000000000048d55c	add	x10, x10, #0x5ba ; literal pool for: "NA#"
000000000048d560	cmp	w0, #0x8
000000000048d564	csel	x9, x10, x9, eq
000000000048d568	adrp	x10, 1181 ; 0x92a000
000000000048d56c	add	x10, x10, #0x5b6 ; literal pool for: "AA#"
000000000048d570	cmp	w0, #0x4
000000000048d574	csel	x1, x10, x9, eq
000000000048d578	mov	x0, x8
000000000048d57c	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
```

### `ccePolymer::GenerateFASTAString(std::__1::basic_ostringstream<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const`

- **符号原名**：`__ZNK10ccePolymer19GenerateFASTAStringERNSt3__119basic_ostringstreamIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：6 行

```asm
000000000048d9ac	ldr	w8, [x0, #0xb8]
000000000048d9b0	cmp	w8, #0x8
000000000048d9b4	ccmp	w8, #0x4, #0x4, ne
000000000048d9b8	b.ne	0x48d9c0
000000000048d9bc	b	__ZNK8cceGroup19GenerateFASTAStringERNSt3__119basic_ostringstreamIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000048d9c0	ret
```


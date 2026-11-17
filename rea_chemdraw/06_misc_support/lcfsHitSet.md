# 类反汇编规范：`lcfsHitSet`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `lcfsHitSet::toString() const` | 799 | Complex |
| `lcfsHitSet::AddHit(lcfsHit*)` | 84 | Complex |
| `lcfsHitSet::lcfsHitSet(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 21 | Medium |
| `lcfsHitSet::lcfsHitSet(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `lcfsHitSet::toString() const`

- **符号原名**：`__ZNK10lcfsHitSet8toStringEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：799 行

```asm
00000000000c7704	stp	x28, x27, [sp, #-0x60]!
00000000000c7708	stp	x26, x25, [sp, #0x10]
00000000000c770c	stp	x24, x23, [sp, #0x20]
00000000000c7710	stp	x22, x21, [sp, #0x30]
00000000000c7714	stp	x20, x19, [sp, #0x40]
00000000000c7718	stp	x29, x30, [sp, #0x50]
00000000000c771c	add	x29, sp, #0x50
00000000000c7720	sub	sp, sp, #0x2d0
00000000000c7724	mov	x22, x8
00000000000c7728	ldp	x20, x19, [x0]
00000000000c772c	str	x0, [sp, #0x18]
00000000000c7730	add	x0, sp, #0x1c0
00000000000c7734	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000000c7738	stp	xzr, xzr, [sp, #0x1a0]
00000000000c773c	str	xzr, [sp, #0x1b0]
00000000000c7740	mov	w0, #0x20
00000000000c7744	bl	0x889298 ; symbol stub for: __Znwm
00000000000c7748	mov	x21, x0
00000000000c774c	mov	w0, #0x60
00000000000c7750	bl	0x889298 ; symbol stub for: __Znwm
00000000000c7754	str	x0, [x21, #0x8]
00000000000c7758	mov	x8, x0
00000000000c775c	str	xzr, [x8, #0x38]!
00000000000c7760	stp	x8, x8, [x0, #0x40]
00000000000c7764	add	x8, x0, #0x50
00000000000c7768	stp	x8, x8, [x0, #0x50]
00000000000c776c	str	xzr, [x21, #0x18]
00000000000c7770	str	x21, [sp, #0x1b8]
00000000000c7774	adrp	x24, 2321 ; 0x9d8000
00000000000c7778	add	x24, x24, #0x750
00000000000c777c	adrp	x23, 2321 ; 0x9d8000
00000000000c7780	add	x23, x23, #0x6c8
00000000000c7784	cmp	x19, x20
00000000000c7788	b.eq	0xc8090
00000000000c778c	adrp	x1, 2130 ; 0x919000
00000000000c7790	add	x1, x1, #0x158 ; literal pool for: "cfxml.<xmlattr>.version"
00000000000c7794	add	x21, sp, #0x60
00000000000c7798	add	x0, sp, #0x60
00000000000c779c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000c77a0	mov	w8, #0x2e
00000000000c77a4	strb	w8, [sp, #0x78]
00000000000c77a8	ldrsb	w8, [sp, #0x77]
00000000000c77ac	ldr	x9, [sp, #0x60]
00000000000c77b0	cmp	w8, #0x0
00000000000c77b4	csel	x8, x9, x21, lt
00000000000c77b8	str	x8, [sp, #0x80]
00000000000c77bc	add	x0, sp, #0x188
00000000000c77c0	bl	0x88913c ; symbol stub for: __ZNSt3__16localeC1Ev
00000000000c77c4	add	x0, sp, #0x38
00000000000c77c8	add	x1, sp, #0x188
00000000000c77cc	bl	0x889130 ; symbol stub for: __ZNSt3__16localeC1ERKS0_
00000000000c77d0	adrp	x2, 2130 ; 0x919000
00000000000c77d4	add	x2, x2, #0x170 ; literal pool for: "9.0.1"
00000000000c77d8	add	x0, sp, #0x1a0
00000000000c77dc	add	x1, sp, #0x60
00000000000c77e0	add	x3, sp, #0x38
00000000000c77e4	bl	__ZN5boost13property_tree11basic_ptreeINSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEES8_NS2_4lessIS8_EEE3addIA6_cNS0_17stream_translatorIcS5_S7_SD_EEEERSB_RKNS0_11string_pathIS8_NS0_13id_translatorIS8_EEEERKT_T0_
00000000000c77e8	add	x0, sp, #0x38
00000000000c77ec	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000000c77f0	add	x0, sp, #0x188
00000000000c77f4	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000000c77f8	ldrsb	w8, [sp, #0x77]
00000000000c77fc	tbz	w8, #0x1f, 0xc7808
00000000000c7800	ldr	x0, [sp, #0x60]
00000000000c7804	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000c7808	adrp	x1, 2130 ; 0x919000
00000000000c780c	add	x1, x1, #0xf1 ; literal pool for: "cfxml.recordset"
00000000000c7810	add	x21, sp, #0x60
00000000000c7814	add	x0, sp, #0x60
00000000000c7818	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000c781c	mov	w8, #0x2e
00000000000c7820	strb	w8, [sp, #0x78]
00000000000c7824	ldrsb	w8, [sp, #0x77]
00000000000c7828	ldr	x9, [sp, #0x60]
00000000000c782c	cmp	w8, #0x0
00000000000c7830	csel	x8, x9, x21, lt
00000000000c7834	str	x8, [sp, #0x80]
00000000000c7838	add	x0, sp, #0x188
00000000000c783c	bl	0x88913c ; symbol stub for: __ZNSt3__16localeC1Ev
00000000000c7840	add	x0, sp, #0x38
00000000000c7844	add	x1, sp, #0x188
00000000000c7848	bl	0x889130 ; symbol stub for: __ZNSt3__16localeC1ERKS0_
00000000000c784c	adrp	x2, 2126 ; 0x915000
00000000000c7850	add	x2, x2, #0x2f9 ; literal pool for: ""
00000000000c7854	add	x0, sp, #0x1a0
00000000000c7858	add	x1, sp, #0x60
00000000000c785c	add	x3, sp, #0x38
00000000000c7860	bl	__ZN5boost13property_tree11basic_ptreeINSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEES8_NS2_4lessIS8_EEE3addIA1_cNS0_17stream_translatorIcS5_S7_SD_EEEERSB_RKNS0_11string_pathIS8_NS0_13id_translatorIS8_EEEERKT_T0_
00000000000c7864	str	x0, [sp, #0x20]
00000000000c7868	add	x0, sp, #0x38
00000000000c786c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000000c7870	add	x0, sp, #0x188
00000000000c7874	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000000c7878	ldrsb	w8, [sp, #0x77]
00000000000c787c	tbz	w8, #0x1f, 0xc7888
00000000000c7880	ldr	x0, [sp, #0x60]
00000000000c7884	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000c7888	adrp	x1, 2130 ; 0x919000
00000000000c788c	add	x1, x1, #0x1f2 ; literal pool for: "<xmlattr>.table"
00000000000c7890	add	x21, sp, #0x60
00000000000c7894	add	x0, sp, #0x60
00000000000c7898	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000c789c	mov	w8, #0x2e
00000000000c78a0	strb	w8, [sp, #0x78]
00000000000c78a4	ldrsb	w8, [sp, #0x77]
00000000000c78a8	ldr	x9, [sp, #0x60]
00000000000c78ac	cmp	w8, #0x0
00000000000c78b0	csel	x8, x9, x21, lt
00000000000c78b4	str	x8, [sp, #0x80]
00000000000c78b8	add	x0, sp, #0x188
00000000000c78bc	bl	0x88913c ; symbol stub for: __ZNSt3__16localeC1Ev
00000000000c78c0	add	x0, sp, #0x38
00000000000c78c4	add	x1, sp, #0x188
00000000000c78c8	bl	0x889130 ; symbol stub for: __ZNSt3__16localeC1ERKS0_
00000000000c78cc	adrp	x2, 2130 ; 0x919000
00000000000c78d0	add	x2, x2, #0x1a9 ; literal pool for: "MolTable"
00000000000c78d4	add	x1, sp, #0x60
00000000000c78d8	add	x3, sp, #0x38
00000000000c78dc	ldr	x0, [sp, #0x20]
00000000000c78e0	bl	__ZN5boost13property_tree11basic_ptreeINSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEES8_NS2_4lessIS8_EEE3putIA9_cNS0_17stream_translatorIcS5_S7_SD_EEEERSB_RKNS0_11string_pathIS8_NS0_13id_translatorIS8_EEEERKT_T0_
00000000000c78e4	add	x0, sp, #0x38
00000000000c78e8	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000000c78ec	add	x0, sp, #0x188
00000000000c78f0	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000000c78f4	ldrsb	w8, [sp, #0x77]
00000000000c78f8	tbz	w8, #0x1f, 0xc7904
00000000000c78fc	ldr	x0, [sp, #0x60]
00000000000c7900	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000c7904	adrp	x1, 2130 ; 0x919000
00000000000c7908	add	x1, x1, #0x1b9 ; literal pool for: "<xmlattr>.type"
00000000000c790c	add	x21, sp, #0x60
00000000000c7910	add	x0, sp, #0x60
00000000000c7914	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000c7918	mov	w8, #0x2e
00000000000c791c	strb	w8, [sp, #0x78]
00000000000c7920	ldrsb	w8, [sp, #0x77]
00000000000c7924	ldr	x9, [sp, #0x60]
00000000000c7928	cmp	w8, #0x0
00000000000c792c	csel	x8, x9, x21, lt
00000000000c7930	str	x8, [sp, #0x80]
00000000000c7934	add	x0, sp, #0x188
00000000000c7938	bl	0x88913c ; symbol stub for: __ZNSt3__16localeC1Ev
00000000000c793c	add	x0, sp, #0x38
00000000000c7940	add	x1, sp, #0x188
00000000000c7944	bl	0x889130 ; symbol stub for: __ZNSt3__16localeC1ERKS0_
00000000000c7948	adrp	x2, 2130 ; 0x919000
00000000000c794c	add	x2, x2, #0x113 ; literal pool for: "Structure"
00000000000c7950	add	x1, sp, #0x60
00000000000c7954	add	x3, sp, #0x38
00000000000c7958	ldr	x0, [sp, #0x20]
00000000000c795c	bl	__ZN5boost13property_tree11basic_ptreeINSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEES8_NS2_4lessIS8_EEE3putIA10_cNS0_17stream_translatorIcS5_S7_SD_EEEERSB_RKNS0_11string_pathIS8_NS0_13id_translatorIS8_EEEERKT_T0_
00000000000c7960	str	x22, [sp]
00000000000c7964	sub	x8, x19, x20
00000000000c7968	asr	x19, x8, #4
00000000000c796c	add	x0, sp, #0x38
00000000000c7970	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000000c7974	add	x0, sp, #0x188
00000000000c7978	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000000c797c	ldrsb	w8, [sp, #0x77]
00000000000c7980	tbz	w8, #0x1f, 0xc798c
00000000000c7984	ldr	x0, [sp, #0x60]
00000000000c7988	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000c798c	mov	x20, #0x0
00000000000c7990	add	x21, sp, #0x60
00000000000c7994	add	x10, x21, #0x8
00000000000c7998	add	x8, sp, #0x1c0
00000000000c799c	add	x9, x8, #0x8
00000000000c79a0	add	x8, x8, #0x48
00000000000c79a4	stp	x8, x9, [sp, #0x28]
00000000000c79a8	cmp	x19, #0x1
00000000000c79ac	csinc	x8, x19, xzr, hi
00000000000c79b0	stp	x8, x10, [sp, #0x8]
00000000000c79b4	mov	w22, #0x2e
00000000000c79b8	adrp	x27, 2130 ; 0x919000
00000000000c79bc	add	x27, x27, #0x108 ; literal pool for: "field"
00000000000c79c0	adrp	x28, 2130 ; 0x919000
00000000000c79c4	add	x28, x28, #0x19a ; literal pool for: "<xmlattr>.name"
00000000000c79c8	ldr	x8, [sp, #0x18]
00000000000c79cc	ldr	x8, [x8]
00000000000c79d0	lsl	x9, x20, #4
00000000000c79d4	ldr	x19, [x8, x9]
00000000000c79d8	ldp	x26, x8, [x19]
00000000000c79dc	stp	x26, x8, [sp, #0x60]
00000000000c79e0	cbz	x8, 0xc79f0
00000000000c79e4	add	x8, x8, #0x8
00000000000c79e8	mov	w9, #0x1
00000000000c79ec	ldadd	w9, w8, [x8]
00000000000c79f0	ldr	x0, [sp, #0x10]
00000000000c79f4	bl	__ZN5boost6detail12shared_countD2Ev
00000000000c79f8	ldr	x24, [x19, #0x10]
00000000000c79fc	ldr	x0, [x26]
00000000000c7a00	add	x8, sp, #0x188
00000000000c7a04	mov	w1, #0x1
00000000000c7a08	bl	__ZN12lmsMstSearch10WriteCDXMLEPK20ccMoleculeOrReactionb
00000000000c7a0c	add	x0, sp, #0x60
00000000000c7a10	adrp	x1, 2130 ; 0x919000
00000000000c7a14	add	x1, x1, #0x101 ; literal pool for: "record"
00000000000c7a18	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000c7a1c	strb	w22, [sp, #0x78]
00000000000c7a20	ldrsb	w8, [sp, #0x77]
00000000000c7a24	ldr	x9, [sp, #0x60]
00000000000c7a28	cmp	w8, #0x0
00000000000c7a2c	csel	x8, x9, x21, lt
00000000000c7a30	str	x8, [sp, #0x80]
00000000000c7a34	add	x0, sp, #0x168
00000000000c7a38	bl	0x88913c ; symbol stub for: __ZNSt3__16localeC1Ev
00000000000c7a3c	add	x0, sp, #0x38
00000000000c7a40	add	x1, sp, #0x168
00000000000c7a44	bl	0x889130 ; symbol stub for: __ZNSt3__16localeC1ERKS0_
00000000000c7a48	add	x1, sp, #0x60
00000000000c7a4c	add	x3, sp, #0x38
00000000000c7a50	ldr	x0, [sp, #0x20]
00000000000c7a54	adrp	x2, 2126 ; 0x915000
00000000000c7a58	add	x2, x2, #0x2f9 ; literal pool for: ""
00000000000c7a5c	bl	__ZN5boost13property_tree11basic_ptreeINSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEES8_NS2_4lessIS8_EEE3addIA1_cNS0_17stream_translatorIcS5_S7_SD_EEEERSB_RKNS0_11string_pathIS8_NS0_13id_translatorIS8_EEEERKT_T0_
00000000000c7a60	mov	x19, x0
00000000000c7a64	add	x0, sp, #0x38
00000000000c7a68	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000000c7a6c	add	x0, sp, #0x168
00000000000c7a70	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000000c7a74	ldrsb	w8, [sp, #0x77]
00000000000c7a78	tbz	w8, #0x1f, 0xc7a84
00000000000c7a7c	ldr	x0, [sp, #0x60]
00000000000c7a80	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000c7a84	add	x0, sp, #0x60
00000000000c7a88	mov	x1, x27
00000000000c7a8c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000c7a90	strb	w22, [sp, #0x78]
00000000000c7a94	ldrsb	w8, [sp, #0x77]
00000000000c7a98	ldr	x9, [sp, #0x60]
00000000000c7a9c	cmp	w8, #0x0
00000000000c7aa0	csel	x8, x9, x21, lt
00000000000c7aa4	str	x8, [sp, #0x80]
00000000000c7aa8	stp	xzr, xzr, [sp, #0x38]
00000000000c7aac	str	xzr, [sp, #0x48]
00000000000c7ab0	mov	w0, #0x20
00000000000c7ab4	bl	0x889298 ; symbol stub for: __Znwm
00000000000c7ab8	mov	x25, x0
00000000000c7abc	mov	w0, #0x60
00000000000c7ac0	bl	0x889298 ; symbol stub for: __Znwm
00000000000c7ac4	str	x0, [x25, #0x8]
00000000000c7ac8	mov	x8, x0
00000000000c7acc	str	xzr, [x8, #0x38]!
00000000000c7ad0	stp	x8, x8, [x0, #0x40]
00000000000c7ad4	add	x8, x0, #0x50
00000000000c7ad8	stp	x8, x8, [x0, #0x50]
00000000000c7adc	str	xzr, [x25, #0x18]
00000000000c7ae0	str	x25, [sp, #0x50]
00000000000c7ae4	add	x1, sp, #0x60
00000000000c7ae8	add	x2, sp, #0x38
; ... (truncated 549 instructions)
```

### `lcfsHitSet::AddHit(lcfsHit*)`

- **符号原名**：`__ZN10lcfsHitSet6AddHitEP7lcfsHit`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：84 行

```asm
00000000000cc778	sub	sp, sp, #0x60
00000000000cc77c	stp	x20, x19, [sp, #0x40]
00000000000cc780	stp	x29, x30, [sp, #0x50]
00000000000cc784	add	x29, sp, #0x50
00000000000cc788	mov	x19, x0
00000000000cc78c	add	x0, sp, #0x8
00000000000cc790	bl	__ZN5boost10shared_ptrI7lcfsHitEC2IS1_EEPT_
00000000000cc794	mov	x0, x19
00000000000cc798	ldr	x8, [x0, #0x10]!
00000000000cc79c	ldur	x9, [x0, #-0x8]
00000000000cc7a0	cmp	x9, x8
00000000000cc7a4	b.hs	0xcc7c8
00000000000cc7a8	ldr	x8, [sp, #0x8]
00000000000cc7ac	str	x8, [x9]
00000000000cc7b0	ldr	x8, [sp, #0x10]
00000000000cc7b4	str	x8, [x9, #0x8]
00000000000cc7b8	stp	xzr, xzr, [sp, #0x8]
00000000000cc7bc	add	x8, x9, #0x10
00000000000cc7c0	str	x8, [x19, #0x8]
00000000000cc7c4	b	0xcc888
00000000000cc7c8	ldr	x10, [x19]
00000000000cc7cc	sub	x9, x9, x10
00000000000cc7d0	asr	x20, x9, #4
00000000000cc7d4	add	x9, x20, #0x1
00000000000cc7d8	lsr	x11, x9, #60
00000000000cc7dc	cbnz	x11, 0xcc8a4
00000000000cc7e0	mov	x11, #0x7ffffffffffffff0
00000000000cc7e4	sub	x8, x8, x10
00000000000cc7e8	asr	x10, x8, #3
00000000000cc7ec	cmp	x10, x9
00000000000cc7f0	csel	x9, x10, x9, hi
00000000000cc7f4	cmp	x8, x11
00000000000cc7f8	mov	x8, #0xfffffffffffffff
00000000000cc7fc	csel	x1, x9, x8, lo
00000000000cc800	str	x0, [sp, #0x38]
00000000000cc804	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIN5boost10shared_ptrI7lcfsHitEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS9_m
00000000000cc808	add	x8, x0, x20, lsl #4
00000000000cc80c	add	x9, x0, x1, lsl #4
00000000000cc810	str	x9, [sp, #0x30]
00000000000cc814	ldr	x9, [sp, #0x8]
00000000000cc818	str	x9, [x8]
00000000000cc81c	ldr	x9, [sp, #0x10]
00000000000cc820	str	x9, [x8, #0x8]
00000000000cc824	stp	xzr, xzr, [sp, #0x8]
00000000000cc828	add	x10, x8, #0x10
00000000000cc82c	str	x10, [sp, #0x28]
00000000000cc830	ldp	x11, x9, [x19]
00000000000cc834	cmp	x9, x11
00000000000cc838	b.eq	0xcc864
00000000000cc83c	ldr	x10, [x9, #-0x10]!
00000000000cc840	str	x10, [x8, #-0x10]!
00000000000cc844	ldr	x10, [x9, #0x8]
00000000000cc848	str	x10, [x8, #0x8]
00000000000cc84c	stp	xzr, xzr, [x9]
00000000000cc850	cmp	x9, x11
00000000000cc854	b.ne	0xcc83c
00000000000cc858	ldp	x11, x9, [x19]
00000000000cc85c	ldr	x10, [sp, #0x28]
00000000000cc860	b	0xcc868
00000000000cc864	mov	x11, x9
00000000000cc868	stp	x8, x10, [x19]
00000000000cc86c	ldr	x8, [x19, #0x10]
00000000000cc870	ldr	x10, [sp, #0x30]
00000000000cc874	str	x10, [x19, #0x10]
00000000000cc878	stp	x9, x8, [sp, #0x28]
00000000000cc87c	stp	x11, x11, [sp, #0x18]
00000000000cc880	add	x0, sp, #0x18
00000000000cc884	bl	__ZNSt3__114__split_bufferIN5boost10shared_ptrI7lcfsHitEERNS_9allocatorIS4_EEED2Ev
00000000000cc888	add	x8, sp, #0x8
00000000000cc88c	add	x0, x8, #0x8
00000000000cc890	bl	__ZN5boost6detail12shared_countD2Ev
00000000000cc894	ldp	x29, x30, [sp, #0x50]
00000000000cc898	ldp	x20, x19, [sp, #0x40]
00000000000cc89c	add	sp, sp, #0x60
00000000000cc8a0	ret
00000000000cc8a4	mov	x0, x19
00000000000cc8a8	bl	__ZNKSt3__16vectorIN5boost10shared_ptrI7lcfsHitEENS_9allocatorIS4_EEE20__throw_length_errorB8ue170006Ev
00000000000cc8ac	brk	#0x1
00000000000cc8b0	mov	x19, x0
00000000000cc8b4	add	x8, sp, #0x8
00000000000cc8b8	add	x0, x8, #0x8
00000000000cc8bc	bl	__ZN5boost6detail12shared_countD2Ev
00000000000cc8c0	mov	x0, x19
00000000000cc8c4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `lcfsHitSet::lcfsHitSet(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN10lcfsHitSetC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
00000000000d0330	sub	sp, sp, #0x30
00000000000d0334	stp	x20, x19, [sp, #0x10]
00000000000d0338	stp	x29, x30, [sp, #0x20]
00000000000d033c	add	x29, sp, #0x20
00000000000d0340	mov	x19, x0
00000000000d0344	stp	xzr, xzr, [x0]
00000000000d0348	str	xzr, [x0, #0x10]
00000000000d034c	mov	x0, x1
00000000000d0350	mov	x1, x19
00000000000d0354	bl	__ZN10lcfsSearch15CFXML_to_hitsetERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEER10lcfsHitSet
00000000000d0358	mov	x0, x19
00000000000d035c	ldp	x29, x30, [sp, #0x20]
00000000000d0360	ldp	x20, x19, [sp, #0x10]
00000000000d0364	add	sp, sp, #0x30
00000000000d0368	ret
00000000000d036c	mov	x20, x0
00000000000d0370	str	x19, [sp, #0x8]
00000000000d0374	add	x0, sp, #0x8
00000000000d0378	bl	__ZNSt3__16vectorIN5boost10shared_ptrI7lcfsHitEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000000d037c	mov	x0, x20
00000000000d0380	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```


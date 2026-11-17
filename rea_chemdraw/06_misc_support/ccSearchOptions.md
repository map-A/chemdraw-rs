# 类反汇编规范：`ccSearchOptions`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase/CoreChemistry`
- **方法总数**：16

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccSearchOptions::ccSearchOptions(bool)` | 19 | Medium |
| `ccSearchOptions::ccSearchOptions(bool)` | 19 | Medium |
| `ccSearchOptions::IdentityMode(bool)` | 30 | Medium |
| `ccSearchOptions::ccSearchOptions(ccSearchOptions const&)` | 18 | Medium |
| `ccSearchOptions::operator=(ccSearchOptions const&)` | 9 | Medium |
| `ccSearchOptions::operator==(ccSearchOptions const&) const` | 53 | Complex |
| `ccSearchOptions::SetDefaults(bool, bool)` | 45 | Complex |
| `ccSearchOptions::Text(bool) const` | 839 | Complex |
| `ccSearchOptions::FromText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccErr**)` | 511 | Complex |
| `ccSearchOptions::Serialize(csBinaryStream&, ccErr**)` | 51 | Complex |
| `ccSearchOptions::MakeSane()` | 67 | Complex |
| `ccSearchOptions::GetOptionsForIdentity()` | 36 | Complex |
| `ccSearchOptions::IsTrue(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 89 | Complex |
| `ccSearchOptions::IsFalse(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 89 | Complex |
| `ccSearchOptions::GetSummaryString()` | 895 | Complex |
| `ccSearchOptions::FromSummaryString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1113 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccSearchOptions::FromSummaryString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN15ccSearchOptions17FromSummaryStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1113 行

```asm
00000000001e286c	stp	x28, x27, [sp, #-0x60]!
00000000001e2870	stp	x26, x25, [sp, #0x10]
00000000001e2874	stp	x24, x23, [sp, #0x20]
00000000001e2878	stp	x22, x21, [sp, #0x30]
00000000001e287c	stp	x20, x19, [sp, #0x40]
00000000001e2880	stp	x29, x30, [sp, #0x50]
00000000001e2884	add	x29, sp, #0x50
00000000001e2888	sub	sp, sp, #0x280
00000000001e288c	mov	x1, x0
00000000001e2890	str	x8, [sp]
00000000001e2894	mov	x27, #0x646e
00000000001e2898	movk	x27, #0x7453, lsl #16
00000000001e289c	movk	x27, #0x7265, lsl #32
00000000001e28a0	movk	x27, #0x6f65, lsl #48
00000000001e28a4	mov	x26, #0x6f44
00000000001e28a8	movk	x26, #0x6275, lsl #16
00000000001e28ac	movk	x26, #0x656c, lsl #32
00000000001e28b0	movk	x26, #0x6f42, lsl #48
00000000001e28b4	adrp	x2, 1850 ; 0x91c000
00000000001e28b8	add	x2, x2, #0x3d ; literal pool for: "\t"
00000000001e28bc	add	x0, sp, #0x1a0
00000000001e28c0	mov	w3, #0x0
00000000001e28c4	bl	__ZN2cs11csTokenizerC1ERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPKcj
00000000001e28c8	stp	xzr, xzr, [sp, #0x188]
00000000001e28cc	str	xzr, [sp, #0x198]
00000000001e28d0	add	x8, sp, #0x170
00000000001e28d4	add	x24, x8, #0x8
00000000001e28d8	stp	xzr, xzr, [sp, #0x178]
00000000001e28dc	stp	xzr, x24, [sp, #0x168]
00000000001e28e0	add	x8, sp, #0x158
00000000001e28e4	add	x25, x8, #0x8
00000000001e28e8	add	x23, sp, #0x38
00000000001e28ec	adrp	x20, 1843 ; 0x915000
00000000001e28f0	add	x20, x20, #0x6c1 ; literal pool for: " "
00000000001e28f4	stp	x25, xzr, [sp, #0x158]
00000000001e28f8	mov	w28, #0x6f
00000000001e28fc	mov	w19, #0x1
00000000001e2900	adrp	x21, 1986 ; 0x9a4000
00000000001e2904	ldr	x21, [x21, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000001e2908	add	x0, sp, #0x1a0
00000000001e290c	add	x1, sp, #0x188
00000000001e2910	mov	x2, #0x0
00000000001e2914	mov	x3, #0x0
00000000001e2918	bl	__ZN2cs11csTokenizer4NextERNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPcS9_
00000000001e291c	cbz	w0, 0x1e2b28
00000000001e2920	ldrb	w8, [sp, #0x19f]
00000000001e2924	sxtb	w9, w8
00000000001e2928	ldr	x10, [sp, #0x190]
00000000001e292c	cmp	w9, #0x0
00000000001e2930	csel	x8, x10, x8, lt
00000000001e2934	cbz	x8, 0x1e2908
00000000001e2938	add	x0, sp, #0x188
00000000001e293c	mov	w1, #0x3d
00000000001e2940	mov	x2, #0x0
00000000001e2944	bl	0x888b3c ; symbol stub for: __ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE4findEcm
00000000001e2948	cmn	x0, #0x1
00000000001e294c	b.eq	0x1e3694
00000000001e2950	mov	x22, x0
00000000001e2954	add	x0, sp, #0x38
00000000001e2958	add	x1, sp, #0x188
00000000001e295c	add	x4, sp, #0x50
00000000001e2960	mov	x2, #0x0
00000000001e2964	mov	x3, x22
00000000001e2968	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000001e296c	add	x0, sp, #0x38
00000000001e2970	mov	x1, x20
00000000001e2974	bl	__ZN2cs12str_trimLeftERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPKc
00000000001e2978	add	x0, sp, #0x38
00000000001e297c	mov	x1, x20
00000000001e2980	bl	__ZN2cs13str_trimRightERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPKc
00000000001e2984	add	x2, x22, #0x1
00000000001e2988	add	x0, sp, #0x20
00000000001e298c	add	x1, sp, #0x188
00000000001e2990	add	x4, sp, #0x50
00000000001e2994	mov	x3, #-0x1
00000000001e2998	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000001e299c	ldrb	w8, [sp, #0x4f]
00000000001e29a0	tbnz	w8, #0x7, 0x1e29f8
00000000001e29a4	cmp	w8, #0x10
00000000001e29a8	b.eq	0x1e2a60
00000000001e29ac	cmp	w8, #0x11
00000000001e29b0	b.ne	0x1e2a78
00000000001e29b4	ldp	x8, x9, [sp, #0x38]
00000000001e29b8	mov	x10, #0x6554
00000000001e29bc	movk	x10, #0x7274, lsl #16
00000000001e29c0	movk	x10, #0x6861, lsl #32
00000000001e29c4	movk	x10, #0x6465, lsl #48
00000000001e29c8	eor	x8, x8, x10
00000000001e29cc	mov	x10, #0x6172
00000000001e29d0	movk	x10, #0x536c, lsl #16
00000000001e29d4	movk	x10, #0x6574, lsl #32
00000000001e29d8	movk	x10, #0x6572, lsl #48
00000000001e29dc	eor	x9, x9, x10
00000000001e29e0	ldrb	w10, [sp, #0x48]
00000000001e29e4	eor	x10, x10, x28
00000000001e29e8	orr	x8, x8, x9
00000000001e29ec	orr	x8, x8, x10
00000000001e29f0	cbnz	x8, 0x1e2a78
00000000001e29f4	b	0x1e2adc
00000000001e29f8	ldr	x8, [sp, #0x40]
00000000001e29fc	cmp	x8, #0x10
00000000001e2a00	b.eq	0x1e2a58
00000000001e2a04	cmp	x8, #0x11
00000000001e2a08	b.ne	0x1e2a78
00000000001e2a0c	ldr	x9, [sp, #0x38]
00000000001e2a10	ldp	x10, x11, [x9]
00000000001e2a14	mov	x12, #0x6554
00000000001e2a18	movk	x12, #0x7274, lsl #16
00000000001e2a1c	movk	x12, #0x6861, lsl #32
00000000001e2a20	movk	x12, #0x6465, lsl #48
00000000001e2a24	eor	x10, x10, x12
00000000001e2a28	mov	x12, #0x6172
00000000001e2a2c	movk	x12, #0x536c, lsl #16
00000000001e2a30	movk	x12, #0x6574, lsl #32
00000000001e2a34	movk	x12, #0x6572, lsl #48
00000000001e2a38	eor	x11, x11, x12
00000000001e2a3c	ldrb	w9, [x9, #0x10]
00000000001e2a40	eor	x9, x9, x28
00000000001e2a44	orr	x10, x10, x11
00000000001e2a48	orr	x9, x10, x9
00000000001e2a4c	cbz	x9, 0x1e2adc
00000000001e2a50	cmp	x8, #0x10
00000000001e2a54	b.ne	0x1e2a78
00000000001e2a58	ldr	x8, [sp, #0x38]
00000000001e2a5c	b	0x1e2a64
00000000001e2a60	add	x8, sp, #0x38
00000000001e2a64	ldp	x9, x8, [x8]
00000000001e2a68	eor	x9, x9, x26
00000000001e2a6c	eor	x8, x8, x27
00000000001e2a70	orr	x8, x9, x8
00000000001e2a74	cbz	x8, 0x1e2adc
00000000001e2a78	add	x0, sp, #0x20
00000000001e2a7c	bl	__ZN15ccSearchOptions6IsTrueERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001e2a80	mov	x22, x0
00000000001e2a84	add	x0, sp, #0x20
00000000001e2a88	bl	__ZN15ccSearchOptions7IsFalseERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001e2a8c	cbz	w22, 0x1e2ab4
00000000001e2a90	str	x23, [sp, #0x50]
00000000001e2a94	add	x0, sp, #0x170
00000000001e2a98	add	x1, sp, #0x38
00000000001e2a9c	add	x3, sp, #0x50
00000000001e2aa0	add	x4, sp, #0x8
00000000001e2aa4	mov	x2, x21
00000000001e2aa8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEbEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000001e2aac	strb	w19, [x0, #0x38]
00000000001e2ab0	b	0x1e2b04
00000000001e2ab4	cbz	w0, 0x1e3738
00000000001e2ab8	str	x23, [sp, #0x50]
00000000001e2abc	add	x0, sp, #0x170
00000000001e2ac0	add	x1, sp, #0x38
00000000001e2ac4	add	x3, sp, #0x50
00000000001e2ac8	add	x4, sp, #0x8
00000000001e2acc	mov	x2, x21
00000000001e2ad0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEbEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000001e2ad4	strb	wzr, [x0, #0x38]
00000000001e2ad8	b	0x1e2b04
00000000001e2adc	str	x23, [sp, #0x50]
00000000001e2ae0	add	x0, sp, #0x158
00000000001e2ae4	add	x1, sp, #0x38
00000000001e2ae8	add	x3, sp, #0x50
00000000001e2aec	add	x4, sp, #0x8
00000000001e2af0	mov	x2, x21
00000000001e2af4	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000001e2af8	add	x0, x0, #0x38
00000000001e2afc	add	x1, sp, #0x20
00000000001e2b00	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001e2b04	ldrsb	w8, [sp, #0x37]
00000000001e2b08	tbz	w8, #0x1f, 0x1e2b14
00000000001e2b0c	ldr	x0, [sp, #0x20]
00000000001e2b10	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001e2b14	ldrsb	w8, [sp, #0x4f]
00000000001e2b18	tbz	w8, #0x1f, 0x1e2908
00000000001e2b1c	ldr	x0, [sp, #0x38]
00000000001e2b20	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001e2b24	b	0x1e2908
00000000001e2b28	adrp	x1, 1850 ; 0x91c000
00000000001e2b2c	add	x1, x1, #0xaa5 ; literal pool for: "FullStruct"
00000000001e2b30	add	x19, sp, #0x50
00000000001e2b34	add	x0, sp, #0x50
00000000001e2b38	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001e2b3c	str	x19, [sp, #0x38]
00000000001e2b40	adrp	x2, 1986 ; 0x9a4000
00000000001e2b44	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000001e2b48	add	x0, sp, #0x170
00000000001e2b4c	add	x1, sp, #0x50
00000000001e2b50	add	x3, sp, #0x38
00000000001e2b54	add	x4, sp, #0x20
00000000001e2b58	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEbEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000001e2b5c	ldrb	w19, [x0, #0x38]
00000000001e2b60	ldrsb	w8, [sp, #0x67]
00000000001e2b64	tbnz	w8, #0x1f, 0x1e2bac
00000000001e2b68	cbz	w19, 0x1e2bb8
00000000001e2b6c	mov	w0, #0x20
00000000001e2b70	bl	0x889298 ; symbol stub for: __Znwm
00000000001e2b74	mov	x20, x0
00000000001e2b78	movi	d0, #0xffffffff00000000
00000000001e2b7c	str	d0, [x0, #0x10]
00000000001e2b80	adrp	x9, 2067 ; 0x9f5000
00000000001e2b84	ldr	w8, [x9, #0x518]
00000000001e2b88	cbnz	w8, 0x1e2b94
00000000001e2b8c	mov	w8, #0xf531
00000000001e2b90	str	w8, [x9, #0x518]
00000000001e2b94	stp	w8, w8, [x20, #0x18]
00000000001e2b98	mov	x0, x20
00000000001e2b9c	mov	w1, #0x1
00000000001e2ba0	mov	w2, #0x0
00000000001e2ba4	bl	__ZN15ccSearchOptions11SetDefaultsEbb
00000000001e2ba8	b	0x1e2bf4
00000000001e2bac	ldr	x0, [sp, #0x50]
00000000001e2bb0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001e2bb4	cbnz	w19, 0x1e2b6c
00000000001e2bb8	mov	w0, #0x20
00000000001e2bbc	bl	0x889298 ; symbol stub for: __Znwm
00000000001e2bc0	mov	x20, x0
00000000001e2bc4	movi	d0, #0xffffffff00000000
00000000001e2bc8	str	d0, [x0, #0x10]
00000000001e2bcc	adrp	x9, 2067 ; 0x9f5000
00000000001e2bd0	ldr	w8, [x9, #0x518]
00000000001e2bd4	cbnz	w8, 0x1e2be0
00000000001e2bd8	mov	w8, #0xf531
00000000001e2bdc	str	w8, [x9, #0x518]
00000000001e2be0	stp	w8, w8, [x20, #0x18]
00000000001e2be4	mov	x0, x20
00000000001e2be8	mov	w1, #0x0
00000000001e2bec	mov	w2, #0x0
00000000001e2bf0	bl	__ZN15ccSearchOptions11SetDefaultsEbb
00000000001e2bf4	ldr	x23, [sp, #0x170]
00000000001e2bf8	cmp	x23, x24
00000000001e2bfc	b.eq	0x1e3460
00000000001e2c00	mov	x19, #0x7546
00000000001e2c04	movk	x19, #0x6c6c, lsl #16
00000000001e2c08	movk	x19, #0x7453, lsl #32
00000000001e2c0c	movk	x19, #0x7572, lsl #48
00000000001e2c10	adrp	x21, 1850 ; 0x91c000
00000000001e2c14	add	x21, x21, #0xb29 ; literal pool for: "ExtranFragsOkIfRxn"
00000000001e2c18	adrp	x22, 1915 ; 0x95d000
00000000001e2c1c	add	x22, x22, #0x76c
00000000001e2c20	add	x28, x23, #0x20
00000000001e2c24	ldrsb	w9, [x23, #0x37]
00000000001e2c28	and	w8, w9, #0xff
00000000001e2c2c	tbnz	w9, #0x1f, 0x1e2c84
00000000001e2c30	sub	w9, w8, #0x7
00000000001e2c34	cmp	w9, #0xb
00000000001e2c38	b.hi	0x1e3238
00000000001e2c3c	adr	x10, #16
00000000001e2c40	ldrh	w11, [x22, x9, lsl #1]
00000000001e2c44	add	x10, x10, x11, lsl #2
00000000001e2c48	br	x10
00000000001e2c4c	ldr	x9, [x28]
00000000001e2c50	mov	x10, #0x6c50
; ... (truncated 863 instructions)
```

### `ccSearchOptions::GetSummaryString()`

- **符号原名**：`__ZN15ccSearchOptions16GetSummaryStringEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：895 行

```asm
00000000001e19a0	sub	sp, sp, #0x190
00000000001e19a4	stp	x28, x27, [sp, #0x140]
00000000001e19a8	stp	x24, x23, [sp, #0x150]
00000000001e19ac	stp	x22, x21, [sp, #0x160]
00000000001e19b0	stp	x20, x19, [sp, #0x170]
00000000001e19b4	stp	x29, x30, [sp, #0x180]
00000000001e19b8	add	x29, sp, #0x180
00000000001e19bc	mov	x20, x0
00000000001e19c0	mov	x19, x8
00000000001e19c4	add	x0, sp, #0x38
00000000001e19c8	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000001e19cc	ldr	w8, [x20]
00000000001e19d0	mov	w9, #0x9
00000000001e19d4	and	w8, w8, w9
00000000001e19d8	movi	d0, #0xffffffff00000000
00000000001e19dc	str	d0, [sp, #0x28]
00000000001e19e0	adrp	x10, 2068 ; 0x9f5000
00000000001e19e4	ldr	w9, [x10, #0x518]
00000000001e19e8	cbnz	w9, 0x1e19f4
00000000001e19ec	mov	w9, #0xf531
00000000001e19f0	str	w9, [x10, #0x518]
00000000001e19f4	cmp	w8, #0x0
00000000001e19f8	cset	w1, ne
00000000001e19fc	add	x24, sp, #0x18
00000000001e1a00	stp	w9, w9, [sp, #0x30]
00000000001e1a04	add	x0, sp, #0x18
00000000001e1a08	mov	w2, #0x0
00000000001e1a0c	bl	__ZN15ccSearchOptions11SetDefaultsEbb
00000000001e1a10	ldr	w8, [x20]
00000000001e1a14	mov	w9, #0x11
00000000001e1a18	tst	w8, w9
00000000001e1a1c	cset	w10, ne
00000000001e1a20	ldr	w22, [sp, #0x18]
00000000001e1a24	tst	w22, w9
00000000001e1a28	cset	w9, ne
00000000001e1a2c	cmp	w10, w9
00000000001e1a30	b.eq	0x1e1aa4
00000000001e1a34	adrp	x1, 1851 ; 0x91c000
00000000001e1a38	add	x1, x1, #0xa92 ; literal pool for: "GenericsNotGeneric"
00000000001e1a3c	add	x0, sp, #0x38
00000000001e1a40	mov	w2, #0x12
00000000001e1a44	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001e1a48	adrp	x1, 1849 ; 0x91a000
00000000001e1a4c	add	x1, x1, #0x5f3 ; literal pool for: "="
00000000001e1a50	mov	w2, #0x1
00000000001e1a54	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001e1a58	mov	x21, x0
00000000001e1a5c	ldr	w8, [x20]
00000000001e1a60	mov	w9, #0x11
00000000001e1a64	tst	w8, w9
00000000001e1a68	cset	w0, ne
00000000001e1a6c	bl	__ZN12_GLOBAL__N_115BooleanToStringEb
00000000001e1a70	ldrb	w8, [x0, #0x17]
00000000001e1a74	sxtb	w9, w8
00000000001e1a78	ldp	x10, x11, [x0]
00000000001e1a7c	cmp	w9, #0x0
00000000001e1a80	csel	x1, x10, x0, lt
00000000001e1a84	csel	x2, x11, x8, lt
00000000001e1a88	mov	x0, x21
00000000001e1a8c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001e1a90	adrp	x1, 1851 ; 0x91c000
00000000001e1a94	add	x1, x1, #0x3d ; literal pool for: "\t"
00000000001e1a98	mov	w2, #0x1
00000000001e1a9c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001e1aa0	ldr	w8, [x20]
00000000001e1aa4	mov	w9, #0x9
00000000001e1aa8	tst	w8, w9
00000000001e1aac	b.eq	0x1e1b20
00000000001e1ab0	adrp	x1, 1851 ; 0x91c000
00000000001e1ab4	add	x1, x1, #0xaa5 ; literal pool for: "FullStruct"
00000000001e1ab8	add	x0, sp, #0x38
00000000001e1abc	mov	w2, #0xa
00000000001e1ac0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001e1ac4	adrp	x1, 1849 ; 0x91a000
00000000001e1ac8	add	x1, x1, #0x5f3 ; literal pool for: "="
00000000001e1acc	mov	w2, #0x1
00000000001e1ad0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001e1ad4	mov	x21, x0
00000000001e1ad8	ldr	w8, [x20]
00000000001e1adc	mov	w9, #0x9
00000000001e1ae0	tst	w8, w9
00000000001e1ae4	cset	w0, ne
00000000001e1ae8	bl	__ZN12_GLOBAL__N_115BooleanToStringEb
00000000001e1aec	ldrb	w8, [x0, #0x17]
00000000001e1af0	sxtb	w9, w8
00000000001e1af4	ldp	x10, x11, [x0]
00000000001e1af8	cmp	w9, #0x0
00000000001e1afc	csel	x1, x10, x0, lt
00000000001e1b00	csel	x2, x11, x8, lt
00000000001e1b04	mov	x0, x21
00000000001e1b08	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001e1b0c	adrp	x1, 1851 ; 0x91c000
00000000001e1b10	add	x1, x1, #0x3d ; literal pool for: "\t"
00000000001e1b14	mov	w2, #0x1
00000000001e1b18	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001e1b1c	ldr	w8, [x20]
00000000001e1b20	mov	w9, #0x41
00000000001e1b24	tst	w8, w9
00000000001e1b28	cset	w10, ne
00000000001e1b2c	tst	w22, w9
00000000001e1b30	cset	w9, ne
00000000001e1b34	cmp	w9, w10
00000000001e1b38	b.eq	0x1e1bac
00000000001e1b3c	adrp	x1, 1851 ; 0x91c000
00000000001e1b40	add	x1, x1, #0xab0 ; literal pool for: "UseRxnCenters"
00000000001e1b44	add	x0, sp, #0x38
00000000001e1b48	mov	w2, #0xd
00000000001e1b4c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001e1b50	adrp	x1, 1849 ; 0x91a000
00000000001e1b54	add	x1, x1, #0x5f3 ; literal pool for: "="
00000000001e1b58	mov	w2, #0x1
00000000001e1b5c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001e1b60	mov	x21, x0
00000000001e1b64	ldr	w8, [x20]
00000000001e1b68	mov	w9, #0x41
00000000001e1b6c	tst	w8, w9
00000000001e1b70	cset	w0, ne
00000000001e1b74	bl	__ZN12_GLOBAL__N_115BooleanToStringEb
00000000001e1b78	ldrb	w8, [x0, #0x17]
00000000001e1b7c	sxtb	w9, w8
00000000001e1b80	ldp	x10, x11, [x0]
00000000001e1b84	cmp	w9, #0x0
00000000001e1b88	csel	x1, x10, x0, lt
00000000001e1b8c	csel	x2, x11, x8, lt
00000000001e1b90	mov	x0, x21
00000000001e1b94	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001e1b98	adrp	x1, 1851 ; 0x91c000
00000000001e1b9c	add	x1, x1, #0x3d ; literal pool for: "\t"
00000000001e1ba0	mov	w2, #0x1
00000000001e1ba4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001e1ba8	ldr	w8, [x20]
00000000001e1bac	mov	w9, #0x81
00000000001e1bb0	tst	w8, w9
00000000001e1bb4	cset	w10, ne
00000000001e1bb8	tst	w22, w9
00000000001e1bbc	cset	w9, ne
00000000001e1bc0	cmp	w9, w10
00000000001e1bc4	b.eq	0x1e1c38
00000000001e1bc8	adrp	x1, 1851 ; 0x91c000
00000000001e1bcc	add	x1, x1, #0xabe ; literal pool for: "PlusSigns"
00000000001e1bd0	add	x0, sp, #0x38
00000000001e1bd4	mov	w2, #0x9
00000000001e1bd8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001e1bdc	adrp	x1, 1849 ; 0x91a000
00000000001e1be0	add	x1, x1, #0x5f3 ; literal pool for: "="
00000000001e1be4	mov	w2, #0x1
00000000001e1be8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001e1bec	mov	x21, x0
00000000001e1bf0	ldr	w8, [x20]
00000000001e1bf4	mov	w9, #0x81
00000000001e1bf8	tst	w8, w9
00000000001e1bfc	cset	w0, ne
00000000001e1c00	bl	__ZN12_GLOBAL__N_115BooleanToStringEb
00000000001e1c04	ldrb	w8, [x0, #0x17]
00000000001e1c08	sxtb	w9, w8
00000000001e1c0c	ldp	x10, x11, [x0]
00000000001e1c10	cmp	w9, #0x0
00000000001e1c14	csel	x1, x10, x0, lt
00000000001e1c18	csel	x2, x11, x8, lt
00000000001e1c1c	mov	x0, x21
00000000001e1c20	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001e1c24	adrp	x1, 1851 ; 0x91c000
00000000001e1c28	add	x1, x1, #0x3d ; literal pool for: "\t"
00000000001e1c2c	mov	w2, #0x1
00000000001e1c30	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001e1c34	ldr	w8, [x20]
00000000001e1c38	and	w9, w8, #0x3
00000000001e1c3c	cmp	w9, #0x2
00000000001e1c40	cset	w9, eq
00000000001e1c44	and	w10, w22, #0x3
00000000001e1c48	cmp	w10, #0x2
00000000001e1c4c	cset	w10, eq
00000000001e1c50	cmp	w10, w9
00000000001e1c54	b.eq	0x1e1cc8
00000000001e1c58	adrp	x1, 1851 ; 0x91c000
00000000001e1c5c	add	x1, x1, #0xac8 ; literal pool for: "Similar"
00000000001e1c60	add	x0, sp, #0x38
00000000001e1c64	mov	w2, #0x7
00000000001e1c68	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001e1c6c	adrp	x1, 1849 ; 0x91a000
00000000001e1c70	add	x1, x1, #0x5f3 ; literal pool for: "="
00000000001e1c74	mov	w2, #0x1
00000000001e1c78	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001e1c7c	mov	x21, x0
00000000001e1c80	ldr	w8, [x20]
00000000001e1c84	and	w8, w8, #0x3
00000000001e1c88	cmp	w8, #0x2
00000000001e1c8c	cset	w0, eq
00000000001e1c90	bl	__ZN12_GLOBAL__N_115BooleanToStringEb
00000000001e1c94	ldrb	w8, [x0, #0x17]
00000000001e1c98	sxtb	w9, w8
00000000001e1c9c	ldp	x10, x11, [x0]
00000000001e1ca0	cmp	w9, #0x0
00000000001e1ca4	csel	x1, x10, x0, lt
00000000001e1ca8	csel	x2, x11, x8, lt
00000000001e1cac	mov	x0, x21
00000000001e1cb0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001e1cb4	adrp	x1, 1851 ; 0x91c000
00000000001e1cb8	add	x1, x1, #0x3d ; literal pool for: "\t"
00000000001e1cbc	mov	w2, #0x1
00000000001e1cc0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001e1cc4	ldr	w8, [x20]
00000000001e1cc8	mov	w9, #0x101
00000000001e1ccc	and	w10, w8, w9
00000000001e1cd0	cmp	w10, #0x100
00000000001e1cd4	cset	w10, eq
00000000001e1cd8	and	w9, w22, w9
00000000001e1cdc	cmp	w9, #0x100
00000000001e1ce0	cset	w9, eq
00000000001e1ce4	cmp	w9, w10
00000000001e1ce8	b.eq	0x1e1d60
00000000001e1cec	adrp	x1, 1851 ; 0x91c000
00000000001e1cf0	add	x1, x1, #0xad0 ; literal pool for: "FindChargedHet"
00000000001e1cf4	add	x0, sp, #0x38
00000000001e1cf8	mov	w2, #0xe
00000000001e1cfc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001e1d00	adrp	x1, 1849 ; 0x91a000
00000000001e1d04	add	x1, x1, #0x5f3 ; literal pool for: "="
00000000001e1d08	mov	w2, #0x1
00000000001e1d0c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001e1d10	mov	x21, x0
00000000001e1d14	ldr	w8, [x20]
00000000001e1d18	mov	w9, #0x101
00000000001e1d1c	and	w8, w8, w9
00000000001e1d20	cmp	w8, #0x100
00000000001e1d24	cset	w0, eq
00000000001e1d28	bl	__ZN12_GLOBAL__N_115BooleanToStringEb
00000000001e1d2c	ldrb	w8, [x0, #0x17]
00000000001e1d30	sxtb	w9, w8
00000000001e1d34	ldp	x10, x11, [x0]
00000000001e1d38	cmp	w9, #0x0
00000000001e1d3c	csel	x1, x10, x0, lt
00000000001e1d40	csel	x2, x11, x8, lt
00000000001e1d44	mov	x0, x21
00000000001e1d48	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001e1d4c	adrp	x1, 1851 ; 0x91c000
00000000001e1d50	add	x1, x1, #0x3d ; literal pool for: "\t"
00000000001e1d54	mov	w2, #0x1
00000000001e1d58	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001e1d5c	ldr	w8, [x20]
00000000001e1d60	mov	w9, #0x201
00000000001e1d64	and	w10, w8, w9
00000000001e1d68	cmp	w10, #0x200
00000000001e1d6c	cset	w10, eq
00000000001e1d70	and	w9, w22, w9
00000000001e1d74	cmp	w9, #0x200
00000000001e1d78	cset	w9, eq
00000000001e1d7c	cmp	w9, w10
00000000001e1d80	b.eq	0x1e1df8
00000000001e1d84	adrp	x1, 1851 ; 0x91c000
; ... (truncated 645 instructions)
```

### `ccSearchOptions::Text(bool) const`

- **符号原名**：`__ZNK15ccSearchOptions4TextEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：839 行

```asm
00000000001dfe68	sub	sp, sp, #0x120
00000000001dfe6c	stp	x28, x27, [sp, #0xc0]
00000000001dfe70	stp	x26, x25, [sp, #0xd0]
00000000001dfe74	stp	x24, x23, [sp, #0xe0]
00000000001dfe78	stp	x22, x21, [sp, #0xf0]
00000000001dfe7c	stp	x20, x19, [sp, #0x100]
00000000001dfe80	stp	x29, x30, [sp, #0x110]
00000000001dfe84	add	x29, sp, #0x110
00000000001dfe88	mov	x20, x1
00000000001dfe8c	mov	x21, x0
00000000001dfe90	mov	x19, x8
00000000001dfe94	sub	x22, x29, #0x70
00000000001dfe98	stp	xzr, xzr, [x8]
00000000001dfe9c	str	xzr, [x8, #0x10]
00000000001dfea0	ldr	w8, [x0]
00000000001dfea4	adrp	x23, 1846 ; 0x915000
00000000001dfea8	add	x23, x23, #0x2f9 ; literal pool for: ""
00000000001dfeac	adrp	x24, 1853 ; 0x91c000
00000000001dfeb0	add	x24, x24, #0x8b1 ; literal pool for: "0,"
00000000001dfeb4	adrp	x25, 1853 ; 0x91c000
00000000001dfeb8	add	x25, x25, #0x8ae ; literal pool for: "1,"
00000000001dfebc	tbnz	w8, #0x0, 0x1dffb0
00000000001dfec0	adrp	x9, 1853 ; 0x91c000
00000000001dfec4	add	x9, x9, #0x82d ; literal pool for: "nGen=0,"
00000000001dfec8	cmp	w20, #0x0
00000000001dfecc	csel	x9, x23, x9, ne
00000000001dfed0	adrp	x10, 1853 ; 0x91c000
00000000001dfed4	add	x10, x10, #0x825 ; literal pool for: "nGen=1,"
00000000001dfed8	mov	w11, #0x11
00000000001dfedc	tst	w8, w11
00000000001dfee0	csel	x1, x9, x10, eq
00000000001dfee4	mov	x0, x19
00000000001dfee8	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001dfeec	ldr	w8, [x21]
00000000001dfef0	tbz	w8, #0x2, 0x1dff08
00000000001dfef4	adrp	x1, 1853 ; 0x91c000
00000000001dfef8	add	x1, x1, #0x81f ; literal pool for: "Taut,"
00000000001dfefc	mov	x0, x19
00000000001dff00	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001dff04	ldr	w8, [x21]
00000000001dff08	mov	w9, #0x21
00000000001dff0c	and	w8, w8, w9
00000000001dff10	cmp	w8, #0x20
00000000001dff14	b.ne	0x1dff28
00000000001dff18	adrp	x1, 1853 ; 0x91c000
00000000001dff1c	add	x1, x1, #0x835 ; literal pool for: "3D,"
00000000001dff20	mov	x0, x19
00000000001dff24	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001dff28	ldr	w8, [x21]
00000000001dff2c	eor	w26, w20, #0x1
00000000001dff30	and	w27, w8, #0x3
00000000001dff34	tbnz	w26, #0x0, 0x1dff40
00000000001dff38	cmp	w27, #0x2
00000000001dff3c	b.ne	0x1e004c
00000000001dff40	cmp	w27, #0x2
00000000001dff44	b.ne	0x1dffdc
00000000001dff48	ldr	w0, [x21, #0x4]
00000000001dff4c	add	x8, sp, #0x68
00000000001dff50	mov	x1, #0x0
00000000001dff54	bl	__ZN2cs8NumToStrEiPKc
00000000001dff58	adrp	x2, 1853 ; 0x91c000
00000000001dff5c	add	x2, x2, #0x841 ; literal pool for: "Sim="
00000000001dff60	add	x0, sp, #0x68
00000000001dff64	mov	x1, #0x0
00000000001dff68	bl	0x888d28 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
00000000001dff6c	ldr	q0, [x0]
00000000001dff70	ldr	x8, [x0, #0x10]
00000000001dff74	str	x8, [sp, #0x90]
00000000001dff78	str	q0, [sp, #0x80]
00000000001dff7c	stp	xzr, xzr, [x0, #0x8]
00000000001dff80	str	xzr, [x0]
00000000001dff84	adrp	x1, 1848 ; 0x917000
00000000001dff88	add	x1, x1, #0x859 ; literal pool for: ","
00000000001dff8c	add	x0, sp, #0x80
00000000001dff90	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001dff94	ldr	q0, [x0]
00000000001dff98	ldr	x8, [x0, #0x10]
00000000001dff9c	stur	x8, [x29, #-0x60]
00000000001dffa0	str	q0, [x22]
00000000001dffa4	stp	xzr, xzr, [x0, #0x8]
00000000001dffa8	str	xzr, [x0]
00000000001dffac	b	0x1dffec
00000000001dffb0	adrp	x1, 1853 ; 0x91c000
00000000001dffb4	add	x1, x1, #0x818 ; literal pool for: "Exact,"
00000000001dffb8	mov	x0, x19
00000000001dffbc	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001dffc0	ldrb	w8, [x21]
00000000001dffc4	tbz	w8, #0x2, 0x1e066c
00000000001dffc8	adrp	x1, 1853 ; 0x91c000
00000000001dffcc	add	x1, x1, #0x81f ; literal pool for: "Taut,"
00000000001dffd0	mov	x0, x19
00000000001dffd4	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001dffd8	b	0x1e066c
00000000001dffdc	adrp	x1, 1853 ; 0x91c000
00000000001dffe0	add	x1, x1, #0x839 ; literal pool for: "NonSim,"
00000000001dffe4	sub	x0, x29, #0x70
00000000001dffe8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001dffec	ldurb	w8, [x29, #-0x59]
00000000001dfff0	sxtb	w9, w8
00000000001dfff4	ldp	x10, x11, [x29, #-0x70]
00000000001dfff8	cmp	w9, #0x0
00000000001dfffc	sub	x9, x29, #0x70
00000000001e0000	csel	x1, x10, x9, lt
00000000001e0004	csel	x2, x11, x8, lt
00000000001e0008	mov	x0, x19
00000000001e000c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000001e0010	ldursb	w8, [x29, #-0x59]
00000000001e0014	tbz	w8, #0x1f, 0x1e0020
00000000001e0018	ldur	x0, [x29, #-0x70]
00000000001e001c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001e0020	cmp	w27, #0x2
00000000001e0024	b.ne	0x1e0048
00000000001e0028	ldrsb	w8, [sp, #0x97]
00000000001e002c	tbz	w8, #0x1f, 0x1e0038
00000000001e0030	ldr	x0, [sp, #0x80]
00000000001e0034	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001e0038	ldrsb	w8, [sp, #0x7f]
00000000001e003c	tbz	w8, #0x1f, 0x1e0048
00000000001e0040	ldr	x0, [sp, #0x68]
00000000001e0044	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001e0048	ldr	w8, [x21]
00000000001e004c	adrp	x9, 1852 ; 0x91c000
00000000001e0050	add	x9, x9, #0x84b ; literal pool for: "Full,"
00000000001e0054	adrp	x10, 1852 ; 0x91c000
00000000001e0058	add	x10, x10, #0x846 ; literal pool for: "Ful,"
00000000001e005c	cmp	w20, #0x0
00000000001e0060	csel	x9, x10, x9, ne
00000000001e0064	adrp	x10, 1852 ; 0x91c000
00000000001e0068	add	x10, x10, #0x856 ; literal pool for: "Subs,"
00000000001e006c	adrp	x11, 1852 ; 0x91c000
00000000001e0070	add	x11, x11, #0x851 ; literal pool for: "Sub,"
00000000001e0074	csel	x10, x11, x10, ne
00000000001e0078	mov	w11, #0x9
00000000001e007c	tst	w8, w11
00000000001e0080	csel	x1, x10, x9, eq
00000000001e0084	mov	x0, x19
00000000001e0088	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001e008c	cbz	w20, 0x1e00a0
00000000001e0090	add	x0, x21, #0x18
00000000001e0094	mov	w1, #0x1
00000000001e0098	bl	__ZNK12ccTetDbLogic7GetModeEb
00000000001e009c	cbz	w0, 0x1e01b4
00000000001e00a0	add	x0, x21, #0x18
00000000001e00a4	add	x8, sp, #0x8
00000000001e00a8	mov	w1, #0x1
00000000001e00ac	bl	__ZNK12ccTetDbLogic12ModeToStringEb
00000000001e00b0	add	x8, sp, #0x20
00000000001e00b4	add	x0, sp, #0x8
00000000001e00b8	mov	w1, #0x3
00000000001e00bc	mov	w2, #0x20
00000000001e00c0	mov	w3, #0x2
00000000001e00c4	bl	__ZN2cs12str_padRightERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEicNS_14csTruncateModeE
00000000001e00c8	add	x0, sp, #0x38
00000000001e00cc	add	x1, sp, #0x20
00000000001e00d0	sub	x4, x29, #0x58
00000000001e00d4	mov	x2, #0x0
00000000001e00d8	mov	w3, #0x3
00000000001e00dc	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000001e00e0	adrp	x2, 1852 ; 0x91c000
00000000001e00e4	add	x2, x2, #0x85c ; literal pool for: "Tet="
00000000001e00e8	add	x0, sp, #0x38
00000000001e00ec	mov	x1, #0x0
00000000001e00f0	bl	0x888d28 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
00000000001e00f4	ldr	q0, [x0]
00000000001e00f8	ldr	x8, [x0, #0x10]
00000000001e00fc	str	x8, [sp, #0x60]
00000000001e0100	str	q0, [sp, #0x50]
00000000001e0104	stp	xzr, xzr, [x0, #0x8]
00000000001e0108	str	xzr, [x0]
00000000001e010c	adrp	x1, 1847 ; 0x917000
00000000001e0110	add	x1, x1, #0x859 ; literal pool for: ","
00000000001e0114	add	x0, sp, #0x50
00000000001e0118	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001e011c	ldr	q0, [x0]
00000000001e0120	ldr	x8, [x0, #0x10]
00000000001e0124	stur	x8, [x29, #-0x60]
00000000001e0128	str	q0, [x22]
00000000001e012c	stp	xzr, xzr, [x0, #0x8]
00000000001e0130	str	xzr, [x0]
00000000001e0134	ldurb	w8, [x29, #-0x59]
00000000001e0138	sxtb	w9, w8
00000000001e013c	ldp	x10, x11, [x29, #-0x70]
00000000001e0140	cmp	w9, #0x0
00000000001e0144	sub	x9, x29, #0x70
00000000001e0148	csel	x1, x10, x9, lt
00000000001e014c	csel	x2, x11, x8, lt
00000000001e0150	mov	x0, x19
00000000001e0154	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000001e0158	ldursb	w8, [x29, #-0x59]
00000000001e015c	tbz	w8, #0x1f, 0x1e0168
00000000001e0160	ldur	x0, [x29, #-0x70]
00000000001e0164	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001e0168	ldrsb	w8, [sp, #0x67]
00000000001e016c	tbz	w8, #0x1f, 0x1e0178
00000000001e0170	ldr	x0, [sp, #0x50]
00000000001e0174	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001e0178	ldrsb	w8, [sp, #0x4f]
00000000001e017c	tbz	w8, #0x1f, 0x1e0188
00000000001e0180	ldr	x0, [sp, #0x38]
00000000001e0184	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001e0188	ldrsb	w8, [sp, #0x37]
00000000001e018c	tbz	w8, #0x1f, 0x1e0198
00000000001e0190	ldr	x0, [sp, #0x20]
00000000001e0194	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001e0198	ldrsb	w8, [sp, #0x1f]
00000000001e019c	tbnz	w8, #0x1f, 0x1e01a8
00000000001e01a0	cbnz	w20, 0x1e01b4
00000000001e01a4	b	0x1e01c4
00000000001e01a8	ldr	x0, [sp, #0x8]
00000000001e01ac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001e01b0	cbz	w20, 0x1e01c4
00000000001e01b4	add	x0, x21, #0x1c
00000000001e01b8	mov	w1, #0x1
00000000001e01bc	bl	__ZNK12ccTetDbLogic7GetModeEb
00000000001e01c0	cbz	w0, 0x1e02cc
00000000001e01c4	add	x0, x21, #0x1c
00000000001e01c8	add	x8, sp, #0x8
00000000001e01cc	mov	w1, #0x1
00000000001e01d0	bl	__ZNK12ccTetDbLogic12ModeToStringEb
00000000001e01d4	add	x8, sp, #0x20
00000000001e01d8	add	x0, sp, #0x8
00000000001e01dc	mov	w1, #0x3
00000000001e01e0	mov	w2, #0x20
00000000001e01e4	mov	w3, #0x2
00000000001e01e8	bl	__ZN2cs12str_padRightERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEicNS_14csTruncateModeE
00000000001e01ec	add	x0, sp, #0x38
00000000001e01f0	add	x1, sp, #0x20
00000000001e01f4	sub	x4, x29, #0x58
00000000001e01f8	mov	x2, #0x0
00000000001e01fc	mov	w3, #0x3
00000000001e0200	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000001e0204	adrp	x2, 1852 ; 0x91c000
00000000001e0208	add	x2, x2, #0x861 ; literal pool for: "Dbl="
00000000001e020c	add	x0, sp, #0x38
00000000001e0210	mov	x1, #0x0
00000000001e0214	bl	0x888d28 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
00000000001e0218	ldr	q0, [x0]
00000000001e021c	ldr	x8, [x0, #0x10]
00000000001e0220	str	x8, [sp, #0x60]
00000000001e0224	str	q0, [sp, #0x50]
00000000001e0228	stp	xzr, xzr, [x0, #0x8]
00000000001e022c	str	xzr, [x0]
00000000001e0230	adrp	x1, 1847 ; 0x917000
00000000001e0234	add	x1, x1, #0x859 ; literal pool for: ","
00000000001e0238	add	x0, sp, #0x50
00000000001e023c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001e0240	ldr	q0, [x0]
00000000001e0244	ldr	x8, [x0, #0x10]
00000000001e0248	stur	x8, [x29, #-0x60]
00000000001e024c	str	q0, [x22]
; ... (truncated 589 instructions)
```

### `ccSearchOptions::FromText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccErr**)`

- **符号原名**：`__ZN15ccSearchOptions8FromTextERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：511 行

```asm
00000000001e0b84	sub	sp, sp, #0x1b0
00000000001e0b88	stp	x28, x27, [sp, #0x150]
00000000001e0b8c	stp	x26, x25, [sp, #0x160]
00000000001e0b90	stp	x24, x23, [sp, #0x170]
00000000001e0b94	stp	x22, x21, [sp, #0x180]
00000000001e0b98	stp	x20, x19, [sp, #0x190]
00000000001e0b9c	stp	x29, x30, [sp, #0x1a0]
00000000001e0ba0	add	x29, sp, #0x1a0
00000000001e0ba4	mov	x20, x1
00000000001e0ba8	mov	x19, x0
00000000001e0bac	mov	w1, #0x0
00000000001e0bb0	mov	w2, #0x0
00000000001e0bb4	bl	__ZN15ccSearchOptions11SetDefaultsEbb
00000000001e0bb8	add	x8, x19, #0x18
00000000001e0bbc	str	x8, [sp, #0x28]
00000000001e0bc0	adrp	x9, 2069 ; 0x9f5000
00000000001e0bc4	ldr	w8, [x9, #0x510]
00000000001e0bc8	cbnz	w8, 0x1e0bd4
00000000001e0bcc	mov	w8, #0xffff
00000000001e0bd0	str	w8, [x9, #0x510]
00000000001e0bd4	add	x9, x19, #0x1c
00000000001e0bd8	str	x9, [sp, #0x20]
00000000001e0bdc	ldr	d0, [x19, #0x18]
00000000001e0be0	movi.2s	v1, #0x3, lsl #16
00000000001e0be4	and.8b	v0, v0, v1
00000000001e0be8	dup.2s	v1, w8
00000000001e0bec	orr.8b	v0, v0, v1
00000000001e0bf0	str	d0, [x19, #0x18]
00000000001e0bf4	adrp	x2, 1847 ; 0x917000
00000000001e0bf8	add	x2, x2, #0x859 ; literal pool for: ","
00000000001e0bfc	add	x0, sp, #0x70
00000000001e0c00	mov	x1, x20
00000000001e0c04	mov	w3, #0x0
00000000001e0c08	bl	__ZN2cs11csTokenizerC1ERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPKcj
00000000001e0c0c	add	x8, x19, #0x8
00000000001e0c10	str	x8, [sp, #0x18]
00000000001e0c14	adrp	x23, 1852 ; 0x91c000
00000000001e0c18	add	x23, x23, #0x9d7 ; literal pool for: "Exact"
00000000001e0c1c	stp	xzr, xzr, [sp, #0x58]
00000000001e0c20	adrp	x24, 1852 ; 0x91c000
00000000001e0c24	add	x24, x24, #0x9dd ; literal pool for: "Taut"
00000000001e0c28	str	xzr, [sp, #0x68]
00000000001e0c2c	adrp	x25, 1852 ; 0x91c000
00000000001e0c30	add	x25, x25, #0x9e2 ; literal pool for: "nGen"
00000000001e0c34	adrp	x26, 1848 ; 0x918000
00000000001e0c38	add	x26, x26, #0x650 ; literal pool for: "3D"
00000000001e0c3c	adrp	x27, 1852 ; 0x91c000
00000000001e0c40	add	x27, x27, #0x9e7 ; literal pool for: "NonSim"
00000000001e0c44	adrp	x28, 1852 ; 0x91c000
00000000001e0c48	add	x28, x28, #0x841 ; literal pool for: "Sim="
00000000001e0c4c	add	x22, sp, #0x58
00000000001e0c50	add	x0, sp, #0x70
00000000001e0c54	add	x1, sp, #0x58
00000000001e0c58	mov	x2, #0x0
00000000001e0c5c	mov	x3, #0x0
00000000001e0c60	bl	__ZN2cs11csTokenizer4NextERNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPcS9_
00000000001e0c64	mov	x21, x0
00000000001e0c68	cbz	w0, 0x1e12f4
00000000001e0c6c	ldrsb	w8, [sp, #0x6f]
00000000001e0c70	ldr	x9, [sp, #0x58]
00000000001e0c74	cmp	w8, #0x0
00000000001e0c78	csel	x20, x9, x22, lt
00000000001e0c7c	mov	x0, x20
00000000001e0c80	mov	x1, x23
00000000001e0c84	bl	__Z7stricmpPKcS0_
00000000001e0c88	cbz	w0, 0x1e0cc8
00000000001e0c8c	mov	x0, x20
00000000001e0c90	mov	x1, x24
00000000001e0c94	bl	__Z7stricmpPKcS0_
00000000001e0c98	cbz	w0, 0x1e0ce8
00000000001e0c9c	add	x2, sp, #0x57
00000000001e0ca0	mov	x0, x20
00000000001e0ca4	mov	x1, x25
00000000001e0ca8	bl	__ZL14IsKnownBooleanPKcS0_Rb
00000000001e0cac	cbz	w0, 0x1e0cf8
00000000001e0cb0	ldrb	w8, [sp, #0x57]
00000000001e0cb4	ldr	w9, [x19]
00000000001e0cb8	and	w9, w9, #0xffffffef
00000000001e0cbc	orr	w8, w9, w8, lsl #4
00000000001e0cc0	str	w8, [x19]
00000000001e0cc4	b	0x1e0c50
00000000001e0cc8	ldr	w8, [x19]
00000000001e0ccc	orr	w8, w8, #0x1
00000000001e0cd0	str	w8, [x19]
00000000001e0cd4	ldr	d0, [x19, #0x18]
00000000001e0cd8	bic.2s	v0, #0x3, lsl #16
00000000001e0cdc	orr.2s	v0, #0x2, lsl #16
00000000001e0ce0	str	d0, [x19, #0x18]
00000000001e0ce4	b	0x1e0c50
00000000001e0ce8	ldr	w8, [x19]
00000000001e0cec	orr	w8, w8, #0x4
00000000001e0cf0	str	w8, [x19]
00000000001e0cf4	b	0x1e0c50
00000000001e0cf8	mov	x0, x20
00000000001e0cfc	mov	x1, x26
00000000001e0d00	bl	__Z7stricmpPKcS0_
00000000001e0d04	cbz	w0, 0x1e0ddc
00000000001e0d08	mov	x0, x20
00000000001e0d0c	mov	x1, x27
00000000001e0d10	bl	__Z7stricmpPKcS0_
00000000001e0d14	cbz	w0, 0x1e0c50
00000000001e0d18	mov	x0, x20
00000000001e0d1c	mov	x1, x28
00000000001e0d20	mov	w2, #0x4
00000000001e0d24	bl	__Z8strnicmpPKcS0_m
00000000001e0d28	cbz	w0, 0x1e0dfc
00000000001e0d2c	mov	x0, x20
00000000001e0d30	adrp	x1, 1852 ; 0x91c000
00000000001e0d34	add	x1, x1, #0x9ee ; literal pool for: "Ful"
00000000001e0d38	bl	__Z7stricmpPKcS0_
00000000001e0d3c	cbz	w0, 0x1e0dec
00000000001e0d40	mov	x0, x20
00000000001e0d44	adrp	x1, 1846 ; 0x916000
00000000001e0d48	add	x1, x1, #0x200 ; literal pool for: "Full"
00000000001e0d4c	bl	__Z7stricmpPKcS0_
00000000001e0d50	cbz	w0, 0x1e0dec
00000000001e0d54	mov	x0, x20
00000000001e0d58	adrp	x1, 1852 ; 0x91c000
00000000001e0d5c	add	x1, x1, #0x9f2 ; literal pool for: "Sub"
00000000001e0d60	bl	__Z7stricmpPKcS0_
00000000001e0d64	cbz	w0, 0x1e0c50
00000000001e0d68	mov	x0, x20
00000000001e0d6c	adrp	x1, 1852 ; 0x91c000
00000000001e0d70	add	x1, x1, #0x9f6 ; literal pool for: "Subs"
00000000001e0d74	bl	__Z7stricmpPKcS0_
00000000001e0d78	cbz	w0, 0x1e0c50
00000000001e0d7c	mov	x0, x20
00000000001e0d80	adrp	x1, 1852 ; 0x91c000
00000000001e0d84	add	x1, x1, #0x85c ; literal pool for: "Tet="
00000000001e0d88	mov	w2, #0x4
00000000001e0d8c	bl	__Z8strnicmpPKcS0_m
00000000001e0d90	cbz	w0, 0x1e0e18
00000000001e0d94	mov	x0, x20
00000000001e0d98	adrp	x1, 1852 ; 0x91c000
00000000001e0d9c	add	x1, x1, #0x861 ; literal pool for: "Dbl="
00000000001e0da0	mov	w2, #0x4
00000000001e0da4	bl	__Z8strnicmpPKcS0_m
00000000001e0da8	cbz	w0, 0x1e0e4c
00000000001e0dac	add	x2, sp, #0x57
00000000001e0db0	mov	x0, x20
00000000001e0db4	adrp	x1, 1852 ; 0x91c000
00000000001e0db8	add	x1, x1, #0x9fb ; literal pool for: "QOvlp"
00000000001e0dbc	bl	__ZL14IsKnownBooleanPKcS0_Rb
00000000001e0dc0	cbz	w0, 0x1e0e80
00000000001e0dc4	ldrb	w8, [sp, #0x57]
00000000001e0dc8	ldr	w9, [x19]
00000000001e0dcc	and	w9, w9, #0xffffefff
00000000001e0dd0	orr	w8, w9, w8, lsl #12
00000000001e0dd4	str	w8, [x19]
00000000001e0dd8	b	0x1e0c50
00000000001e0ddc	ldr	w8, [x19]
00000000001e0de0	orr	w8, w8, #0x20
00000000001e0de4	str	w8, [x19]
00000000001e0de8	b	0x1e0c50
00000000001e0dec	ldr	w8, [x19]
00000000001e0df0	orr	w8, w8, #0x8
00000000001e0df4	str	w8, [x19]
00000000001e0df8	b	0x1e0c50
00000000001e0dfc	ldr	w8, [x19]
00000000001e0e00	orr	w8, w8, #0x2
00000000001e0e04	str	w8, [x19]
00000000001e0e08	add	x0, x20, #0x4
00000000001e0e0c	bl	__ZN2cs10csStrToIntEPKc
00000000001e0e10	str	w0, [x19, #0x4]
00000000001e0e14	b	0x1e0c50
00000000001e0e18	add	x1, x20, #0x4
00000000001e0e1c	add	x0, sp, #0x38
00000000001e0e20	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001e0e24	add	x1, sp, #0x38
00000000001e0e28	adrp	x0, 2057 ; 0x9e9000
00000000001e0e2c	add	x0, x0, #0xb88
00000000001e0e30	mov	w2, #0x0
00000000001e0e34	mov	w3, #0x2
00000000001e0e38	mov	x4, #0x0
00000000001e0e3c	bl	__ZNK2cs14csCodeNamesMapIN12ccTetDbLogic10NormalModeEE10LookUpTextERKNSt3__112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEENS_11csMatchCaseEmPKc
00000000001e0e40	cbz	x0, 0x1e0eb0
00000000001e0e44	ldr	w1, [x0]
00000000001e0e48	b	0x1e0eb4
00000000001e0e4c	add	x1, x20, #0x4
00000000001e0e50	add	x0, sp, #0x38
00000000001e0e54	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001e0e58	add	x1, sp, #0x38
00000000001e0e5c	adrp	x0, 2057 ; 0x9e9000
00000000001e0e60	add	x0, x0, #0xb88
00000000001e0e64	mov	w2, #0x0
00000000001e0e68	mov	w3, #0x2
00000000001e0e6c	mov	x4, #0x0
00000000001e0e70	bl	__ZNK2cs14csCodeNamesMapIN12ccTetDbLogic10NormalModeEE10LookUpTextERKNSt3__112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEENS_11csMatchCaseEmPKc
00000000001e0e74	cbz	x0, 0x1e0f04
00000000001e0e78	ldr	w1, [x0]
00000000001e0e7c	b	0x1e0f08
00000000001e0e80	add	x2, sp, #0x57
00000000001e0e84	mov	x0, x20
00000000001e0e88	adrp	x1, 1852 ; 0x91c000
00000000001e0e8c	add	x1, x1, #0xa01 ; literal pool for: "ImplHSimp"
00000000001e0e90	bl	__ZL14IsKnownBooleanPKcS0_Rb
00000000001e0e94	cbz	w0, 0x1e0ebc
00000000001e0e98	ldrb	w8, [sp, #0x57]
00000000001e0e9c	ldr	w9, [x19]
00000000001e0ea0	and	w9, w9, #0xffff7fff
00000000001e0ea4	orr	w8, w9, w8, lsl #15
00000000001e0ea8	str	w8, [x19]
00000000001e0eac	b	0x1e0c50
00000000001e0eb0	mov	w1, #0x2
00000000001e0eb4	ldr	x0, [sp, #0x28]
00000000001e0eb8	b	0x1e0f0c
00000000001e0ebc	mov	x0, x20
00000000001e0ec0	adrp	x1, 1852 ; 0x91c000
00000000001e0ec4	add	x1, x1, #0xa0b ; literal pool for: "Extr="
00000000001e0ec8	mov	w2, #0x5
00000000001e0ecc	bl	__Z8strnicmpPKcS0_m
00000000001e0ed0	cbz	w0, 0x1e0f24
00000000001e0ed4	add	x2, sp, #0x57
00000000001e0ed8	mov	x0, x20
00000000001e0edc	adrp	x1, 1852 ; 0x91c000
00000000001e0ee0	add	x1, x1, #0xa11 ; literal pool for: "Q+"
00000000001e0ee4	bl	__ZL14IsKnownBooleanPKcS0_Rb
00000000001e0ee8	cbz	w0, 0x1e0f54
00000000001e0eec	ldrb	w8, [sp, #0x57]
00000000001e0ef0	ldr	w9, [x19]
00000000001e0ef4	and	w9, w9, #0xfffffeff
00000000001e0ef8	orr	w8, w9, w8, lsl #8
00000000001e0efc	str	w8, [x19]
00000000001e0f00	b	0x1e0c50
00000000001e0f04	mov	w1, #0x2
00000000001e0f08	ldr	x0, [sp, #0x20]
00000000001e0f0c	bl	__ZN12ccTetDbLogic7SetModeENS_10NormalModeE
00000000001e0f10	ldrsb	w8, [sp, #0x4f]
00000000001e0f14	tbz	w8, #0x1f, 0x1e0c50
00000000001e0f18	ldr	x0, [sp, #0x38]
00000000001e0f1c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001e0f20	b	0x1e0c50
00000000001e0f24	ldrb	w8, [x20, #0x5]
00000000001e0f28	cmp	w8, #0x31
00000000001e0f2c	cset	w9, eq
00000000001e0f30	ldr	w8, [x19]
00000000001e0f34	bfi	w8, w9, #13, #1
00000000001e0f38	str	w8, [x19]
00000000001e0f3c	mov	w9, #0x2001
00000000001e0f40	and	w9, w8, w9
00000000001e0f44	cmp	w9, #0x2, lsl #12
00000000001e0f48	b.ne	0x1e0f84
00000000001e0f4c	and	w8, w8, #0xffffbfff
00000000001e0f50	b	0x1e0f94
00000000001e0f54	add	x2, sp, #0x57
00000000001e0f58	mov	x0, x20
00000000001e0f5c	adrp	x1, 1852 ; 0x91c000
00000000001e0f60	add	x1, x1, #0xa14 ; literal pool for: "C+"
00000000001e0f64	bl	__ZL14IsKnownBooleanPKcS0_Rb
00000000001e0f68	cbz	w0, 0x1e0f9c
; ... (truncated 261 instructions)
```

### `ccSearchOptions::IsTrue(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN15ccSearchOptions6IsTrueERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：89 行

```asm
00000000001e16d8	sub	sp, sp, #0x40
00000000001e16dc	stp	x20, x19, [sp, #0x20]
00000000001e16e0	stp	x29, x30, [sp, #0x30]
00000000001e16e4	add	x29, sp, #0x30
00000000001e16e8	ldrsb	w8, [x0, #0x17]
00000000001e16ec	tbnz	w8, #0x1f, 0x1e1704
00000000001e16f0	ldr	q0, [x0]
00000000001e16f4	str	q0, [sp]
00000000001e16f8	ldr	x8, [x0, #0x10]
00000000001e16fc	str	x8, [sp, #0x10]
00000000001e1700	b	0x1e1710
00000000001e1704	ldp	x1, x2, [x0]
00000000001e1708	mov	x0, sp
00000000001e170c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001e1710	adrp	x1, 1844 ; 0x915000
00000000001e1714	add	x1, x1, #0x6c1 ; literal pool for: " "
00000000001e1718	mov	x0, sp
00000000001e171c	bl	__ZN2cs12str_trimLeftERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPKc
00000000001e1720	adrp	x1, 1844 ; 0x915000
00000000001e1724	add	x1, x1, #0x6c1 ; literal pool for: " "
00000000001e1728	mov	x0, sp
00000000001e172c	bl	__ZN2cs13str_trimRightERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPKc
00000000001e1730	ldrsb	w9, [sp, #0x17]
00000000001e1734	and	w8, w9, #0xff
00000000001e1738	tbnz	w9, #0x1f, 0x1e1780
00000000001e173c	cmp	w8, #0x1
00000000001e1740	b.ne	0x1e1808
00000000001e1744	ldrb	w9, [sp]
00000000001e1748	mov	w19, #0x1
00000000001e174c	cmp	w9, #0x54
00000000001e1750	b.eq	0x1e180c
00000000001e1754	cmp	w9, #0x59
00000000001e1758	b.eq	0x1e17f8
00000000001e175c	cmp	w9, #0x74
00000000001e1760	b.eq	0x1e180c
00000000001e1764	tbnz	w8, #0x7, 0x1e17b0
00000000001e1768	cmp	w8, #0x1
00000000001e176c	b.ne	0x1e1808
00000000001e1770	cmp	w9, #0x79
00000000001e1774	b.ne	0x1e17e8
00000000001e1778	mov	w19, #0x1
00000000001e177c	b	0x1e180c
00000000001e1780	ldr	x9, [sp, #0x8]
00000000001e1784	cmp	x9, #0x1
00000000001e1788	b.ne	0x1e17d4
00000000001e178c	ldr	x9, [sp]
00000000001e1790	ldrb	w9, [x9]
00000000001e1794	mov	w19, #0x1
00000000001e1798	cmp	w9, #0x54
00000000001e179c	b.eq	0x1e17f8
00000000001e17a0	cmp	w9, #0x59
00000000001e17a4	b.eq	0x1e17fc
00000000001e17a8	cmp	w9, #0x74
00000000001e17ac	b.eq	0x1e17f8
00000000001e17b0	ldr	x9, [sp, #0x8]
00000000001e17b4	cmp	x9, #0x1
00000000001e17b8	b.ne	0x1e17d4
00000000001e17bc	ldr	x9, [sp]
00000000001e17c0	ldrb	w10, [x9]
00000000001e17c4	cmp	w10, #0x79
00000000001e17c8	b.ne	0x1e17dc
00000000001e17cc	mov	w19, #0x1
00000000001e17d0	b	0x1e17f8
00000000001e17d4	mov	w19, #0x0
00000000001e17d8	b	0x1e17fc
00000000001e17dc	tbnz	w8, #0x7, 0x1e17ec
00000000001e17e0	cmp	w8, #0x1
00000000001e17e4	b.ne	0x1e1808
00000000001e17e8	mov	x9, sp
00000000001e17ec	ldrb	w9, [x9]
00000000001e17f0	cmp	w9, #0x31
00000000001e17f4	cset	w19, eq
00000000001e17f8	tbz	w8, #0x7, 0x1e180c
00000000001e17fc	ldr	x0, [sp]
00000000001e1800	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001e1804	b	0x1e180c
00000000001e1808	mov	w19, #0x0
00000000001e180c	mov	x0, x19
00000000001e1810	ldp	x29, x30, [sp, #0x30]
00000000001e1814	ldp	x20, x19, [sp, #0x20]
00000000001e1818	add	sp, sp, #0x40
00000000001e181c	ret
00000000001e1820	mov	x19, x0
00000000001e1824	ldrsb	w8, [sp, #0x17]
00000000001e1828	tbz	w8, #0x1f, 0x1e1834
00000000001e182c	ldr	x0, [sp]
00000000001e1830	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001e1834	mov	x0, x19
00000000001e1838	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccSearchOptions::IsFalse(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN15ccSearchOptions7IsFalseERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：89 行

```asm
00000000001e183c	sub	sp, sp, #0x40
00000000001e1840	stp	x20, x19, [sp, #0x20]
00000000001e1844	stp	x29, x30, [sp, #0x30]
00000000001e1848	add	x29, sp, #0x30
00000000001e184c	ldrsb	w8, [x0, #0x17]
00000000001e1850	tbnz	w8, #0x1f, 0x1e1868
00000000001e1854	ldr	q0, [x0]
00000000001e1858	str	q0, [sp]
00000000001e185c	ldr	x8, [x0, #0x10]
00000000001e1860	str	x8, [sp, #0x10]
00000000001e1864	b	0x1e1874
00000000001e1868	ldp	x1, x2, [x0]
00000000001e186c	mov	x0, sp
00000000001e1870	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001e1874	adrp	x1, 1844 ; 0x915000
00000000001e1878	add	x1, x1, #0x6c1 ; literal pool for: " "
00000000001e187c	mov	x0, sp
00000000001e1880	bl	__ZN2cs12str_trimLeftERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPKc
00000000001e1884	adrp	x1, 1844 ; 0x915000
00000000001e1888	add	x1, x1, #0x6c1 ; literal pool for: " "
00000000001e188c	mov	x0, sp
00000000001e1890	bl	__ZN2cs13str_trimRightERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPKc
00000000001e1894	ldrsb	w9, [sp, #0x17]
00000000001e1898	and	w8, w9, #0xff
00000000001e189c	tbnz	w9, #0x1f, 0x1e18e4
00000000001e18a0	cmp	w8, #0x1
00000000001e18a4	b.ne	0x1e196c
00000000001e18a8	ldrb	w9, [sp]
00000000001e18ac	mov	w19, #0x1
00000000001e18b0	cmp	w9, #0x46
00000000001e18b4	b.eq	0x1e1970
00000000001e18b8	cmp	w9, #0x4e
00000000001e18bc	b.eq	0x1e195c
00000000001e18c0	cmp	w9, #0x66
00000000001e18c4	b.eq	0x1e1970
00000000001e18c8	tbnz	w8, #0x7, 0x1e1914
00000000001e18cc	cmp	w8, #0x1
00000000001e18d0	b.ne	0x1e196c
00000000001e18d4	cmp	w9, #0x6e
00000000001e18d8	b.ne	0x1e194c
00000000001e18dc	mov	w19, #0x1
00000000001e18e0	b	0x1e1970
00000000001e18e4	ldr	x9, [sp, #0x8]
00000000001e18e8	cmp	x9, #0x1
00000000001e18ec	b.ne	0x1e1938
00000000001e18f0	ldr	x9, [sp]
00000000001e18f4	ldrb	w9, [x9]
00000000001e18f8	mov	w19, #0x1
00000000001e18fc	cmp	w9, #0x46
00000000001e1900	b.eq	0x1e195c
00000000001e1904	cmp	w9, #0x4e
00000000001e1908	b.eq	0x1e1960
00000000001e190c	cmp	w9, #0x66
00000000001e1910	b.eq	0x1e195c
00000000001e1914	ldr	x9, [sp, #0x8]
00000000001e1918	cmp	x9, #0x1
00000000001e191c	b.ne	0x1e1938
00000000001e1920	ldr	x9, [sp]
00000000001e1924	ldrb	w10, [x9]
00000000001e1928	cmp	w10, #0x6e
00000000001e192c	b.ne	0x1e1940
00000000001e1930	mov	w19, #0x1
00000000001e1934	b	0x1e195c
00000000001e1938	mov	w19, #0x0
00000000001e193c	b	0x1e1960
00000000001e1940	tbnz	w8, #0x7, 0x1e1950
00000000001e1944	cmp	w8, #0x1
00000000001e1948	b.ne	0x1e196c
00000000001e194c	mov	x9, sp
00000000001e1950	ldrb	w9, [x9]
00000000001e1954	cmp	w9, #0x30
00000000001e1958	cset	w19, eq
00000000001e195c	tbz	w8, #0x7, 0x1e1970
00000000001e1960	ldr	x0, [sp]
00000000001e1964	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001e1968	b	0x1e1970
00000000001e196c	mov	w19, #0x0
00000000001e1970	mov	x0, x19
00000000001e1974	ldp	x29, x30, [sp, #0x30]
00000000001e1978	ldp	x20, x19, [sp, #0x20]
00000000001e197c	add	sp, sp, #0x40
00000000001e1980	ret
00000000001e1984	mov	x19, x0
00000000001e1988	ldrsb	w8, [sp, #0x17]
00000000001e198c	tbz	w8, #0x1f, 0x1e1998
00000000001e1990	ldr	x0, [sp]
00000000001e1994	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001e1998	mov	x0, x19
00000000001e199c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccSearchOptions::MakeSane()`

- **符号原名**：`__ZN15ccSearchOptions8MakeSaneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：67 行

```asm
00000000001e153c	ldr	w8, [x0, #0x4]
00000000001e1540	cmp	w8, #0xa
00000000001e1544	b.ge	0x1e1550
00000000001e1548	mov	w8, #0xa
00000000001e154c	b	0x1e155c
00000000001e1550	cmp	w8, #0x65
00000000001e1554	b.lo	0x1e1560
00000000001e1558	mov	w8, #0x64
00000000001e155c	str	w8, [x0, #0x4]
00000000001e1560	ldr	w8, [x0]
00000000001e1564	ldr	w9, [x0, #0x18]
00000000001e1568	tbz	w8, #0x0, 0x1e1584
00000000001e156c	ldr	w10, [x0, #0x1c]
00000000001e1570	and	w9, w9, #0xfffcffff
00000000001e1574	orr	w9, w9, #0x20000
00000000001e1578	and	w10, w10, #0xfffcffff
00000000001e157c	orr	w10, w10, #0x20000
00000000001e1580	stp	w9, w10, [x0, #0x18]
00000000001e1584	tst	w9, #0x38000
00000000001e1588	b.eq	0x1e1598
00000000001e158c	ldr	w9, [x0, #0x1c]
00000000001e1590	tst	w9, #0x38000
00000000001e1594	b.ne	0x1e15b4
00000000001e1598	adrp	x10, 2068 ; 0x9f5000
00000000001e159c	ldr	w9, [x10, #0x518]
00000000001e15a0	cbnz	w9, 0x1e15b0
00000000001e15a4	mov	w9, #0xf531
00000000001e15a8	str	w9, [x10, #0x518]
00000000001e15ac	ldr	w8, [x0]
00000000001e15b0	stp	w9, w9, [x0, #0x18]
00000000001e15b4	and	w9, w8, #0x10001
00000000001e15b8	mov	w10, #0x2300
00000000001e15bc	orr	w10, w8, w10
00000000001e15c0	cmp	w9, #0x10, lsl #12
00000000001e15c4	csel	w8, w10, w8, eq
00000000001e15c8	and	w13, w8, #0x3
00000000001e15cc	orr	w10, w8, #0x80000
00000000001e15d0	cmp	w13, #0x2
00000000001e15d4	csel	w8, w10, w8, eq
00000000001e15d8	mov	w10, #0x1009
00000000001e15dc	and	w10, w8, w10
00000000001e15e0	and	w11, w8, #0xffffefff
00000000001e15e4	mov	w12, #0x1008
00000000001e15e8	cmp	w10, w12
00000000001e15ec	csel	w8, w11, w8, eq
00000000001e15f0	and	w11, w8, #0xfdffffff
00000000001e15f4	mov	w12, #0x9
00000000001e15f8	ands	w12, w8, w12
00000000001e15fc	csel	w8, w8, w11, eq
00000000001e1600	mov	w11, #0x2001
00000000001e1604	and	w11, w8, w11
00000000001e1608	cmp	w13, #0x2
00000000001e160c	b.eq	0x1e1634
00000000001e1610	cbnz	w12, 0x1e1634
00000000001e1614	cmp	w9, #0x10, lsl #12
00000000001e1618	b.eq	0x1e1634
00000000001e161c	mov	w9, #0x1008
00000000001e1620	cmp	w10, w9
00000000001e1624	b.eq	0x1e1634
00000000001e1628	cmp	w11, #0x2, lsl #12
00000000001e162c	b.eq	0x1e1634
00000000001e1630	ret
00000000001e1634	orr	w9, w8, #0x4000
00000000001e1638	cmp	w11, #0x2, lsl #12
00000000001e163c	csel	w8, w9, w8, eq
00000000001e1640	str	w8, [x0]
00000000001e1644	ret
```

### `ccSearchOptions::operator==(ccSearchOptions const&) const`

- **符号原名**：`__ZNK15ccSearchOptionseqERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：53 行

```asm
00000000001dfce0	stp	x20, x19, [sp, #-0x20]!
00000000001dfce4	stp	x29, x30, [sp, #0x10]
00000000001dfce8	add	x29, sp, #0x10
00000000001dfcec	mov	x19, x1
00000000001dfcf0	mov	x20, x0
00000000001dfcf4	ldr	w8, [x0]
00000000001dfcf8	ldr	w9, [x1]
00000000001dfcfc	tbz	w8, #0x0, 0x1dfd14
00000000001dfd00	tbz	w9, #0x0, 0x1dfd14
00000000001dfd04	ubfx	w10, w8, #2, #1
00000000001dfd08	and	w11, w9, #0x4
00000000001dfd0c	cmp	w10, w11, lsr #2
00000000001dfd10	b.eq	0x1dfda4
00000000001dfd14	cmp	w8, w9
00000000001dfd18	b.ne	0x1dfd9c
00000000001dfd1c	and	w8, w8, #0x3
00000000001dfd20	cmp	w8, #0x2
00000000001dfd24	b.ne	0x1dfd38
00000000001dfd28	ldr	w8, [x20, #0x4]
00000000001dfd2c	ldr	w9, [x19, #0x4]
00000000001dfd30	cmp	w8, w9
00000000001dfd34	b.ne	0x1dfd9c
00000000001dfd38	ldr	w8, [x20, #0x8]
00000000001dfd3c	ldr	w9, [x19, #0x8]
00000000001dfd40	cmp	w8, w9
00000000001dfd44	b.ne	0x1dfd9c
00000000001dfd48	ldr	w8, [x20, #0xc]
00000000001dfd4c	ldr	w9, [x19, #0xc]
00000000001dfd50	cmp	w8, w9
00000000001dfd54	b.ne	0x1dfd9c
00000000001dfd58	ldr	w8, [x20, #0x10]
00000000001dfd5c	ldr	w9, [x19, #0x10]
00000000001dfd60	cmp	w8, w9
00000000001dfd64	b.ne	0x1dfd9c
00000000001dfd68	ldr	w8, [x20, #0x14]
00000000001dfd6c	ldr	w9, [x19, #0x14]
00000000001dfd70	cmp	w8, w9
00000000001dfd74	b.ne	0x1dfd9c
00000000001dfd78	add	x0, x20, #0x18
00000000001dfd7c	add	x1, x19, #0x18
00000000001dfd80	bl	__ZNK12ccTetDbLogiceqERKS_
00000000001dfd84	cbz	w0, 0x1dfda8
00000000001dfd88	add	x0, x20, #0x1c
00000000001dfd8c	add	x1, x19, #0x1c
00000000001dfd90	ldp	x29, x30, [sp, #0x10]
00000000001dfd94	ldp	x20, x19, [sp], #0x20
00000000001dfd98	b	__ZNK12ccTetDbLogiceqERKS_
00000000001dfd9c	mov	w0, #0x0
00000000001dfda0	b	0x1dfda8
00000000001dfda4	mov	w0, #0x1
00000000001dfda8	ldp	x29, x30, [sp, #0x10]
00000000001dfdac	ldp	x20, x19, [sp], #0x20
00000000001dfdb0	ret
```

### `ccSearchOptions::Serialize(csBinaryStream&, ccErr**)`

- **符号原名**：`__ZN15ccSearchOptions9SerializeER14csBinaryStreamPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：51 行

```asm
00000000001e1470	sub	sp, sp, #0x40
00000000001e1474	stp	x20, x19, [sp, #0x20]
00000000001e1478	stp	x29, x30, [sp, #0x30]
00000000001e147c	add	x29, sp, #0x30
00000000001e1480	mov	x20, x1
00000000001e1484	mov	x19, x0
00000000001e1488	ldrb	w8, [x1, #0x10]
00000000001e148c	tbnz	w8, #0x1, 0x1e14c4
00000000001e1490	stp	xzr, xzr, [sp, #0x8]
00000000001e1494	str	xzr, [sp, #0x18]
00000000001e1498	add	x1, sp, #0x8
00000000001e149c	mov	x0, x20
00000000001e14a0	bl	__ZN14csBinaryStreamrsERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001e14a4	add	x1, sp, #0x8
00000000001e14a8	mov	x0, x19
00000000001e14ac	bl	__ZN15ccSearchOptions8FromTextERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPP5ccErr
00000000001e14b0	mov	x19, x0
00000000001e14b4	ldrsb	w8, [sp, #0x1f]
00000000001e14b8	tbnz	w8, #0x1f, 0x1e14f4
00000000001e14bc	cbnz	w19, 0x1e1500
00000000001e14c0	b	0x1e1508
00000000001e14c4	add	x8, sp, #0x8
00000000001e14c8	mov	x0, x19
00000000001e14cc	mov	w1, #0x1
00000000001e14d0	bl	__ZNK15ccSearchOptions4TextEb
00000000001e14d4	add	x1, sp, #0x8
00000000001e14d8	mov	x0, x20
00000000001e14dc	bl	__ZN14csBinaryStreamlsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001e14e0	ldrsb	w8, [sp, #0x1f]
00000000001e14e4	tbz	w8, #0x1f, 0x1e1500
00000000001e14e8	ldr	x0, [sp, #0x8]
00000000001e14ec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001e14f0	b	0x1e1500
00000000001e14f4	ldr	x0, [sp, #0x8]
00000000001e14f8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001e14fc	cbz	w19, 0x1e1508
00000000001e1500	mov	w0, #0x1
00000000001e1504	b	0x1e150c
00000000001e1508	mov	w0, #0x0
00000000001e150c	ldp	x29, x30, [sp, #0x30]
00000000001e1510	ldp	x20, x19, [sp, #0x20]
00000000001e1514	add	sp, sp, #0x40
00000000001e1518	ret
00000000001e151c	b	0x1e1520
00000000001e1520	mov	x19, x0
00000000001e1524	ldrsb	w8, [sp, #0x1f]
00000000001e1528	tbz	w8, #0x1f, 0x1e1534
00000000001e152c	ldr	x0, [sp, #0x8]
00000000001e1530	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001e1534	mov	x0, x19
00000000001e1538	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccSearchOptions::SetDefaults(bool, bool)`

- **符号原名**：`__ZN15ccSearchOptions11SetDefaultsEbb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：45 行

```asm
00000000001dfdb4	stp	x20, x19, [sp, #-0x20]!
00000000001dfdb8	stp	x29, x30, [sp, #0x10]
00000000001dfdbc	add	x29, sp, #0x10
00000000001dfdc0	mov	x19, x0
00000000001dfdc4	adrp	x8, 1918 ; 0x95d000
00000000001dfdc8	ldr	d0, [x8, #0x830]
00000000001dfdcc	str	d0, [x0]
00000000001dfdd0	mov	w8, #0xea60
00000000001dfdd4	str	w8, [x0, #0x8]
00000000001dfdd8	adrp	x9, 2070 ; 0x9f5000
00000000001dfddc	ldr	w8, [x9, #0x518]
00000000001dfde0	cbz	w8, 0x1dfdec
00000000001dfde4	mov	w9, #0x0
00000000001dfde8	b	0x1dfdfc
00000000001dfdec	mov	w8, #0xf531
00000000001dfdf0	str	w8, [x9, #0x518]
00000000001dfdf4	ldr	w9, [x19]
00000000001dfdf8	and	w9, w9, #0xffc00001
00000000001dfdfc	stp	w8, w8, [x19, #0x18]
00000000001dfe00	mov	w8, #0x48c8
00000000001dfe04	movk	w8, #0xc, lsl #16
00000000001dfe08	add	w10, w8, #0x6f8
00000000001dfe0c	cmp	w1, #0x0
00000000001dfe10	csel	w8, w8, w10, ne
00000000001dfe14	orr	w8, w8, w9
00000000001dfe18	str	w8, [x19]
00000000001dfe1c	bl	__Z6ccGlobv
00000000001dfe20	ldrb	w8, [x0, #0x2d0]
00000000001dfe24	ldr	w9, [x19]
00000000001dfe28	and	w9, w9, #0xffbfffff
00000000001dfe2c	orr	w8, w9, w8, lsl #22
00000000001dfe30	str	w8, [x19]
00000000001dfe34	bl	__Z6ccGlobv
00000000001dfe38	ldrb	w8, [x0, #0x2d1]
00000000001dfe3c	ldr	w9, [x19]
00000000001dfe40	mov	w10, #-0x2800001
00000000001dfe44	and	w9, w9, w10
00000000001dfe48	orr	w8, w9, w8, lsl #23
00000000001dfe4c	str	w8, [x19]
00000000001dfe50	stp	wzr, wzr, [x19, #0xc]
00000000001dfe54	mov	w8, #-0x1
00000000001dfe58	str	w8, [x19, #0x14]
00000000001dfe5c	ldp	x29, x30, [sp, #0x10]
00000000001dfe60	ldp	x20, x19, [sp], #0x20
00000000001dfe64	ret
```

### `ccSearchOptions::GetOptionsForIdentity()`

- **符号原名**：`__ZN15ccSearchOptions21GetOptionsForIdentityEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
00000000001e1648	stp	x20, x19, [sp, #-0x20]!
00000000001e164c	stp	x29, x30, [sp, #0x10]
00000000001e1650	add	x29, sp, #0x10
00000000001e1654	mov	x19, x8
00000000001e1658	movi	d0, #0xffffffff00000000
00000000001e165c	str	d0, [x8, #0x10]
00000000001e1660	adrp	x20, 2068 ; 0x9f5000
00000000001e1664	ldr	w8, [x20, #0x518]
00000000001e1668	cbnz	w8, 0x1e1674
00000000001e166c	mov	w8, #0xf531
00000000001e1670	str	w8, [x20, #0x518]
00000000001e1674	stp	w8, w8, [x19, #0x18]
00000000001e1678	mov	x0, x19
00000000001e167c	mov	w1, #0x0
00000000001e1680	mov	w2, #0x0
00000000001e1684	bl	__ZN15ccSearchOptions11SetDefaultsEbb
00000000001e1688	ldr	w8, [x19]
00000000001e168c	mov	w9, #0x5
00000000001e1690	movk	w9, #0xfcfe, lsl #16
00000000001e1694	and	w8, w8, w9
00000000001e1698	mov	w9, #0xd8
00000000001e169c	orr	w8, w8, w9
00000000001e16a0	str	w8, [x19]
00000000001e16a4	ldr	w8, [x20, #0x518]
00000000001e16a8	cbnz	w8, 0x1e16b4
00000000001e16ac	mov	w8, #0xf531
00000000001e16b0	str	w8, [x20, #0x518]
00000000001e16b4	ldr	d0, [x19, #0x18]
00000000001e16b8	movi.2s	v1, #0x3, lsl #16
00000000001e16bc	and.8b	v0, v0, v1
00000000001e16c0	dup.2s	v1, w8
00000000001e16c4	orr.8b	v0, v0, v1
00000000001e16c8	str	d0, [x19, #0x18]
00000000001e16cc	ldp	x29, x30, [sp, #0x10]
00000000001e16d0	ldp	x20, x19, [sp], #0x20
00000000001e16d4	ret
```

### `ccSearchOptions::IdentityMode(bool)`

- **符号原名**：`__ZN15ccSearchOptions12IdentityModeEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
000000000005219c	stp	x22, x21, [sp, #-0x30]!
00000000000521a0	stp	x20, x19, [sp, #0x10]
00000000000521a4	stp	x29, x30, [sp, #0x20]
00000000000521a8	add	x29, sp, #0x20
00000000000521ac	mov	x21, x1
00000000000521b0	mov	x19, x0
00000000000521b4	mov	x20, x0
00000000000521b8	ldr	w8, [x20], #0x18
00000000000521bc	and	w8, w8, #0xfffffffe
00000000000521c0	orr	w8, w8, w1
00000000000521c4	str	w8, [x19], #0x1c
00000000000521c8	mov	x0, x20
00000000000521cc	bl	__ZN12ccTetDbLogic7LiteralEb
00000000000521d0	mov	x0, x19
00000000000521d4	mov	x1, x21
00000000000521d8	bl	__ZN12ccTetDbLogic7LiteralEb
00000000000521dc	cbz	w21, 0x52204
00000000000521e0	mov	x0, x20
00000000000521e4	mov	w1, #0x0
00000000000521e8	bl	__ZN12ccTetDbLogic6IgnoreEb
00000000000521ec	mov	x0, x19
00000000000521f0	mov	w1, #0x0
00000000000521f4	ldp	x29, x30, [sp, #0x20]
00000000000521f8	ldp	x20, x19, [sp, #0x10]
00000000000521fc	ldp	x22, x21, [sp], #0x30
0000000000052200	b	__ZN12ccTetDbLogic6IgnoreEb
0000000000052204	ldp	x29, x30, [sp, #0x20]
0000000000052208	ldp	x20, x19, [sp, #0x10]
000000000005220c	ldp	x22, x21, [sp], #0x30
0000000000052210	ret
```

### `ccSearchOptions::ccSearchOptions(bool)`

- **符号原名**：`__ZN15ccSearchOptionsC2Eb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
0000000000471030	stp	x20, x19, [sp, #-0x20]!
0000000000471034	stp	x29, x30, [sp, #0x10]
0000000000471038	add	x29, sp, #0x10
000000000047103c	mov	x19, x1
0000000000471040	mov	x20, x0
0000000000471044	movi	d0, #0xffffffff00000000
0000000000471048	str	d0, [x0, #0x10]
000000000047104c	add	x0, x0, #0x18
0000000000471050	bl	0x573898 ; symbol stub for: __ZN12ccTetDbLogicC1Ev
0000000000471054	add	x0, x20, #0x1c
0000000000471058	bl	0x573898 ; symbol stub for: __ZN12ccTetDbLogicC1Ev
000000000047105c	mov	x0, x20
0000000000471060	mov	x1, x19
0000000000471064	mov	w2, #0x0
0000000000471068	bl	0x573af0 ; symbol stub for: __ZN15ccSearchOptions11SetDefaultsEbb
000000000047106c	mov	x0, x20
0000000000471070	ldp	x29, x30, [sp, #0x10]
0000000000471074	ldp	x20, x19, [sp], #0x20
0000000000471078	ret
```

### `ccSearchOptions::ccSearchOptions(bool)`

- **符号原名**：`__ZN15ccSearchOptionsC2Eb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
0000000000047418	stp	x20, x19, [sp, #-0x20]!
000000000004741c	stp	x29, x30, [sp, #0x10]
0000000000047420	add	x29, sp, #0x10
0000000000047424	mov	x19, x1
0000000000047428	mov	x20, x0
000000000004742c	movi	d0, #0xffffffff00000000
0000000000047430	str	d0, [x0, #0x10]
0000000000047434	add	x0, x0, #0x18
0000000000047438	bl	__ZN12ccTetDbLogicC1Ev
000000000004743c	add	x0, x20, #0x1c
0000000000047440	bl	__ZN12ccTetDbLogicC1Ev
0000000000047444	mov	x0, x20
0000000000047448	mov	x1, x19
000000000004744c	mov	w2, #0x0
0000000000047450	bl	__ZN15ccSearchOptions11SetDefaultsEbb
0000000000047454	mov	x0, x20
0000000000047458	ldp	x29, x30, [sp, #0x10]
000000000004745c	ldp	x20, x19, [sp], #0x20
0000000000047460	ret
```

### `ccSearchOptions::ccSearchOptions(ccSearchOptions const&)`

- **符号原名**：`__ZN15ccSearchOptionsC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
00000000000f09a8	stp	x20, x19, [sp, #-0x20]!
00000000000f09ac	stp	x29, x30, [sp, #0x10]
00000000000f09b0	add	x29, sp, #0x10
00000000000f09b4	mov	x19, x1
00000000000f09b8	mov	x20, x0
00000000000f09bc	movi	d0, #0xffffffff00000000
00000000000f09c0	str	d0, [x0, #0x10]
00000000000f09c4	add	x0, x0, #0x18
00000000000f09c8	bl	__ZN12ccTetDbLogicC1Ev
00000000000f09cc	add	x0, x20, #0x1c
00000000000f09d0	bl	__ZN12ccTetDbLogicC1Ev
00000000000f09d4	mov	x0, x20
00000000000f09d8	mov	x1, x19
00000000000f09dc	bl	__ZN15ccSearchOptionsaSERKS_
00000000000f09e0	mov	x0, x20
00000000000f09e4	ldp	x29, x30, [sp, #0x10]
00000000000f09e8	ldp	x20, x19, [sp], #0x20
00000000000f09ec	ret
```

### `ccSearchOptions::operator=(ccSearchOptions const&)`

- **符号原名**：`__ZN15ccSearchOptionsaSERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
00000000001dfcbc	ldr	q0, [x1]
00000000001dfcc0	str	q0, [x0]
00000000001dfcc4	ldr	d0, [x1, #0x10]
00000000001dfcc8	str	d0, [x0, #0x10]
00000000001dfccc	ldr	w8, [x1, #0x18]
00000000001dfcd0	str	w8, [x0, #0x18]
00000000001dfcd4	ldr	w8, [x1, #0x1c]
00000000001dfcd8	str	w8, [x0, #0x1c]
00000000001dfcdc	ret
```


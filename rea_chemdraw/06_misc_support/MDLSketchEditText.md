# 类反汇编规范：`MDLSketchEditText`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDLSketchEditText::Write(MDLSketchFormat, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 2142 | Complex |
| `MDLSketchEditText::~MDLSketchEditText()` | 22 | Medium |
| `MDLSketchEditText::~MDLSketchEditText()` | 23 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDLSketchEditText::Write(MDLSketchFormat, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK17MDLSketchEditText5WriteE15MDLSketchFormatRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：2142 行

```asm
0000000000753c7c	stp	x28, x27, [sp, #-0x60]!
0000000000753c80	stp	x26, x25, [sp, #0x10]
0000000000753c84	stp	x24, x23, [sp, #0x20]
0000000000753c88	stp	x22, x21, [sp, #0x30]
0000000000753c8c	stp	x20, x19, [sp, #0x40]
0000000000753c90	stp	x29, x30, [sp, #0x50]
0000000000753c94	add	x29, sp, #0x50
0000000000753c98	sub	sp, sp, #0x230
0000000000753c9c	mov	x23, x1
0000000000753ca0	mov	x20, x0
0000000000753ca4	str	x8, [sp, #0x10]
0000000000753ca8	adrp	x1, 450 ; 0x915000
0000000000753cac	add	x1, x1, #0x2f9 ; literal pool for: ""
0000000000753cb0	sub	x0, x29, #0x70
0000000000753cb4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000753cb8	cmp	w23, #0x2
0000000000753cbc	b.eq	0x753cec
0000000000753cc0	cmp	w23, #0x1
0000000000753cc4	b.eq	0x754a98
0000000000753cc8	cbnz	w23, 0x755a30
0000000000753ccc	sub	x0, x29, #0x70
0000000000753cd0	mov	w1, #0x12
0000000000753cd4	mov	w2, #0x0
0000000000753cd8	bl	0x888d4c ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6resizeEmc
0000000000753cdc	ldrsb	w8, [x20, #0x47]
0000000000753ce0	tbnz	w8, #0x1f, 0x754ab8
0000000000753ce4	and	x8, x8, #0xff
0000000000753ce8	b	0x754abc
0000000000753cec	ldrb	w8, [x20, #0x48]
0000000000753cf0	eor	w2, w8, #0x1
0000000000753cf4	sub	x8, x29, #0x88
0000000000753cf8	mov	w1, #0x2
0000000000753cfc	bl	__ZNK12MDLSketchObj9WriteByteE15MDLSketchFormati
0000000000753d00	adrp	x1, 450 ; 0x915000
0000000000753d04	add	x1, x1, #0x6c1 ; literal pool for: " "
0000000000753d08	sub	x0, x29, #0x88
0000000000753d0c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000753d10	ldr	q0, [x0]
0000000000753d14	ldr	x8, [x0, #0x10]
0000000000753d18	str	x8, [sp, #0xc0]
0000000000753d1c	str	q0, [sp, #0xb0]
0000000000753d20	stp	xzr, xzr, [x0, #0x8]
0000000000753d24	str	xzr, [x0]
0000000000753d28	ldrb	w8, [sp, #0xc7]
0000000000753d2c	sxtb	w9, w8
0000000000753d30	ldp	x10, x11, [sp, #0xb0]
0000000000753d34	cmp	w9, #0x0
0000000000753d38	add	x9, sp, #0xb0
0000000000753d3c	csel	x1, x10, x9, lt
0000000000753d40	csel	x2, x11, x8, lt
0000000000753d44	sub	x0, x29, #0x70
0000000000753d48	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000753d4c	ldrsb	w8, [sp, #0xc7]
0000000000753d50	tbz	w8, #0x1f, 0x753d5c
0000000000753d54	ldr	x0, [sp, #0xb0]
0000000000753d58	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000753d5c	ldursb	w8, [x29, #-0x71]
0000000000753d60	tbz	w8, #0x1f, 0x753d6c
0000000000753d64	ldur	x0, [x29, #-0x88]
0000000000753d68	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000753d6c	ldr	w8, [x20, #0x4c]
0000000000753d70	add	w8, w8, #0x1
0000000000753d74	cmp	w8, #0x3
0000000000753d78	b.hs	0x753d90
0000000000753d7c	adrp	x9, 644 ; 0x9d7000
0000000000753d80	add	x9, x9, #0xdf8
0000000000753d84	ldr	x1, [x9, w8, sxtw #3]
0000000000753d88	sub	x0, x29, #0x70
0000000000753d8c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000753d90	add	x19, sp, #0xb0
0000000000753d94	add	x8, sp, #0xb0
0000000000753d98	bl	__Z10GetTextEOLv
0000000000753d9c	ldrb	w8, [sp, #0xc7]
0000000000753da0	sxtb	w9, w8
0000000000753da4	ldp	x10, x11, [sp, #0xb0]
0000000000753da8	cmp	w9, #0x0
0000000000753dac	csel	x1, x10, x19, lt
0000000000753db0	csel	x2, x11, x8, lt
0000000000753db4	sub	x0, x29, #0x70
0000000000753db8	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000753dbc	ldrsb	w8, [sp, #0xc7]
0000000000753dc0	tbz	w8, #0x1f, 0x753dcc
0000000000753dc4	ldr	x0, [sp, #0xb0]
0000000000753dc8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000753dcc	adrp	x1, 510 ; 0x951000
0000000000753dd0	add	x1, x1, #0x13f ; literal pool for: "{\\rtf1\\defformat\\mac"
0000000000753dd4	sub	x0, x29, #0x70
0000000000753dd8	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000753ddc	add	x19, sp, #0xb0
0000000000753de0	add	x8, sp, #0xb0
0000000000753de4	bl	__Z10GetTextEOLv
0000000000753de8	ldrb	w8, [sp, #0xc7]
0000000000753dec	sxtb	w9, w8
0000000000753df0	ldp	x10, x11, [sp, #0xb0]
0000000000753df4	cmp	w9, #0x0
0000000000753df8	csel	x1, x10, x19, lt
0000000000753dfc	csel	x2, x11, x8, lt
0000000000753e00	sub	x0, x29, #0x70
0000000000753e04	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000753e08	str	w23, [sp, #0xc]
0000000000753e0c	ldrsb	w8, [sp, #0xc7]
0000000000753e10	tbz	w8, #0x1f, 0x753e1c
0000000000753e14	ldr	x0, [sp, #0xb0]
0000000000753e18	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000753e1c	sub	x8, x29, #0x88
0000000000753e20	add	x19, x8, #0x8
0000000000753e24	stp	xzr, xzr, [x29, #-0x80]
0000000000753e28	stur	x19, [x29, #-0x88]
0000000000753e2c	ldp	x23, x8, [x20, #0x50]
0000000000753e30	cmp	x23, x8
0000000000753e34	b.eq	0x753e8c
0000000000753e38	adrp	x21, 593 ; 0x9a4000
0000000000753e3c	ldr	x21, [x21, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000753e40	add	x22, x23, #0x8
0000000000753e44	sub	x0, x29, #0x88
0000000000753e48	mov	x1, x22
0000000000753e4c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
0000000000753e50	cmp	x19, x0
0000000000753e54	b.ne	0x753e7c
0000000000753e58	ldur	x24, [x29, #-0x78]
0000000000753e5c	str	x22, [sp, #0xb0]
0000000000753e60	sub	x0, x29, #0x88
0000000000753e64	add	x3, sp, #0xb0
0000000000753e68	sub	x4, x29, #0xa0
0000000000753e6c	mov	x1, x22
0000000000753e70	mov	x2, x21
0000000000753e74	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000753e78	str	w24, [x0, #0x38]
0000000000753e7c	add	x23, x23, #0x38
0000000000753e80	ldr	x8, [x20, #0x58]
0000000000753e84	cmp	x23, x8
0000000000753e88	b.ne	0x753e40
0000000000753e8c	adrp	x1, 469 ; 0x928000
0000000000753e90	add	x1, x1, #0x41f ; literal pool for: "{\\fonttbl"
0000000000753e94	sub	x0, x29, #0x70
0000000000753e98	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000753e9c	add	x21, sp, #0xb0
0000000000753ea0	add	x8, sp, #0xb0
0000000000753ea4	bl	__Z10GetTextEOLv
0000000000753ea8	ldrb	w8, [sp, #0xc7]
0000000000753eac	sxtb	w9, w8
0000000000753eb0	ldp	x10, x11, [sp, #0xb0]
0000000000753eb4	cmp	w9, #0x0
0000000000753eb8	csel	x1, x10, x21, lt
0000000000753ebc	csel	x2, x11, x8, lt
0000000000753ec0	sub	x0, x29, #0x70
0000000000753ec4	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000753ec8	ldrsb	w8, [sp, #0xc7]
0000000000753ecc	tbz	w8, #0x1f, 0x753ed8
0000000000753ed0	ldr	x0, [sp, #0xb0]
0000000000753ed4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000753ed8	ldur	x27, [x29, #-0x88]
0000000000753edc	cmp	x27, x19
0000000000753ee0	b.eq	0x7540a8
0000000000753ee4	add	x9, sp, #0xb0
0000000000753ee8	add	x21, x9, #0x8
0000000000753eec	adrp	x8, 645 ; 0x9d8000
0000000000753ef0	add	x8, x8, #0x6c8
0000000000753ef4	ldr	x28, [x8]
0000000000753ef8	ldr	x22, [x8, #0x18]
0000000000753efc	add	x24, x9, #0x70
0000000000753f00	sub	x26, x29, #0xa0
0000000000753f04	adrp	x8, 645 ; 0x9d8000
0000000000753f08	add	x8, x8, #0x750
0000000000753f0c	add	x23, x8, #0x10
0000000000753f10	adrp	x25, 510 ; 0x951000
0000000000753f14	add	x25, x25, #0x15e ; literal pool for: ";}"
0000000000753f18	add	x0, sp, #0xb0
0000000000753f1c	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
0000000000753f20	add	x0, sp, #0xb0
0000000000753f24	adrp	x1, 510 ; 0x951000
0000000000753f28	add	x1, x1, #0x154 ; literal pool for: "{\\f"
0000000000753f2c	mov	w2, #0x3
0000000000753f30	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000753f34	ldr	w1, [x27, #0x38]
0000000000753f38	add	x0, sp, #0xb0
0000000000753f3c	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
0000000000753f40	add	x0, sp, #0xb0
0000000000753f44	adrp	x1, 510 ; 0x951000
0000000000753f48	add	x1, x1, #0x158 ; literal pool for: "\\nil "
0000000000753f4c	mov	w2, #0x5
0000000000753f50	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000753f54	add	x8, x27, #0x20
0000000000753f58	ldrb	w9, [x27, #0x37]
0000000000753f5c	sxtb	w10, w9
0000000000753f60	ldp	x11, x12, [x27, #0x20]
0000000000753f64	cmp	w10, #0x0
0000000000753f68	csel	x1, x11, x8, lt
0000000000753f6c	csel	x2, x12, x9, lt
0000000000753f70	add	x0, sp, #0xb0
0000000000753f74	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000753f78	add	x0, sp, #0xb0
0000000000753f7c	mov	x1, x25
0000000000753f80	mov	w2, #0x2
0000000000753f84	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000753f88	sub	x8, x29, #0xc0
0000000000753f8c	mov	x0, x21
0000000000753f90	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
0000000000753f94	add	x8, sp, #0x90
0000000000753f98	bl	__Z10GetTextEOLv
0000000000753f9c	ldrb	w8, [sp, #0xa7]
0000000000753fa0	sxtb	w9, w8
0000000000753fa4	ldp	x10, x11, [sp, #0x90]
0000000000753fa8	cmp	w9, #0x0
0000000000753fac	add	x9, sp, #0x90
0000000000753fb0	csel	x1, x10, x9, lt
0000000000753fb4	csel	x2, x11, x8, lt
0000000000753fb8	sub	x0, x29, #0xc0
0000000000753fbc	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000753fc0	ldr	q0, [x0]
0000000000753fc4	ldr	x8, [x0, #0x10]
0000000000753fc8	stur	x8, [x29, #-0x90]
0000000000753fcc	stur	q0, [x29, #-0xa0]
0000000000753fd0	stp	xzr, xzr, [x0, #0x8]
0000000000753fd4	str	xzr, [x0]
0000000000753fd8	ldurb	w8, [x29, #-0x89]
0000000000753fdc	sxtb	w9, w8
0000000000753fe0	ldp	x10, x11, [x29, #-0xa0]
0000000000753fe4	cmp	w9, #0x0
0000000000753fe8	csel	x1, x10, x26, lt
0000000000753fec	csel	x2, x11, x8, lt
0000000000753ff0	sub	x0, x29, #0x70
0000000000753ff4	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000753ff8	ldursb	w8, [x29, #-0x89]
0000000000753ffc	tbz	w8, #0x1f, 0x754008
0000000000754000	ldur	x0, [x29, #-0xa0]
0000000000754004	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000754008	ldrsb	w8, [sp, #0xa7]
000000000075400c	tbz	w8, #0x1f, 0x754018
0000000000754010	ldr	x0, [sp, #0x90]
0000000000754014	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000754018	ldursb	w8, [x29, #-0xa9]
000000000075401c	tbz	w8, #0x1f, 0x754028
0000000000754020	ldur	x0, [x29, #-0xc0]
0000000000754024	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000754028	str	x28, [sp, #0xb0]
000000000075402c	ldur	x8, [x28, #-0x18]
0000000000754030	add	x9, sp, #0xb0
0000000000754034	str	x22, [x9, x8]
0000000000754038	str	x23, [sp, #0xb8]
000000000075403c	ldrsb	w8, [sp, #0x10f]
0000000000754040	tbz	w8, #0x1f, 0x75404c
0000000000754044	ldr	x0, [sp, #0xf8]
0000000000754048	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075404c	mov	x0, x21
0000000000754050	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
0000000000754054	adrp	x8, 644 ; 0x9d8000
0000000000754058	add	x8, x8, #0x6c8
000000000075405c	add	x1, x8, #0x8
0000000000754060	add	x0, sp, #0xb0
; ... (truncated 1892 instructions)
```

### `MDLSketchEditText::~MDLSketchEditText()`

- **符号原名**：`__ZN17MDLSketchEditTextD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
0000000000759124	sub	sp, sp, #0x30
0000000000759128	stp	x20, x19, [sp, #0x10]
000000000075912c	stp	x29, x30, [sp, #0x20]
0000000000759130	add	x29, sp, #0x20
0000000000759134	mov	x19, x0
0000000000759138	adrp	x8, 638 ; 0x9d7000
000000000075913c	add	x8, x8, #0x808
0000000000759140	str	x8, [x0]
0000000000759144	add	x8, x0, #0x50
0000000000759148	str	x8, [sp, #0x8]
000000000075914c	add	x0, sp, #0x8
0000000000759150	bl	__ZNSt3__16vectorI11StyleStructNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000759154	ldrsb	w8, [x19, #0x47]
0000000000759158	tbz	w8, #0x1f, 0x759164
000000000075915c	ldr	x0, [x19, #0x30]
0000000000759160	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000759164	mov	x0, x19
0000000000759168	bl	__ZN12MDLSketchObjD2Ev
000000000075916c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000759170	ldp	x29, x30, [sp, #0x20]
0000000000759174	ldp	x20, x19, [sp, #0x10]
0000000000759178	add	sp, sp, #0x30
000000000075917c	ret
```

### `MDLSketchEditText::~MDLSketchEditText()`

- **符号原名**：`__ZN17MDLSketchEditTextD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
00000000007590cc	sub	sp, sp, #0x30
00000000007590d0	stp	x20, x19, [sp, #0x10]
00000000007590d4	stp	x29, x30, [sp, #0x20]
00000000007590d8	add	x29, sp, #0x20
00000000007590dc	mov	x19, x0
00000000007590e0	adrp	x8, 638 ; 0x9d7000
00000000007590e4	add	x8, x8, #0x808
00000000007590e8	str	x8, [x0]
00000000007590ec	add	x8, x0, #0x50
00000000007590f0	str	x8, [sp, #0x8]
00000000007590f4	add	x0, sp, #0x8
00000000007590f8	bl	__ZNSt3__16vectorI11StyleStructNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000007590fc	ldrsb	w8, [x19, #0x47]
0000000000759100	tbz	w8, #0x1f, 0x75910c
0000000000759104	ldr	x0, [x19, #0x30]
0000000000759108	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075910c	mov	x0, x19
0000000000759110	bl	__ZN12MDLSketchObjD2Ev
0000000000759114	ldp	x29, x30, [sp, #0x20]
0000000000759118	ldp	x20, x19, [sp, #0x10]
000000000075911c	add	sp, sp, #0x30
0000000000759120	ret
```


# 类反汇编规范：`MDLSketchArrowSize`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDLSketchArrowSize::MDLSketchArrowSize(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 74 | Complex |
| `MDLSketchArrowSize::MDLSketchArrowSize(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `MDLSketchArrowSize::Write(MDLSketchFormat, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 213 | Complex |
| `MDLSketchArrowSize::~MDLSketchArrowSize()` | 1 | Trivial/Inline |
| `MDLSketchArrowSize::~MDLSketchArrowSize()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDLSketchArrowSize::Write(MDLSketchFormat, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK18MDLSketchArrowSize5WriteE15MDLSketchFormatRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：213 行

```asm
000000000075878c	sub	sp, sp, #0x160
0000000000758790	stp	x24, x23, [sp, #0x120]
0000000000758794	stp	x22, x21, [sp, #0x130]
0000000000758798	stp	x20, x19, [sp, #0x140]
000000000075879c	stp	x29, x30, [sp, #0x150]
00000000007587a0	add	x29, sp, #0x150
00000000007587a4	mov	x19, x1
00000000007587a8	mov	x20, x0
00000000007587ac	mov	x21, x8
00000000007587b0	ldr	w2, [x0, #0x2c]
00000000007587b4	add	x8, sp, #0x48
00000000007587b8	bl	__ZNK12MDLSketchObj9WriteWordE15MDLSketchFormati
00000000007587bc	adrp	x8, 445 ; 0x915000
00000000007587c0	add	x8, x8, #0x2f9 ; literal pool for: ""
00000000007587c4	adrp	x9, 445 ; 0x915000
00000000007587c8	add	x9, x9, #0x6c1 ; literal pool for: " "
00000000007587cc	cmp	w19, #0x2
00000000007587d0	csel	x22, x9, x8, eq
00000000007587d4	add	x0, sp, #0x48
00000000007587d8	mov	x1, x22
00000000007587dc	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000007587e0	ldr	q0, [x0]
00000000007587e4	ldr	x8, [x0, #0x10]
00000000007587e8	str	x8, [sp, #0x70]
00000000007587ec	str	q0, [sp, #0x60]
00000000007587f0	stp	xzr, xzr, [x0, #0x8]
00000000007587f4	str	xzr, [x0]
00000000007587f8	ldr	w2, [x20, #0x30]
00000000007587fc	add	x23, sp, #0x30
0000000000758800	add	x8, sp, #0x30
0000000000758804	mov	x1, x19
0000000000758808	bl	__ZNK12MDLSketchObj9WriteWordE15MDLSketchFormati
000000000075880c	ldrb	w8, [sp, #0x47]
0000000000758810	sxtb	w9, w8
0000000000758814	ldp	x10, x11, [sp, #0x30]
0000000000758818	cmp	w9, #0x0
000000000075881c	csel	x1, x10, x23, lt
0000000000758820	csel	x2, x11, x8, lt
0000000000758824	add	x0, sp, #0x60
0000000000758828	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000075882c	ldr	q0, [x0]
0000000000758830	ldr	x8, [x0, #0x10]
0000000000758834	str	x8, [sp, #0x90]
0000000000758838	str	q0, [sp, #0x80]
000000000075883c	stp	xzr, xzr, [x0, #0x8]
0000000000758840	str	xzr, [x0]
0000000000758844	add	x0, sp, #0x80
0000000000758848	mov	x1, x22
000000000075884c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000758850	ldr	q0, [x0]
0000000000758854	ldr	x8, [x0, #0x10]
0000000000758858	str	x8, [sp, #0xb0]
000000000075885c	str	q0, [sp, #0xa0]
0000000000758860	stp	xzr, xzr, [x0, #0x8]
0000000000758864	str	xzr, [x0]
0000000000758868	ldr	w2, [x20, #0x34]
000000000075886c	add	x23, sp, #0x18
0000000000758870	add	x8, sp, #0x18
0000000000758874	mov	x1, x19
0000000000758878	bl	__ZNK12MDLSketchObj9WriteByteE15MDLSketchFormati
000000000075887c	ldrb	w8, [sp, #0x2f]
0000000000758880	sxtb	w9, w8
0000000000758884	ldp	x10, x11, [sp, #0x18]
0000000000758888	cmp	w9, #0x0
000000000075888c	csel	x1, x10, x23, lt
0000000000758890	csel	x2, x11, x8, lt
0000000000758894	add	x0, sp, #0xa0
0000000000758898	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000075889c	ldr	q0, [x0]
00000000007588a0	ldr	x8, [x0, #0x10]
00000000007588a4	stur	x8, [x29, #-0x80]
00000000007588a8	stur	q0, [x29, #-0x90]
00000000007588ac	stp	xzr, xzr, [x0, #0x8]
00000000007588b0	str	xzr, [x0]
00000000007588b4	sub	x0, x29, #0x90
00000000007588b8	mov	x1, x22
00000000007588bc	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000007588c0	ldr	q0, [x0]
00000000007588c4	ldr	x8, [x0, #0x10]
00000000007588c8	stur	x8, [x29, #-0x60]
00000000007588cc	stur	q0, [x29, #-0x70]
00000000007588d0	stp	xzr, xzr, [x0, #0x8]
00000000007588d4	str	xzr, [x0]
00000000007588d8	ldr	w2, [x20, #0x38]
00000000007588dc	mov	x22, sp
00000000007588e0	mov	x8, sp
00000000007588e4	mov	x1, x19
00000000007588e8	bl	__ZNK12MDLSketchObj9WriteByteE15MDLSketchFormati
00000000007588ec	ldrb	w8, [sp, #0x17]
00000000007588f0	sxtb	w9, w8
00000000007588f4	ldp	x10, x11, [sp]
00000000007588f8	cmp	w9, #0x0
00000000007588fc	csel	x1, x10, x22, lt
0000000000758900	csel	x2, x11, x8, lt
0000000000758904	sub	x0, x29, #0x70
0000000000758908	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000075890c	ldr	q0, [x0]
0000000000758910	ldr	x8, [x0, #0x10]
0000000000758914	stur	x8, [x29, #-0x40]
0000000000758918	stur	q0, [x29, #-0x50]
000000000075891c	stp	xzr, xzr, [x0, #0x8]
0000000000758920	str	xzr, [x0]
0000000000758924	ldrsb	w8, [sp, #0x17]
0000000000758928	tbz	w8, #0x1f, 0x758934
000000000075892c	ldr	x0, [sp]
0000000000758930	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758934	ldursb	w8, [x29, #-0x59]
0000000000758938	tbz	w8, #0x1f, 0x758944
000000000075893c	ldur	x0, [x29, #-0x70]
0000000000758940	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758944	ldursb	w8, [x29, #-0x79]
0000000000758948	tbz	w8, #0x1f, 0x758954
000000000075894c	ldur	x0, [x29, #-0x90]
0000000000758950	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758954	ldrsb	w8, [sp, #0x2f]
0000000000758958	tbz	w8, #0x1f, 0x758964
000000000075895c	ldr	x0, [sp, #0x18]
0000000000758960	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758964	ldrsb	w8, [sp, #0xb7]
0000000000758968	tbz	w8, #0x1f, 0x758974
000000000075896c	ldr	x0, [sp, #0xa0]
0000000000758970	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758974	ldrsb	w8, [sp, #0x97]
0000000000758978	tbz	w8, #0x1f, 0x758984
000000000075897c	ldr	x0, [sp, #0x80]
0000000000758980	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758984	ldrsb	w8, [sp, #0x47]
0000000000758988	tbz	w8, #0x1f, 0x758994
000000000075898c	ldr	x0, [sp, #0x30]
0000000000758990	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758994	ldrsb	w8, [sp, #0x77]
0000000000758998	tbz	w8, #0x1f, 0x7589a4
000000000075899c	ldr	x0, [sp, #0x60]
00000000007589a0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007589a4	ldrsb	w8, [sp, #0x5f]
00000000007589a8	tbz	w8, #0x1f, 0x7589b4
00000000007589ac	ldr	x0, [sp, #0x48]
00000000007589b0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007589b4	sub	x2, x29, #0x50
00000000007589b8	mov	x8, x21
00000000007589bc	mov	x0, x20
00000000007589c0	mov	x1, x19
00000000007589c4	bl	__ZNK12MDLSketchObj5WriteE15MDLSketchFormatRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
00000000007589c8	ldursb	w8, [x29, #-0x39]
00000000007589cc	tbz	w8, #0x1f, 0x7589d8
00000000007589d0	ldur	x0, [x29, #-0x50]
00000000007589d4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007589d8	ldp	x29, x30, [sp, #0x150]
00000000007589dc	ldp	x20, x19, [sp, #0x140]
00000000007589e0	ldp	x22, x21, [sp, #0x130]
00000000007589e4	ldp	x24, x23, [sp, #0x120]
00000000007589e8	add	sp, sp, #0x160
00000000007589ec	ret
00000000007589f0	mov	x19, x0
00000000007589f4	ldursb	w8, [x29, #-0x39]
00000000007589f8	tbz	w8, #0x1f, 0x758ad8
00000000007589fc	ldur	x0, [x29, #-0x50]
0000000000758a00	b	0x758ad4
0000000000758a04	mov	x19, x0
0000000000758a08	ldrsb	w8, [sp, #0x17]
0000000000758a0c	tbz	w8, #0x1f, 0x758a20
0000000000758a10	ldr	x0, [sp]
0000000000758a14	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758a18	b	0x758a20
0000000000758a1c	mov	x19, x0
0000000000758a20	ldursb	w8, [x29, #-0x59]
0000000000758a24	tbz	w8, #0x1f, 0x758a38
0000000000758a28	ldur	x0, [x29, #-0x70]
0000000000758a2c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758a30	b	0x758a38
0000000000758a34	mov	x19, x0
0000000000758a38	ldursb	w8, [x29, #-0x79]
0000000000758a3c	tbz	w8, #0x1f, 0x758a50
0000000000758a40	ldur	x0, [x29, #-0x90]
0000000000758a44	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758a48	b	0x758a50
0000000000758a4c	mov	x19, x0
0000000000758a50	ldrsb	w8, [sp, #0x2f]
0000000000758a54	tbz	w8, #0x1f, 0x758a68
0000000000758a58	ldr	x0, [sp, #0x18]
0000000000758a5c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758a60	b	0x758a68
0000000000758a64	mov	x19, x0
0000000000758a68	ldrsb	w8, [sp, #0xb7]
0000000000758a6c	tbz	w8, #0x1f, 0x758a80
0000000000758a70	ldr	x0, [sp, #0xa0]
0000000000758a74	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758a78	b	0x758a80
0000000000758a7c	mov	x19, x0
0000000000758a80	ldrsb	w8, [sp, #0x97]
0000000000758a84	tbz	w8, #0x1f, 0x758a98
0000000000758a88	ldr	x0, [sp, #0x80]
0000000000758a8c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758a90	b	0x758a98
0000000000758a94	mov	x19, x0
0000000000758a98	ldrsb	w8, [sp, #0x47]
0000000000758a9c	tbz	w8, #0x1f, 0x758ab0
0000000000758aa0	ldr	x0, [sp, #0x30]
0000000000758aa4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758aa8	b	0x758ab0
0000000000758aac	mov	x19, x0
0000000000758ab0	ldrsb	w8, [sp, #0x77]
0000000000758ab4	tbz	w8, #0x1f, 0x758ac8
0000000000758ab8	ldr	x0, [sp, #0x60]
0000000000758abc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758ac0	b	0x758ac8
0000000000758ac4	mov	x19, x0
0000000000758ac8	ldrsb	w8, [sp, #0x5f]
0000000000758acc	tbz	w8, #0x1f, 0x758ad8
0000000000758ad0	ldr	x0, [sp, #0x48]
0000000000758ad4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000758ad8	mov	x0, x19
0000000000758adc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLSketchArrowSize::MDLSketchArrowSize(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN18MDLSketchArrowSizeC2E11MDLSketchIDRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：74 行

```asm
00000000000a307c	sub	sp, sp, #0x140
00000000000a3080	stp	x22, x21, [sp, #0x110]
00000000000a3084	stp	x20, x19, [sp, #0x120]
00000000000a3088	stp	x29, x30, [sp, #0x130]
00000000000a308c	add	x29, sp, #0x130
00000000000a3090	mov	x19, x0
00000000000a3094	str	w1, [x0, #0x8]
00000000000a3098	stp	xzr, xzr, [x0, #0x18]
00000000000a309c	str	xzr, [x0, #0x10]
00000000000a30a0	str	wzr, [x0, #0x28]
00000000000a30a4	adrp	x8, 2356 ; 0x9d7000
00000000000a30a8	add	x8, x8, #0xba0
00000000000a30ac	add	x8, x8, #0x10
00000000000a30b0	str	x8, [x0]
00000000000a30b4	mov	x0, sp
00000000000a30b8	mov	x1, x2
00000000000a30bc	mov	w2, #0x8
00000000000a30c0	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000000a30c4	mov	x1, sp
00000000000a30c8	mov	x0, x19
00000000000a30cc	bl	__ZN12MDLSketchObj7GetWordERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a30d0	str	w0, [x19, #0x2c]
00000000000a30d4	mov	x1, sp
00000000000a30d8	mov	x0, x19
00000000000a30dc	bl	__ZN12MDLSketchObj7GetWordERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a30e0	str	w0, [x19, #0x30]
00000000000a30e4	mov	x1, sp
00000000000a30e8	mov	x0, x19
00000000000a30ec	bl	__ZN12MDLSketchObj7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a30f0	str	w0, [x19, #0x34]
00000000000a30f4	mov	x20, sp
00000000000a30f8	mov	x1, sp
00000000000a30fc	mov	x0, x19
00000000000a3100	bl	__ZN12MDLSketchObj7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a3104	str	w0, [x19, #0x38]
00000000000a3108	adrp	x21, 2305 ; 0x9a4000
00000000000a310c	ldr	x21, [x21, #0xa08] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000000a3110	ldr	x8, [x21]
00000000000a3114	str	x8, [sp]
00000000000a3118	ldr	x9, [x21, #0x18]
00000000000a311c	ldur	x8, [x8, #-0x18]
00000000000a3120	str	x9, [x20, x8]
00000000000a3124	add	x20, x20, #0x10
00000000000a3128	adrp	x8, 2357 ; 0x9d8000
00000000000a312c	add	x8, x8, #0x750
00000000000a3130	add	x8, x8, #0x10
00000000000a3134	str	x8, [sp, #0x10]
00000000000a3138	ldrsb	w8, [sp, #0x67]
00000000000a313c	tbz	w8, #0x1f, 0xa3148
00000000000a3140	ldr	x0, [sp, #0x50]
00000000000a3144	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a3148	mov	x0, x20
00000000000a314c	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000000a3150	add	x1, x21, #0x8
00000000000a3154	mov	x20, sp
00000000000a3158	mov	x0, sp
00000000000a315c	bl	0x888e84 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
00000000000a3160	add	x0, x20, #0x78
00000000000a3164	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000000a3168	mov	x0, x19
00000000000a316c	ldp	x29, x30, [sp, #0x130]
00000000000a3170	ldp	x20, x19, [sp, #0x120]
00000000000a3174	ldp	x22, x21, [sp, #0x110]
00000000000a3178	add	sp, sp, #0x140
00000000000a317c	ret
00000000000a3180	mov	x20, x0
00000000000a3184	b	0xa3194
00000000000a3188	mov	x20, x0
00000000000a318c	mov	x0, sp
00000000000a3190	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000000a3194	mov	x0, x19
00000000000a3198	bl	__ZN12MDLSketchObjD2Ev
00000000000a319c	mov	x0, x20
00000000000a31a0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLSketchArrowSize::~MDLSketchArrowSize()`

- **符号原名**：`__ZN18MDLSketchArrowSizeD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000007594d8	stp	x29, x30, [sp, #-0x10]!
00000000007594dc	mov	x29, sp
00000000007594e0	bl	__ZN12MDLSketchObjD2Ev
00000000007594e4	ldp	x29, x30, [sp], #0x10
00000000007594e8	b	0x889280 ; symbol stub for: __ZdlPv
```


# 类反汇编规范：`MDLSketchPointQuad`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDLSketchPointQuad::MDLSketchPointQuad(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 90 | Complex |
| `MDLSketchPointQuad::MDLSketchPointQuad(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `MDLSketchPointQuad::Write(MDLSketchFormat, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 445 | Complex |
| `MDLSketchPointQuad::~MDLSketchPointQuad()` | 1 | Trivial/Inline |
| `MDLSketchPointQuad::~MDLSketchPointQuad()` | 5 | Medium |
| `MDLSketchPointQuad::Offset(double, double)` | 24 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDLSketchPointQuad::Write(MDLSketchFormat, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK18MDLSketchPointQuad5WriteE15MDLSketchFormatRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：445 行

```asm
0000000000756728	stp	x24, x23, [sp, #-0x40]!
000000000075672c	stp	x22, x21, [sp, #0x10]
0000000000756730	stp	x20, x19, [sp, #0x20]
0000000000756734	stp	x29, x30, [sp, #0x30]
0000000000756738	add	x29, sp, #0x30
000000000075673c	sub	sp, sp, #0x280
0000000000756740	mov	x19, x1
0000000000756744	mov	x20, x0
0000000000756748	mov	x21, x8
000000000075674c	ldr	w2, [x0, #0x2c]
0000000000756750	add	x8, sp, #0xa8
0000000000756754	bl	__ZNK12MDLSketchObj9WriteWordE15MDLSketchFormati
0000000000756758	adrp	x8, 447 ; 0x915000
000000000075675c	add	x8, x8, #0x2f9 ; literal pool for: ""
0000000000756760	adrp	x9, 447 ; 0x915000
0000000000756764	add	x9, x9, #0x6c1 ; literal pool for: " "
0000000000756768	cmp	w19, #0x2
000000000075676c	csel	x22, x9, x8, eq
0000000000756770	add	x0, sp, #0xa8
0000000000756774	mov	x1, x22
0000000000756778	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000075677c	ldr	q0, [x0]
0000000000756780	ldr	x8, [x0, #0x10]
0000000000756784	str	x8, [sp, #0xd0]
0000000000756788	str	q0, [sp, #0xc0]
000000000075678c	stp	xzr, xzr, [x0, #0x8]
0000000000756790	str	xzr, [x0]
0000000000756794	ldr	w2, [x20, #0x30]
0000000000756798	add	x23, sp, #0x90
000000000075679c	add	x8, sp, #0x90
00000000007567a0	mov	x1, x19
00000000007567a4	bl	__ZNK12MDLSketchObj9WriteWordE15MDLSketchFormati
00000000007567a8	ldrb	w8, [sp, #0xa7]
00000000007567ac	sxtb	w9, w8
00000000007567b0	ldp	x10, x11, [sp, #0x90]
00000000007567b4	cmp	w9, #0x0
00000000007567b8	csel	x1, x10, x23, lt
00000000007567bc	csel	x2, x11, x8, lt
00000000007567c0	add	x0, sp, #0xc0
00000000007567c4	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000007567c8	ldr	q0, [x0]
00000000007567cc	ldr	x8, [x0, #0x10]
00000000007567d0	str	x8, [sp, #0xf0]
00000000007567d4	str	q0, [sp, #0xe0]
00000000007567d8	stp	xzr, xzr, [x0, #0x8]
00000000007567dc	str	xzr, [x0]
00000000007567e0	add	x0, sp, #0xe0
00000000007567e4	mov	x1, x22
00000000007567e8	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000007567ec	ldr	q0, [x0]
00000000007567f0	ldr	x8, [x0, #0x10]
00000000007567f4	str	x8, [sp, #0x110]
00000000007567f8	str	q0, [sp, #0x100]
00000000007567fc	stp	xzr, xzr, [x0, #0x8]
0000000000756800	str	xzr, [x0]
0000000000756804	ldr	w2, [x20, #0x34]
0000000000756808	add	x23, sp, #0x78
000000000075680c	add	x8, sp, #0x78
0000000000756810	mov	x1, x19
0000000000756814	bl	__ZNK12MDLSketchObj9WriteWordE15MDLSketchFormati
0000000000756818	ldrb	w8, [sp, #0x8f]
000000000075681c	sxtb	w9, w8
0000000000756820	ldp	x10, x11, [sp, #0x78]
0000000000756824	cmp	w9, #0x0
0000000000756828	csel	x1, x10, x23, lt
000000000075682c	csel	x2, x11, x8, lt
0000000000756830	add	x0, sp, #0x100
0000000000756834	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000756838	ldr	q0, [x0]
000000000075683c	ldr	x8, [x0, #0x10]
0000000000756840	str	x8, [sp, #0x130]
0000000000756844	str	q0, [sp, #0x120]
0000000000756848	stp	xzr, xzr, [x0, #0x8]
000000000075684c	str	xzr, [x0]
0000000000756850	add	x0, sp, #0x120
0000000000756854	mov	x1, x22
0000000000756858	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000075685c	ldr	q0, [x0]
0000000000756860	ldr	x8, [x0, #0x10]
0000000000756864	str	x8, [sp, #0x150]
0000000000756868	str	q0, [sp, #0x140]
000000000075686c	stp	xzr, xzr, [x0, #0x8]
0000000000756870	str	xzr, [x0]
0000000000756874	ldr	w2, [x20, #0x38]
0000000000756878	add	x23, sp, #0x60
000000000075687c	add	x8, sp, #0x60
0000000000756880	mov	x1, x19
0000000000756884	bl	__ZNK12MDLSketchObj9WriteWordE15MDLSketchFormati
0000000000756888	ldrb	w8, [sp, #0x77]
000000000075688c	sxtb	w9, w8
0000000000756890	ldp	x10, x11, [sp, #0x60]
0000000000756894	cmp	w9, #0x0
0000000000756898	csel	x1, x10, x23, lt
000000000075689c	csel	x2, x11, x8, lt
00000000007568a0	add	x0, sp, #0x140
00000000007568a4	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000007568a8	ldr	q0, [x0]
00000000007568ac	ldr	x8, [x0, #0x10]
00000000007568b0	str	x8, [sp, #0x170]
00000000007568b4	str	q0, [sp, #0x160]
00000000007568b8	stp	xzr, xzr, [x0, #0x8]
00000000007568bc	str	xzr, [x0]
00000000007568c0	add	x0, sp, #0x160
00000000007568c4	mov	x1, x22
00000000007568c8	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000007568cc	ldr	q0, [x0]
00000000007568d0	ldr	x8, [x0, #0x10]
00000000007568d4	str	x8, [sp, #0x190]
00000000007568d8	str	q0, [sp, #0x180]
00000000007568dc	stp	xzr, xzr, [x0, #0x8]
00000000007568e0	str	xzr, [x0]
00000000007568e4	ldr	w2, [x20, #0x3c]
00000000007568e8	add	x23, sp, #0x48
00000000007568ec	add	x8, sp, #0x48
00000000007568f0	mov	x1, x19
00000000007568f4	bl	__ZNK12MDLSketchObj9WriteWordE15MDLSketchFormati
00000000007568f8	ldrb	w8, [sp, #0x5f]
00000000007568fc	sxtb	w9, w8
0000000000756900	ldp	x10, x11, [sp, #0x48]
0000000000756904	cmp	w9, #0x0
0000000000756908	csel	x1, x10, x23, lt
000000000075690c	csel	x2, x11, x8, lt
0000000000756910	add	x0, sp, #0x180
0000000000756914	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000756918	ldr	q0, [x0]
000000000075691c	ldr	x8, [x0, #0x10]
0000000000756920	str	x8, [sp, #0x1b0]
0000000000756924	str	q0, [sp, #0x1a0]
0000000000756928	stp	xzr, xzr, [x0, #0x8]
000000000075692c	str	xzr, [x0]
0000000000756930	add	x0, sp, #0x1a0
0000000000756934	mov	x1, x22
0000000000756938	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000075693c	ldr	q0, [x0]
0000000000756940	ldr	x8, [x0, #0x10]
0000000000756944	stur	x8, [x29, #-0xe0]
0000000000756948	stur	q0, [x29, #-0xf0]
000000000075694c	stp	xzr, xzr, [x0, #0x8]
0000000000756950	str	xzr, [x0]
0000000000756954	ldr	w2, [x20, #0x40]
0000000000756958	add	x23, sp, #0x30
000000000075695c	add	x8, sp, #0x30
0000000000756960	mov	x1, x19
0000000000756964	bl	__ZNK12MDLSketchObj9WriteWordE15MDLSketchFormati
0000000000756968	ldrb	w8, [sp, #0x47]
000000000075696c	sxtb	w9, w8
0000000000756970	ldp	x10, x11, [sp, #0x30]
0000000000756974	cmp	w9, #0x0
0000000000756978	csel	x1, x10, x23, lt
000000000075697c	csel	x2, x11, x8, lt
0000000000756980	sub	x0, x29, #0xf0
0000000000756984	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000756988	ldr	q0, [x0]
000000000075698c	ldr	x8, [x0, #0x10]
0000000000756990	stur	x8, [x29, #-0xc0]
0000000000756994	stur	q0, [x29, #-0xd0]
0000000000756998	stp	xzr, xzr, [x0, #0x8]
000000000075699c	str	xzr, [x0]
00000000007569a0	sub	x0, x29, #0xd0
00000000007569a4	mov	x1, x22
00000000007569a8	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000007569ac	ldr	q0, [x0]
00000000007569b0	ldr	x8, [x0, #0x10]
00000000007569b4	stur	x8, [x29, #-0xa0]
00000000007569b8	stur	q0, [x29, #-0xb0]
00000000007569bc	stp	xzr, xzr, [x0, #0x8]
00000000007569c0	str	xzr, [x0]
00000000007569c4	ldr	w2, [x20, #0x44]
00000000007569c8	add	x23, sp, #0x18
00000000007569cc	add	x8, sp, #0x18
00000000007569d0	mov	x1, x19
00000000007569d4	bl	__ZNK12MDLSketchObj9WriteWordE15MDLSketchFormati
00000000007569d8	ldrb	w8, [sp, #0x2f]
00000000007569dc	sxtb	w9, w8
00000000007569e0	ldp	x10, x11, [sp, #0x18]
00000000007569e4	cmp	w9, #0x0
00000000007569e8	csel	x1, x10, x23, lt
00000000007569ec	csel	x2, x11, x8, lt
00000000007569f0	sub	x0, x29, #0xb0
00000000007569f4	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000007569f8	ldr	q0, [x0]
00000000007569fc	ldr	x8, [x0, #0x10]
0000000000756a00	stur	x8, [x29, #-0x80]
0000000000756a04	stur	q0, [x29, #-0x90]
0000000000756a08	stp	xzr, xzr, [x0, #0x8]
0000000000756a0c	str	xzr, [x0]
0000000000756a10	sub	x0, x29, #0x90
0000000000756a14	mov	x1, x22
0000000000756a18	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000756a1c	ldr	q0, [x0]
0000000000756a20	ldr	x8, [x0, #0x10]
0000000000756a24	stur	x8, [x29, #-0x60]
0000000000756a28	stur	q0, [x29, #-0x70]
0000000000756a2c	stp	xzr, xzr, [x0, #0x8]
0000000000756a30	str	xzr, [x0]
0000000000756a34	ldr	w2, [x20, #0x48]
0000000000756a38	mov	x22, sp
0000000000756a3c	mov	x8, sp
0000000000756a40	mov	x1, x19
0000000000756a44	bl	__ZNK12MDLSketchObj9WriteWordE15MDLSketchFormati
0000000000756a48	ldrb	w8, [sp, #0x17]
0000000000756a4c	sxtb	w9, w8
0000000000756a50	ldp	x10, x11, [sp]
0000000000756a54	cmp	w9, #0x0
0000000000756a58	csel	x1, x10, x22, lt
0000000000756a5c	csel	x2, x11, x8, lt
0000000000756a60	sub	x0, x29, #0x70
0000000000756a64	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000756a68	ldr	q0, [x0]
0000000000756a6c	ldr	x8, [x0, #0x10]
0000000000756a70	stur	x8, [x29, #-0x40]
0000000000756a74	stur	q0, [x29, #-0x50]
0000000000756a78	stp	xzr, xzr, [x0, #0x8]
0000000000756a7c	str	xzr, [x0]
0000000000756a80	ldrsb	w8, [sp, #0x17]
0000000000756a84	tbz	w8, #0x1f, 0x756a90
0000000000756a88	ldr	x0, [sp]
0000000000756a8c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000756a90	ldursb	w8, [x29, #-0x59]
0000000000756a94	tbz	w8, #0x1f, 0x756aa0
0000000000756a98	ldur	x0, [x29, #-0x70]
0000000000756a9c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000756aa0	ldursb	w8, [x29, #-0x79]
0000000000756aa4	tbz	w8, #0x1f, 0x756ab0
0000000000756aa8	ldur	x0, [x29, #-0x90]
0000000000756aac	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000756ab0	ldrsb	w8, [sp, #0x2f]
0000000000756ab4	tbz	w8, #0x1f, 0x756ac0
0000000000756ab8	ldr	x0, [sp, #0x18]
0000000000756abc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000756ac0	ldursb	w8, [x29, #-0x99]
0000000000756ac4	tbz	w8, #0x1f, 0x756ad0
0000000000756ac8	ldur	x0, [x29, #-0xb0]
0000000000756acc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000756ad0	ldursb	w8, [x29, #-0xb9]
0000000000756ad4	tbz	w8, #0x1f, 0x756ae0
0000000000756ad8	ldur	x0, [x29, #-0xd0]
0000000000756adc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000756ae0	ldrsb	w8, [sp, #0x47]
0000000000756ae4	tbz	w8, #0x1f, 0x756af0
0000000000756ae8	ldr	x0, [sp, #0x30]
0000000000756aec	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000756af0	ldursb	w8, [x29, #-0xd9]
0000000000756af4	tbz	w8, #0x1f, 0x756b00
0000000000756af8	ldur	x0, [x29, #-0xf0]
0000000000756afc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000756b00	ldrsb	w8, [sp, #0x1b7]
0000000000756b04	tbz	w8, #0x1f, 0x756b10
0000000000756b08	ldr	x0, [sp, #0x1a0]
0000000000756b0c	bl	0x889280 ; symbol stub for: __ZdlPv
; ... (truncated 195 instructions)
```

### `MDLSketchPointQuad::MDLSketchPointQuad(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN18MDLSketchPointQuadC2E11MDLSketchIDRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：90 行

```asm
00000000000a2678	sub	sp, sp, #0x140
00000000000a267c	stp	x22, x21, [sp, #0x110]
00000000000a2680	stp	x20, x19, [sp, #0x120]
00000000000a2684	stp	x29, x30, [sp, #0x130]
00000000000a2688	add	x29, sp, #0x130
00000000000a268c	mov	x19, x0
00000000000a2690	str	w1, [x0, #0x8]
00000000000a2694	stp	xzr, xzr, [x0, #0x18]
00000000000a2698	str	xzr, [x0, #0x10]
00000000000a269c	str	wzr, [x0, #0x28]
00000000000a26a0	adrp	x8, 2357 ; 0x9d7000
00000000000a26a4	add	x8, x8, #0x960
00000000000a26a8	add	x8, x8, #0x10
00000000000a26ac	str	x8, [x0]
00000000000a26b0	mov	x0, sp
00000000000a26b4	mov	x1, x2
00000000000a26b8	mov	w2, #0x8
00000000000a26bc	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000000a26c0	mov	x1, sp
00000000000a26c4	mov	x0, x19
00000000000a26c8	bl	__ZN12MDLSketchObj7GetWordERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a26cc	str	w0, [x19, #0x2c]
00000000000a26d0	mov	x1, sp
00000000000a26d4	mov	x0, x19
00000000000a26d8	bl	__ZN12MDLSketchObj7GetWordERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a26dc	str	w0, [x19, #0x30]
00000000000a26e0	mov	x1, sp
00000000000a26e4	mov	x0, x19
00000000000a26e8	bl	__ZN12MDLSketchObj7GetWordERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a26ec	str	w0, [x19, #0x34]
00000000000a26f0	mov	x1, sp
00000000000a26f4	mov	x0, x19
00000000000a26f8	bl	__ZN12MDLSketchObj7GetWordERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a26fc	str	w0, [x19, #0x38]
00000000000a2700	mov	x1, sp
00000000000a2704	mov	x0, x19
00000000000a2708	bl	__ZN12MDLSketchObj7GetWordERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a270c	str	w0, [x19, #0x3c]
00000000000a2710	mov	x1, sp
00000000000a2714	mov	x0, x19
00000000000a2718	bl	__ZN12MDLSketchObj7GetWordERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a271c	str	w0, [x19, #0x40]
00000000000a2720	mov	x1, sp
00000000000a2724	mov	x0, x19
00000000000a2728	bl	__ZN12MDLSketchObj7GetWordERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a272c	str	w0, [x19, #0x44]
00000000000a2730	mov	x20, sp
00000000000a2734	mov	x1, sp
00000000000a2738	mov	x0, x19
00000000000a273c	bl	__ZN12MDLSketchObj7GetWordERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a2740	str	w0, [x19, #0x48]
00000000000a2744	adrp	x21, 2306 ; 0x9a4000
00000000000a2748	ldr	x21, [x21, #0xa08] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000000a274c	ldr	x8, [x21]
00000000000a2750	str	x8, [sp]
00000000000a2754	ldr	x9, [x21, #0x18]
00000000000a2758	ldur	x8, [x8, #-0x18]
00000000000a275c	str	x9, [x20, x8]
00000000000a2760	add	x20, x20, #0x10
00000000000a2764	adrp	x8, 2358 ; 0x9d8000
00000000000a2768	add	x8, x8, #0x750
00000000000a276c	add	x8, x8, #0x10
00000000000a2770	str	x8, [sp, #0x10]
00000000000a2774	ldrsb	w8, [sp, #0x67]
00000000000a2778	tbz	w8, #0x1f, 0xa2784
00000000000a277c	ldr	x0, [sp, #0x50]
00000000000a2780	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a2784	mov	x0, x20
00000000000a2788	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000000a278c	add	x1, x21, #0x8
00000000000a2790	mov	x20, sp
00000000000a2794	mov	x0, sp
00000000000a2798	bl	0x888e84 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
00000000000a279c	add	x0, x20, #0x78
00000000000a27a0	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000000a27a4	mov	x0, x19
00000000000a27a8	ldp	x29, x30, [sp, #0x130]
00000000000a27ac	ldp	x20, x19, [sp, #0x120]
00000000000a27b0	ldp	x22, x21, [sp, #0x110]
00000000000a27b4	add	sp, sp, #0x140
00000000000a27b8	ret
00000000000a27bc	mov	x20, x0
00000000000a27c0	b	0xa27d0
00000000000a27c4	mov	x20, x0
00000000000a27c8	mov	x0, sp
00000000000a27cc	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000000a27d0	mov	x0, x19
00000000000a27d4	bl	__ZN12MDLSketchObjD2Ev
00000000000a27d8	mov	x0, x20
00000000000a27dc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLSketchPointQuad::Offset(double, double)`

- **符号原名**：`__ZN18MDLSketchPointQuad6OffsetEdd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
0000000000759264	ldur	q2, [x0, #0x2c]
0000000000759268	sshll2.2d	v3, v2, #0x0
000000000075926c	scvtf.2d	v3, v3
0000000000759270	sshll.2d	v2, v2, #0x0
0000000000759274	mov.d	v0[1], v1[0]
0000000000759278	scvtf.2d	v1, v2
000000000075927c	fadd.2d	v1, v0, v1
0000000000759280	fadd.2d	v2, v0, v3
0000000000759284	fcvtzs.2d	v2, v2
0000000000759288	fcvtzs.2d	v1, v1
000000000075928c	uzp1.4s	v1, v1, v2
0000000000759290	stur	q1, [x0, #0x2c]
0000000000759294	ldur	q1, [x0, #0x3c]
0000000000759298	sshll2.2d	v2, v1, #0x0
000000000075929c	scvtf.2d	v2, v2
00000000007592a0	sshll.2d	v1, v1, #0x0
00000000007592a4	scvtf.2d	v1, v1
00000000007592a8	fadd.2d	v1, v0, v1
00000000007592ac	fadd.2d	v0, v0, v2
00000000007592b0	fcvtzs.2d	v0, v0
00000000007592b4	fcvtzs.2d	v1, v1
00000000007592b8	uzp1.4s	v0, v1, v0
00000000007592bc	stur	q0, [x0, #0x3c]
00000000007592c0	ret
```

### `MDLSketchPointQuad::~MDLSketchPointQuad()`

- **符号原名**：`__ZN18MDLSketchPointQuadD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000759250	stp	x29, x30, [sp, #-0x10]!
0000000000759254	mov	x29, sp
0000000000759258	bl	__ZN12MDLSketchObjD2Ev
000000000075925c	ldp	x29, x30, [sp], #0x10
0000000000759260	b	0x889280 ; symbol stub for: __ZdlPv
```


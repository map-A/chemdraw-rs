# 类反汇编规范：`MDLSketchByteQuint`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDLSketchByteQuint::MDLSketchByteQuint(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 78 | Complex |
| `MDLSketchByteQuint::MDLSketchByteQuint(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `MDLSketchByteQuint::Write(MDLSketchFormat, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 274 | Complex |
| `MDLSketchByteQuint::~MDLSketchByteQuint()` | 1 | Trivial/Inline |
| `MDLSketchByteQuint::~MDLSketchByteQuint()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDLSketchByteQuint::Write(MDLSketchFormat, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK18MDLSketchByteQuint5WriteE15MDLSketchFormatRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：274 行

```asm
0000000000752e4c	sub	sp, sp, #0x1d0
0000000000752e50	stp	x28, x27, [sp, #0x180]
0000000000752e54	stp	x24, x23, [sp, #0x190]
0000000000752e58	stp	x22, x21, [sp, #0x1a0]
0000000000752e5c	stp	x20, x19, [sp, #0x1b0]
0000000000752e60	stp	x29, x30, [sp, #0x1c0]
0000000000752e64	add	x29, sp, #0x1c0
0000000000752e68	mov	x19, x1
0000000000752e6c	mov	x20, x0
0000000000752e70	mov	x21, x8
0000000000752e74	ldr	w2, [x0, #0x2c]
0000000000752e78	add	x8, sp, #0x68
0000000000752e7c	bl	__ZNK12MDLSketchObj9WriteByteE15MDLSketchFormati
0000000000752e80	adrp	x8, 451 ; 0x915000
0000000000752e84	add	x8, x8, #0x2f9 ; literal pool for: ""
0000000000752e88	adrp	x9, 451 ; 0x915000
0000000000752e8c	add	x9, x9, #0x6c1 ; literal pool for: " "
0000000000752e90	cmp	w19, #0x2
0000000000752e94	csel	x22, x9, x8, eq
0000000000752e98	add	x0, sp, #0x68
0000000000752e9c	mov	x1, x22
0000000000752ea0	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000752ea4	ldr	q0, [x0]
0000000000752ea8	ldr	x8, [x0, #0x10]
0000000000752eac	str	x8, [sp, #0x90]
0000000000752eb0	str	q0, [sp, #0x80]
0000000000752eb4	stp	xzr, xzr, [x0, #0x8]
0000000000752eb8	str	xzr, [x0]
0000000000752ebc	ldr	w2, [x20, #0x30]
0000000000752ec0	add	x23, sp, #0x50
0000000000752ec4	add	x8, sp, #0x50
0000000000752ec8	mov	x1, x19
0000000000752ecc	bl	__ZNK12MDLSketchObj9WriteByteE15MDLSketchFormati
0000000000752ed0	ldrb	w8, [sp, #0x67]
0000000000752ed4	sxtb	w9, w8
0000000000752ed8	ldp	x10, x11, [sp, #0x50]
0000000000752edc	cmp	w9, #0x0
0000000000752ee0	csel	x1, x10, x23, lt
0000000000752ee4	csel	x2, x11, x8, lt
0000000000752ee8	add	x0, sp, #0x80
0000000000752eec	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000752ef0	add	x23, sp, #0xa0
0000000000752ef4	ldr	q0, [x0]
0000000000752ef8	ldr	x8, [x0, #0x10]
0000000000752efc	str	x8, [sp, #0xb0]
0000000000752f00	str	q0, [x23]
0000000000752f04	stp	xzr, xzr, [x0, #0x8]
0000000000752f08	str	xzr, [x0]
0000000000752f0c	add	x0, sp, #0xa0
0000000000752f10	mov	x1, x22
0000000000752f14	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000752f18	ldr	q0, [x0]
0000000000752f1c	ldr	x8, [x0, #0x10]
0000000000752f20	str	x8, [sp, #0xd0]
0000000000752f24	str	q0, [x23, #0x20]
0000000000752f28	stp	xzr, xzr, [x0, #0x8]
0000000000752f2c	str	xzr, [x0]
0000000000752f30	ldr	w2, [x20, #0x34]
0000000000752f34	add	x24, sp, #0x38
0000000000752f38	add	x8, sp, #0x38
0000000000752f3c	mov	x1, x19
0000000000752f40	bl	__ZNK12MDLSketchObj9WriteByteE15MDLSketchFormati
0000000000752f44	ldrb	w8, [sp, #0x4f]
0000000000752f48	sxtb	w9, w8
0000000000752f4c	ldp	x10, x11, [sp, #0x38]
0000000000752f50	cmp	w9, #0x0
0000000000752f54	csel	x1, x10, x24, lt
0000000000752f58	csel	x2, x11, x8, lt
0000000000752f5c	add	x0, sp, #0xc0
0000000000752f60	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000752f64	ldr	q0, [x0]
0000000000752f68	ldr	x8, [x0, #0x10]
0000000000752f6c	str	x8, [sp, #0xf0]
0000000000752f70	str	q0, [x23, #0x40]
0000000000752f74	stp	xzr, xzr, [x0, #0x8]
0000000000752f78	str	xzr, [x0]
0000000000752f7c	add	x0, sp, #0xe0
0000000000752f80	mov	x1, x22
0000000000752f84	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000752f88	ldr	q0, [x0]
0000000000752f8c	ldr	x8, [x0, #0x10]
0000000000752f90	stur	x8, [x29, #-0xb0]
0000000000752f94	str	q0, [x23, #0x60]
0000000000752f98	stp	xzr, xzr, [x0, #0x8]
0000000000752f9c	str	xzr, [x0]
0000000000752fa0	ldr	w2, [x20, #0x38]
0000000000752fa4	add	x24, sp, #0x20
0000000000752fa8	add	x8, sp, #0x20
0000000000752fac	mov	x1, x19
0000000000752fb0	bl	__ZNK12MDLSketchObj9WriteByteE15MDLSketchFormati
0000000000752fb4	ldrb	w8, [sp, #0x37]
0000000000752fb8	sxtb	w9, w8
0000000000752fbc	ldp	x10, x11, [sp, #0x20]
0000000000752fc0	cmp	w9, #0x0
0000000000752fc4	csel	x1, x10, x24, lt
0000000000752fc8	csel	x2, x11, x8, lt
0000000000752fcc	sub	x0, x29, #0xc0
0000000000752fd0	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000752fd4	ldr	q0, [x0]
0000000000752fd8	ldr	x8, [x0, #0x10]
0000000000752fdc	stur	x8, [x29, #-0x90]
0000000000752fe0	str	q0, [x23, #0x80]
0000000000752fe4	stp	xzr, xzr, [x0, #0x8]
0000000000752fe8	str	xzr, [x0]
0000000000752fec	sub	x0, x29, #0xa0
0000000000752ff0	mov	x1, x22
0000000000752ff4	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000752ff8	ldr	q0, [x0]
0000000000752ffc	ldr	x8, [x0, #0x10]
0000000000753000	stur	x8, [x29, #-0x70]
0000000000753004	str	q0, [x23, #0xa0]
0000000000753008	stp	xzr, xzr, [x0, #0x8]
000000000075300c	str	xzr, [x0]
0000000000753010	ldr	w2, [x20, #0x3c]
0000000000753014	add	x22, sp, #0x8
0000000000753018	add	x8, sp, #0x8
000000000075301c	mov	x1, x19
0000000000753020	bl	__ZNK12MDLSketchObj9WriteByteE15MDLSketchFormati
0000000000753024	ldrb	w8, [sp, #0x1f]
0000000000753028	sxtb	w9, w8
000000000075302c	ldp	x10, x11, [sp, #0x8]
0000000000753030	cmp	w9, #0x0
0000000000753034	csel	x1, x10, x22, lt
0000000000753038	csel	x2, x11, x8, lt
000000000075303c	sub	x0, x29, #0x80
0000000000753040	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000753044	ldr	q0, [x0]
0000000000753048	ldr	x8, [x0, #0x10]
000000000075304c	stur	x8, [x29, #-0x50]
0000000000753050	str	q0, [x23, #0xc0]
0000000000753054	stp	xzr, xzr, [x0, #0x8]
0000000000753058	str	xzr, [x0]
000000000075305c	ldrsb	w8, [sp, #0x1f]
0000000000753060	tbz	w8, #0x1f, 0x75306c
0000000000753064	ldr	x0, [sp, #0x8]
0000000000753068	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075306c	ldursb	w8, [x29, #-0x69]
0000000000753070	tbz	w8, #0x1f, 0x75307c
0000000000753074	ldur	x0, [x29, #-0x80]
0000000000753078	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075307c	ldursb	w8, [x29, #-0x89]
0000000000753080	tbz	w8, #0x1f, 0x75308c
0000000000753084	ldur	x0, [x29, #-0xa0]
0000000000753088	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075308c	ldrsb	w8, [sp, #0x37]
0000000000753090	tbz	w8, #0x1f, 0x75309c
0000000000753094	ldr	x0, [sp, #0x20]
0000000000753098	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075309c	ldursb	w8, [x29, #-0xa9]
00000000007530a0	tbz	w8, #0x1f, 0x7530ac
00000000007530a4	ldur	x0, [x29, #-0xc0]
00000000007530a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007530ac	ldrsb	w8, [sp, #0xf7]
00000000007530b0	tbz	w8, #0x1f, 0x7530bc
00000000007530b4	ldr	x0, [sp, #0xe0]
00000000007530b8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007530bc	ldrsb	w8, [sp, #0x4f]
00000000007530c0	tbz	w8, #0x1f, 0x7530cc
00000000007530c4	ldr	x0, [sp, #0x38]
00000000007530c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007530cc	ldrsb	w8, [sp, #0xd7]
00000000007530d0	tbz	w8, #0x1f, 0x7530dc
00000000007530d4	ldr	x0, [sp, #0xc0]
00000000007530d8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007530dc	ldrsb	w8, [sp, #0xb7]
00000000007530e0	tbz	w8, #0x1f, 0x7530ec
00000000007530e4	ldr	x0, [sp, #0xa0]
00000000007530e8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007530ec	ldrsb	w8, [sp, #0x67]
00000000007530f0	tbz	w8, #0x1f, 0x7530fc
00000000007530f4	ldr	x0, [sp, #0x50]
00000000007530f8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007530fc	ldrsb	w8, [sp, #0x97]
0000000000753100	tbz	w8, #0x1f, 0x75310c
0000000000753104	ldr	x0, [sp, #0x80]
0000000000753108	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075310c	ldrsb	w8, [sp, #0x7f]
0000000000753110	tbz	w8, #0x1f, 0x75311c
0000000000753114	ldr	x0, [sp, #0x68]
0000000000753118	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075311c	sub	x2, x29, #0x60
0000000000753120	mov	x8, x21
0000000000753124	mov	x0, x20
0000000000753128	mov	x1, x19
000000000075312c	bl	__ZNK12MDLSketchObj5WriteE15MDLSketchFormatRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
0000000000753130	ldursb	w8, [x29, #-0x49]
0000000000753134	tbz	w8, #0x1f, 0x753140
0000000000753138	ldur	x0, [x29, #-0x60]
000000000075313c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000753140	ldp	x29, x30, [sp, #0x1c0]
0000000000753144	ldp	x20, x19, [sp, #0x1b0]
0000000000753148	ldp	x22, x21, [sp, #0x1a0]
000000000075314c	ldp	x24, x23, [sp, #0x190]
0000000000753150	ldp	x28, x27, [sp, #0x180]
0000000000753154	add	sp, sp, #0x1d0
0000000000753158	ret
000000000075315c	mov	x19, x0
0000000000753160	ldursb	w8, [x29, #-0x49]
0000000000753164	tbz	w8, #0x1f, 0x753274
0000000000753168	ldur	x0, [x29, #-0x60]
000000000075316c	b	0x753270
0000000000753170	mov	x19, x0
0000000000753174	ldrsb	w8, [sp, #0x1f]
0000000000753178	tbz	w8, #0x1f, 0x75318c
000000000075317c	ldr	x0, [sp, #0x8]
0000000000753180	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000753184	b	0x75318c
0000000000753188	mov	x19, x0
000000000075318c	ldursb	w8, [x29, #-0x69]
0000000000753190	tbz	w8, #0x1f, 0x7531a4
0000000000753194	ldur	x0, [x29, #-0x80]
0000000000753198	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075319c	b	0x7531a4
00000000007531a0	mov	x19, x0
00000000007531a4	ldursb	w8, [x29, #-0x89]
00000000007531a8	tbz	w8, #0x1f, 0x7531bc
00000000007531ac	ldur	x0, [x29, #-0xa0]
00000000007531b0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007531b4	b	0x7531bc
00000000007531b8	mov	x19, x0
00000000007531bc	ldrsb	w8, [sp, #0x37]
00000000007531c0	tbz	w8, #0x1f, 0x7531d4
00000000007531c4	ldr	x0, [sp, #0x20]
00000000007531c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007531cc	b	0x7531d4
00000000007531d0	mov	x19, x0
00000000007531d4	ldursb	w8, [x29, #-0xa9]
00000000007531d8	tbz	w8, #0x1f, 0x7531ec
00000000007531dc	ldur	x0, [x29, #-0xc0]
00000000007531e0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007531e4	b	0x7531ec
00000000007531e8	mov	x19, x0
00000000007531ec	ldrsb	w8, [sp, #0xf7]
00000000007531f0	tbz	w8, #0x1f, 0x753204
00000000007531f4	ldr	x0, [sp, #0xe0]
00000000007531f8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000007531fc	b	0x753204
0000000000753200	mov	x19, x0
0000000000753204	ldrsb	w8, [sp, #0x4f]
0000000000753208	tbz	w8, #0x1f, 0x75321c
000000000075320c	ldr	x0, [sp, #0x38]
0000000000753210	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000753214	b	0x75321c
0000000000753218	mov	x19, x0
000000000075321c	ldrsb	w8, [sp, #0xd7]
0000000000753220	tbz	w8, #0x1f, 0x753234
0000000000753224	ldr	x0, [sp, #0xc0]
0000000000753228	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075322c	b	0x753234
0000000000753230	mov	x19, x0
; ... (truncated 24 instructions)
```

### `MDLSketchByteQuint::MDLSketchByteQuint(MDLSketchID, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN18MDLSketchByteQuintC2E11MDLSketchIDRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：78 行

```asm
00000000000a1060	sub	sp, sp, #0x140
00000000000a1064	stp	x22, x21, [sp, #0x110]
00000000000a1068	stp	x20, x19, [sp, #0x120]
00000000000a106c	stp	x29, x30, [sp, #0x130]
00000000000a1070	add	x29, sp, #0x130
00000000000a1074	mov	x19, x0
00000000000a1078	str	w1, [x0, #0x8]
00000000000a107c	stp	xzr, xzr, [x0, #0x18]
00000000000a1080	str	xzr, [x0, #0x10]
00000000000a1084	str	wzr, [x0, #0x28]
00000000000a1088	adrp	x8, 2358 ; 0x9d7000
00000000000a108c	add	x8, x8, #0x648
00000000000a1090	add	x8, x8, #0x10
00000000000a1094	str	x8, [x0]
00000000000a1098	mov	x0, sp
00000000000a109c	mov	x1, x2
00000000000a10a0	mov	w2, #0x8
00000000000a10a4	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000000a10a8	mov	x1, sp
00000000000a10ac	mov	x0, x19
00000000000a10b0	bl	__ZN12MDLSketchObj7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a10b4	str	w0, [x19, #0x2c]
00000000000a10b8	mov	x1, sp
00000000000a10bc	mov	x0, x19
00000000000a10c0	bl	__ZN12MDLSketchObj7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a10c4	str	w0, [x19, #0x30]
00000000000a10c8	mov	x1, sp
00000000000a10cc	mov	x0, x19
00000000000a10d0	bl	__ZN12MDLSketchObj7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a10d4	str	w0, [x19, #0x34]
00000000000a10d8	mov	x1, sp
00000000000a10dc	mov	x0, x19
00000000000a10e0	bl	__ZN12MDLSketchObj7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a10e4	str	w0, [x19, #0x38]
00000000000a10e8	mov	x20, sp
00000000000a10ec	mov	x1, sp
00000000000a10f0	mov	x0, x19
00000000000a10f4	bl	__ZN12MDLSketchObj7GetByteERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000a10f8	str	w0, [x19, #0x3c]
00000000000a10fc	adrp	x21, 2307 ; 0x9a4000
00000000000a1100	ldr	x21, [x21, #0xa08] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000000a1104	ldr	x8, [x21]
00000000000a1108	str	x8, [sp]
00000000000a110c	ldr	x9, [x21, #0x18]
00000000000a1110	ldur	x8, [x8, #-0x18]
00000000000a1114	str	x9, [x20, x8]
00000000000a1118	add	x20, x20, #0x10
00000000000a111c	adrp	x8, 2359 ; 0x9d8000
00000000000a1120	add	x8, x8, #0x750
00000000000a1124	add	x8, x8, #0x10
00000000000a1128	str	x8, [sp, #0x10]
00000000000a112c	ldrsb	w8, [sp, #0x67]
00000000000a1130	tbz	w8, #0x1f, 0xa113c
00000000000a1134	ldr	x0, [sp, #0x50]
00000000000a1138	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a113c	mov	x0, x20
00000000000a1140	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000000a1144	add	x1, x21, #0x8
00000000000a1148	mov	x20, sp
00000000000a114c	mov	x0, sp
00000000000a1150	bl	0x888e84 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
00000000000a1154	add	x0, x20, #0x78
00000000000a1158	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000000a115c	mov	x0, x19
00000000000a1160	ldp	x29, x30, [sp, #0x130]
00000000000a1164	ldp	x20, x19, [sp, #0x120]
00000000000a1168	ldp	x22, x21, [sp, #0x110]
00000000000a116c	add	sp, sp, #0x140
00000000000a1170	ret
00000000000a1174	mov	x20, x0
00000000000a1178	b	0xa1188
00000000000a117c	mov	x20, x0
00000000000a1180	mov	x0, sp
00000000000a1184	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000000a1188	mov	x0, x19
00000000000a118c	bl	__ZN12MDLSketchObjD2Ev
00000000000a1190	mov	x0, x20
00000000000a1194	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLSketchByteQuint::~MDLSketchByteQuint()`

- **符号原名**：`__ZN18MDLSketchByteQuintD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000758f14	stp	x29, x30, [sp, #-0x10]!
0000000000758f18	mov	x29, sp
0000000000758f1c	bl	__ZN12MDLSketchObjD2Ev
0000000000758f20	ldp	x29, x30, [sp], #0x10
0000000000758f24	b	0x889280 ; symbol stub for: __ZdlPv
```


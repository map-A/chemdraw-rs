# 类反汇编规范：`CDColor`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：28

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDColor::CDColor()` | 5 | Medium |
| `CDColor::CDColor()` | 5 | Medium |
| `CDColor::CDColor(CDColor const&)` | 7 | Medium |
| `CDColor::CDColor(CDColor const&)` | 7 | Medium |
| `CDColor::CDColor(CDXColor const&)` | 8 | Medium |
| `CDColor::CDColor(CDXColor const&)` | 8 | Medium |
| `CDColor::CDColor(double, double, double, double)` | 26 | Medium |
| `CDColor::CDColor(double, double, double, double)` | 1 | Trivial/Inline |
| `CDColor::CDColor(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 172 | Complex |
| `CDColor::CDColor(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `CDColor::Serialize() const` | 72 | Complex |
| `CDColor::CDColor(RGBColor const&)` | 8 | Medium |
| `CDColor::CDColor(RGBColor const&)` | 8 | Medium |
| `CDColor::CDColor(ColorMethod)` | 5 | Medium |
| `CDColor::CDColor(ColorMethod)` | 5 | Medium |
| `CDColor::CDColor(RGBColor const&, double)` | 11 | Medium |
| `CDColor::CDColor(RGBColor const&, double)` | 11 | Medium |
| `CDColor::Fade(int) const` | 49 | Complex |
| `CDColor::operator==(CDColor const&) const` | 23 | Medium |
| `CDColor::BlendColorComponent(unsigned short const&, unsigned short const&, double) const` | 11 | Medium |
| `CDColor::Blend(CDColor const&, double) const` | 34 | Complex |
| `CDColor::ContrastGray(bool) const` | 41 | Complex |
| `CDColor::operator<(CDColor const&) const` | 27 | Medium |
| `CDColor::operator!=(CDColor const&) const` | 25 | Medium |
| `CDColor::SetHex(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 116 | Complex |
| `CDColor::GetHexRGBA() const` | 90 | Complex |
| `CDColor::GetHexRGB() const` | 117 | Complex |
| `CDColor::Complement() const` | 24 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDColor::CDColor(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN7CDColorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：172 行

```asm
0000000000103200	sub	sp, sp, #0x80
0000000000103204	stp	x22, x21, [sp, #0x50]
0000000000103208	stp	x20, x19, [sp, #0x60]
000000000010320c	stp	x29, x30, [sp, #0x70]
0000000000103210	add	x29, sp, #0x70
0000000000103214	mov	x20, x1
0000000000103218	mov	x19, x0
000000000010321c	strh	wzr, [x0, #0x4]
0000000000103220	str	wzr, [x0]
0000000000103224	mov	w8, #0xffff
0000000000103228	str	w8, [x0, #0xc]
000000000010322c	ldrsb	w8, [x1, #0x17]
0000000000103230	tbnz	w8, #0x1f, 0x10324c
0000000000103234	and	x8, x8, #0xff
0000000000103238	cmp	w8, #0x8
000000000010323c	b.eq	0x103264
0000000000103240	cmp	w8, #0x10
0000000000103244	b.eq	0x1032a0
0000000000103248	b	0x103298
000000000010324c	ldr	x8, [x20, #0x8]
0000000000103250	cmp	x8, #0x8
0000000000103254	b.eq	0x103420
0000000000103258	cmp	x8, #0x10
000000000010325c	b.eq	0x1032a0
0000000000103260	b	0x103298
0000000000103264	ldr	x9, [x20]
0000000000103268	mov	x10, #0x4142
000000000010326c	movk	x10, #0x4b43, lsl #16
0000000000103270	movk	x10, #0x5247, lsl #32
0000000000103274	movk	x10, #0x444e, lsl #48
0000000000103278	cmp	x9, x10
000000000010327c	b.eq	0x10346c
0000000000103280	mov	x10, #0x4f46
0000000000103284	movk	x10, #0x4552, lsl #16
0000000000103288	movk	x10, #0x5247, lsl #32
000000000010328c	movk	x10, #0x444e, lsl #48
0000000000103290	cmp	x9, x10
0000000000103294	b.eq	0x103464
0000000000103298	cmp	x8, #0xc
000000000010329c	b.ne	0x10345c
00000000001032a0	mov	w8, #0x1
00000000001032a4	str	w8, [x19, #0x8]
00000000001032a8	stur	xzr, [x29, #-0x30]
00000000001032ac	add	x21, sp, #0x20
00000000001032b0	add	x0, sp, #0x20
00000000001032b4	add	x4, sp, #0x8
00000000001032b8	mov	x1, x20
00000000001032bc	mov	x2, #0x0
00000000001032c0	mov	w3, #0x4
00000000001032c4	bl	0x575548 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000001032c8	ldrsb	w8, [sp, #0x37]
00000000001032cc	ldr	x9, [sp, #0x20]
00000000001032d0	cmp	w8, #0x0
00000000001032d4	csel	x0, x9, x21, lt
00000000001032d8	sub	x1, x29, #0x30
00000000001032dc	mov	w2, #0x10
00000000001032e0	bl	0x576304 ; symbol stub for: _strtol
00000000001032e4	strh	w0, [x19]
00000000001032e8	add	x0, sp, #0x8
00000000001032ec	sub	x4, x29, #0x28
00000000001032f0	mov	x1, x20
00000000001032f4	mov	w2, #0x4
00000000001032f8	mov	w3, #0x4
00000000001032fc	bl	0x575548 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
0000000000103300	ldrsb	w8, [sp, #0x37]
0000000000103304	tbz	w8, #0x1f, 0x103310
0000000000103308	ldr	x0, [sp, #0x20]
000000000010330c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000103310	ldur	q0, [sp, #0x8]
0000000000103314	str	q0, [sp, #0x20]
0000000000103318	ldp	x8, x9, [sp, #0x18]
000000000010331c	str	x8, [sp, #0x30]
0000000000103320	ldrsb	w8, [sp, #0x37]
0000000000103324	cmp	w8, #0x0
0000000000103328	add	x8, sp, #0x20
000000000010332c	csel	x0, x9, x8, lt
0000000000103330	sub	x1, x29, #0x30
0000000000103334	mov	w2, #0x10
0000000000103338	bl	0x576304 ; symbol stub for: _strtol
000000000010333c	strh	w0, [x19, #0x2]
0000000000103340	add	x0, sp, #0x8
0000000000103344	sub	x4, x29, #0x28
0000000000103348	mov	x1, x20
000000000010334c	mov	w2, #0x8
0000000000103350	mov	w3, #0x4
0000000000103354	bl	0x575548 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
0000000000103358	ldrsb	w8, [sp, #0x37]
000000000010335c	tbz	w8, #0x1f, 0x103368
0000000000103360	ldr	x0, [sp, #0x20]
0000000000103364	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000103368	ldur	q0, [sp, #0x8]
000000000010336c	str	q0, [sp, #0x20]
0000000000103370	ldp	x8, x9, [sp, #0x18]
0000000000103374	str	x8, [sp, #0x30]
0000000000103378	ldrsb	w8, [sp, #0x37]
000000000010337c	cmp	w8, #0x0
0000000000103380	add	x8, sp, #0x20
0000000000103384	csel	x0, x9, x8, lt
0000000000103388	sub	x1, x29, #0x30
000000000010338c	mov	w2, #0x10
0000000000103390	bl	0x576304 ; symbol stub for: _strtol
0000000000103394	strh	w0, [x19, #0x4]
0000000000103398	ldrb	w8, [x20, #0x17]
000000000010339c	sxtb	w9, w8
00000000001033a0	ldr	x10, [x20, #0x8]
00000000001033a4	cmp	w9, #0x0
00000000001033a8	csel	x8, x10, x8, lt
00000000001033ac	cmp	x8, #0x10
00000000001033b0	b.ne	0x10340c
00000000001033b4	add	x0, sp, #0x8
00000000001033b8	sub	x4, x29, #0x28
00000000001033bc	mov	x1, x20
00000000001033c0	mov	w2, #0xc
00000000001033c4	mov	w3, #0x4
00000000001033c8	bl	0x575548 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000001033cc	ldrsb	w8, [sp, #0x37]
00000000001033d0	tbz	w8, #0x1f, 0x1033dc
00000000001033d4	ldr	x0, [sp, #0x20]
00000000001033d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001033dc	ldur	q0, [sp, #0x8]
00000000001033e0	str	q0, [sp, #0x20]
00000000001033e4	ldp	x8, x9, [sp, #0x18]
00000000001033e8	str	x8, [sp, #0x30]
00000000001033ec	ldrsb	w8, [sp, #0x37]
00000000001033f0	cmp	w8, #0x0
00000000001033f4	add	x8, sp, #0x20
00000000001033f8	csel	x0, x9, x8, lt
00000000001033fc	sub	x1, x29, #0x30
0000000000103400	mov	w2, #0x10
0000000000103404	bl	0x576304 ; symbol stub for: _strtol
0000000000103408	str	w0, [x19, #0xc]
000000000010340c	ldrsb	w8, [sp, #0x37]
0000000000103410	tbz	w8, #0x1f, 0x103474
0000000000103414	ldr	x0, [sp, #0x20]
0000000000103418	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000010341c	b	0x103474
0000000000103420	ldr	x8, [x20]
0000000000103424	ldr	x9, [x8]
0000000000103428	mov	x10, #0x4f46
000000000010342c	movk	x10, #0x4552, lsl #16
0000000000103430	movk	x10, #0x5247, lsl #32
0000000000103434	movk	x10, #0x444e, lsl #48
0000000000103438	cmp	x9, x10
000000000010343c	b.eq	0x103464
0000000000103440	ldr	x8, [x8]
0000000000103444	mov	x9, #0x4142
0000000000103448	movk	x9, #0x4b43, lsl #16
000000000010344c	movk	x9, #0x5247, lsl #32
0000000000103450	movk	x9, #0x444e, lsl #48
0000000000103454	cmp	x8, x9
0000000000103458	b.eq	0x10346c
000000000010345c	str	wzr, [x19, #0x8]
0000000000103460	b	0x103474
0000000000103464	mov	w8, #0x3
0000000000103468	b	0x103470
000000000010346c	mov	w8, #0x2
0000000000103470	str	w8, [x19, #0x8]
0000000000103474	mov	x0, x19
0000000000103478	ldp	x29, x30, [sp, #0x70]
000000000010347c	ldp	x20, x19, [sp, #0x60]
0000000000103480	ldp	x22, x21, [sp, #0x50]
0000000000103484	add	sp, sp, #0x80
0000000000103488	ret
000000000010348c	b	0x103494
0000000000103490	b	0x103494
0000000000103494	mov	x19, x0
0000000000103498	ldrsb	w8, [sp, #0x37]
000000000010349c	tbz	w8, #0x1f, 0x1034a8
00000000001034a0	ldr	x0, [sp, #0x20]
00000000001034a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001034a8	mov	x0, x19
00000000001034ac	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDColor::GetHexRGB() const`

- **符号原名**：`__ZNK7CDColor9GetHexRGBEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：117 行

```asm
0000000000103db4	sub	sp, sp, #0x150
0000000000103db8	stp	x22, x21, [sp, #0x120]
0000000000103dbc	stp	x20, x19, [sp, #0x130]
0000000000103dc0	stp	x29, x30, [sp, #0x140]
0000000000103dc4	add	x29, sp, #0x140
0000000000103dc8	mov	x20, x0
0000000000103dcc	mov	x19, x8
0000000000103dd0	add	x21, sp, #0x8
0000000000103dd4	add	x0, sp, #0x8
0000000000103dd8	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
0000000000103ddc	add	x21, x21, #0x10
0000000000103de0	adrp	x1, 1299 ; 0x616000
0000000000103de4	add	x1, x1, #0xf40 ; literal pool for: "#"
0000000000103de8	mov	x0, x21
0000000000103dec	mov	w2, #0x1
0000000000103df0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000103df4	mov	w8, #0x30
0000000000103df8	strb	w8, [sp]
0000000000103dfc	mov	x1, sp
0000000000103e00	mov	x0, x21
0000000000103e04	bl	__ZNSt3__1lsB8ue170006INS_11char_traitsIcEEEERNS_13basic_ostreamIcT_EES6_RKNS_8__iom_t4IcEE
0000000000103e08	ldr	x8, [x0]
0000000000103e0c	ldur	x9, [x8, #-0x18]
0000000000103e10	add	x9, x0, x9
0000000000103e14	mov	w10, #0x2
0000000000103e18	str	x10, [x9, #0x18]
0000000000103e1c	ldur	x8, [x8, #-0x18]
0000000000103e20	add	x8, x0, x8
0000000000103e24	ldr	w9, [x8, #0x8]
0000000000103e28	mov	w10, #-0x4b
0000000000103e2c	and	w9, w9, w10
0000000000103e30	orr	w9, w9, #0x8
0000000000103e34	str	w9, [x8, #0x8]
0000000000103e38	ldrb	w1, [x20, #0x1]
0000000000103e3c	bl	0x5756d4 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEj
0000000000103e40	mov	w8, #0x30
0000000000103e44	strb	w8, [sp]
0000000000103e48	mov	x1, sp
0000000000103e4c	mov	x0, x21
0000000000103e50	bl	__ZNSt3__1lsB8ue170006INS_11char_traitsIcEEEERNS_13basic_ostreamIcT_EES6_RKNS_8__iom_t4IcEE
0000000000103e54	ldr	x8, [x0]
0000000000103e58	ldur	x9, [x8, #-0x18]
0000000000103e5c	add	x9, x0, x9
0000000000103e60	mov	w10, #0x2
0000000000103e64	str	x10, [x9, #0x18]
0000000000103e68	ldur	x8, [x8, #-0x18]
0000000000103e6c	add	x8, x0, x8
0000000000103e70	ldr	w9, [x8, #0x8]
0000000000103e74	mov	w10, #-0x4b
0000000000103e78	and	w9, w9, w10
0000000000103e7c	orr	w9, w9, #0x8
0000000000103e80	str	w9, [x8, #0x8]
0000000000103e84	ldrb	w1, [x20, #0x3]
0000000000103e88	bl	0x5756d4 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEj
0000000000103e8c	mov	w8, #0x30
0000000000103e90	strb	w8, [sp]
0000000000103e94	mov	x1, sp
0000000000103e98	mov	x0, x21
0000000000103e9c	bl	__ZNSt3__1lsB8ue170006INS_11char_traitsIcEEEERNS_13basic_ostreamIcT_EES6_RKNS_8__iom_t4IcEE
0000000000103ea0	ldr	x8, [x0]
0000000000103ea4	ldur	x9, [x8, #-0x18]
0000000000103ea8	add	x9, x0, x9
0000000000103eac	mov	w10, #0x2
0000000000103eb0	str	x10, [x9, #0x18]
0000000000103eb4	ldur	x8, [x8, #-0x18]
0000000000103eb8	add	x8, x0, x8
0000000000103ebc	ldr	w9, [x8, #0x8]
0000000000103ec0	mov	w10, #-0x4b
0000000000103ec4	and	w9, w9, w10
0000000000103ec8	orr	w9, w9, #0x8
0000000000103ecc	str	w9, [x8, #0x8]
0000000000103ed0	ldrb	w1, [x20, #0x5]
0000000000103ed4	bl	0x5756d4 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEj
0000000000103ed8	add	x21, sp, #0x8
0000000000103edc	add	x20, x21, #0x18
0000000000103ee0	mov	x8, x19
0000000000103ee4	mov	x0, x20
0000000000103ee8	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
0000000000103eec	adrp	x19, 1399 ; 0x67a000
0000000000103ef0	ldr	x19, [x19, #0x9e0] ; literal pool symbol address: __ZTTNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
0000000000103ef4	ldr	x8, [x19]
0000000000103ef8	str	x8, [sp, #0x8]
0000000000103efc	ldur	x8, [x8, #-0x18]
0000000000103f00	ldp	x9, x10, [x19, #0x40]
0000000000103f04	str	x9, [x21, x8]
0000000000103f08	adrp	x8, 1399 ; 0x67a000
0000000000103f0c	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
0000000000103f10	add	x8, x8, #0x10
0000000000103f14	stp	x10, x8, [sp, #0x18]
0000000000103f18	ldrsb	w8, [sp, #0x77]
0000000000103f1c	tbz	w8, #0x1f, 0x103f28
0000000000103f20	ldr	x0, [sp, #0x60]
0000000000103f24	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000103f28	mov	x0, x20
0000000000103f2c	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
0000000000103f30	add	x1, x19, #0x8
0000000000103f34	add	x19, sp, #0x8
0000000000103f38	add	x0, sp, #0x8
0000000000103f3c	bl	0x575710 ; symbol stub for: __ZNSt3__114basic_iostreamIcNS_11char_traitsIcEEED2Ev
0000000000103f40	add	x0, x19, #0x80
0000000000103f44	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
0000000000103f48	ldp	x29, x30, [sp, #0x140]
0000000000103f4c	ldp	x20, x19, [sp, #0x130]
0000000000103f50	ldp	x22, x21, [sp, #0x120]
0000000000103f54	add	sp, sp, #0x150
0000000000103f58	ret
0000000000103f5c	b	0x103f74
0000000000103f60	b	0x103f74
0000000000103f64	b	0x103f74
0000000000103f68	b	0x103f74
0000000000103f6c	b	0x103f74
0000000000103f70	b	0x103f74
0000000000103f74	mov	x19, x0
0000000000103f78	add	x0, sp, #0x8
0000000000103f7c	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
0000000000103f80	mov	x0, x19
0000000000103f84	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDColor::SetHex(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN7CDColor6SetHexERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：116 行

```asm
00000000001039dc	sub	sp, sp, #0x70
00000000001039e0	stp	x20, x19, [sp, #0x50]
00000000001039e4	stp	x29, x30, [sp, #0x60]
00000000001039e8	add	x29, sp, #0x60
00000000001039ec	mov	x19, x0
00000000001039f0	ldrsb	w8, [x1, #0x17]
00000000001039f4	tbnz	w8, #0x1f, 0x103a0c
00000000001039f8	ldr	q0, [x1]
00000000001039fc	str	q0, [sp, #0x30]
0000000000103a00	ldr	x8, [x1, #0x10]
0000000000103a04	str	x8, [sp, #0x40]
0000000000103a08	b	0x103a1c
0000000000103a0c	ldp	x8, x2, [x1]
0000000000103a10	add	x0, sp, #0x30
0000000000103a14	mov	x1, x8
0000000000103a18	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000103a1c	ldrsb	w8, [sp, #0x47]
0000000000103a20	tbnz	w8, #0x1f, 0x103a48
0000000000103a24	and	w8, w8, #0xff
0000000000103a28	cbz	w8, 0x103b80
0000000000103a2c	ldrb	w9, [sp, #0x30]
0000000000103a30	cmp	w9, #0x23
0000000000103a34	b.eq	0x103a60
0000000000103a38	str	xzr, [sp, #0x28]
0000000000103a3c	mov	w9, #0xff
0000000000103a40	stp	w9, wzr, [sp, #0x20]
0000000000103a44	b	0x103a88
0000000000103a48	ldr	x8, [sp, #0x38]
0000000000103a4c	cbz	x8, 0x103b78
0000000000103a50	ldr	x8, [sp, #0x30]
0000000000103a54	ldrb	w8, [x8]
0000000000103a58	cmp	w8, #0x23
0000000000103a5c	b.ne	0x103aa0
0000000000103a60	add	x0, sp, #0x30
0000000000103a64	mov	x1, #0x0
0000000000103a68	mov	w2, #0x1
0000000000103a6c	bl	0x57547c ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm
0000000000103a70	ldrsb	w8, [sp, #0x47]
0000000000103a74	str	xzr, [sp, #0x28]
0000000000103a78	mov	w9, #0xff
0000000000103a7c	stp	w9, wzr, [sp, #0x20]
0000000000103a80	tbnz	w8, #0x1f, 0x103aac
0000000000103a84	and	w8, w8, #0xff
0000000000103a88	add	x0, sp, #0x30
0000000000103a8c	cmp	w8, #0x6
0000000000103a90	b.eq	0x103af4
0000000000103a94	cmp	w8, #0x8
0000000000103a98	b.eq	0x103ac4
0000000000103a9c	b	0x103b18
0000000000103aa0	str	xzr, [sp, #0x28]
0000000000103aa4	mov	w8, #0xff
0000000000103aa8	stp	w8, wzr, [sp, #0x20]
0000000000103aac	ldr	x8, [sp, #0x38]
0000000000103ab0	cmp	x8, #0x6
0000000000103ab4	b.eq	0x103af0
0000000000103ab8	cmp	x8, #0x8
0000000000103abc	b.ne	0x103b14
0000000000103ac0	ldr	x0, [sp, #0x30]
0000000000103ac4	add	x8, sp, #0x20
0000000000103ac8	add	x9, sp, #0x24
0000000000103acc	stp	x9, x8, [sp, #0x10]
0000000000103ad0	add	x8, sp, #0x28
0000000000103ad4	add	x9, sp, #0x2c
0000000000103ad8	stp	x9, x8, [sp]
0000000000103adc	adrp	x1, 1301 ; 0x618000
0000000000103ae0	add	x1, x1, #0x9da ; literal pool for: "%02x%02x%02x%02x"
0000000000103ae4	bl	0x576268 ; symbol stub for: _sscanf
0000000000103ae8	ldr	w8, [sp, #0x20]
0000000000103aec	b	0x103b3c
0000000000103af0	ldr	x0, [sp, #0x30]
0000000000103af4	add	x8, sp, #0x24
0000000000103af8	str	x8, [sp, #0x10]
0000000000103afc	add	x8, sp, #0x28
0000000000103b00	add	x9, sp, #0x2c
0000000000103b04	stp	x9, x8, [sp]
0000000000103b08	adrp	x1, 1301 ; 0x618000
0000000000103b0c	add	x1, x1, #0x9eb ; literal pool for: "%02x%02x%02x"
0000000000103b10	b	0x103b34
0000000000103b14	ldr	x0, [sp, #0x30]
0000000000103b18	add	x8, sp, #0x24
0000000000103b1c	str	x8, [sp, #0x10]
0000000000103b20	add	x8, sp, #0x28
0000000000103b24	add	x9, sp, #0x2c
0000000000103b28	stp	x9, x8, [sp]
0000000000103b2c	adrp	x1, 1301 ; 0x618000
0000000000103b30	add	x1, x1, #0x9f8 ; literal pool for: "%01x%01x%01x"
0000000000103b34	bl	0x576268 ; symbol stub for: _sscanf
0000000000103b38	mov	w8, #0xff
0000000000103b3c	orr	w8, w8, w8, lsl #8
0000000000103b40	and	w8, w8, #0xffff
0000000000103b44	ldr	w9, [sp, #0x2c]
0000000000103b48	orr	w9, w9, w9, lsl #8
0000000000103b4c	strh	w9, [x19]
0000000000103b50	ldr	w9, [sp, #0x28]
0000000000103b54	orr	w9, w9, w9, lsl #8
0000000000103b58	strh	w9, [x19, #0x2]
0000000000103b5c	ldr	w9, [sp, #0x24]
0000000000103b60	orr	w9, w9, w9, lsl #8
0000000000103b64	strh	w9, [x19, #0x4]
0000000000103b68	mov	w9, #0x1
0000000000103b6c	stp	w9, w8, [x19, #0x8]
0000000000103b70	ldrsb	w8, [sp, #0x47]
0000000000103b74	tbz	w8, #0x1f, 0x103b80
0000000000103b78	ldr	x0, [sp, #0x30]
0000000000103b7c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000103b80	ldp	x29, x30, [sp, #0x60]
0000000000103b84	ldp	x20, x19, [sp, #0x50]
0000000000103b88	add	sp, sp, #0x70
0000000000103b8c	ret
0000000000103b90	mov	x19, x0
0000000000103b94	ldrsb	w8, [sp, #0x47]
0000000000103b98	tbz	w8, #0x1f, 0x103ba4
0000000000103b9c	ldr	x0, [sp, #0x30]
0000000000103ba0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000103ba4	mov	x0, x19
0000000000103ba8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDColor::GetHexRGBA() const`

- **符号原名**：`__ZNK7CDColor10GetHexRGBAEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：90 行

```asm
0000000000103bac	sub	sp, sp, #0x160
0000000000103bb0	stp	x22, x21, [sp, #0x130]
0000000000103bb4	stp	x20, x19, [sp, #0x140]
0000000000103bb8	stp	x29, x30, [sp, #0x150]
0000000000103bbc	add	x29, sp, #0x150
0000000000103bc0	mov	x20, x0
0000000000103bc4	mov	x19, x8
0000000000103bc8	add	x0, sp, #0x28
0000000000103bcc	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
0000000000103bd0	add	x21, sp, #0x10
0000000000103bd4	add	x8, sp, #0x10
0000000000103bd8	mov	x0, x20
0000000000103bdc	bl	__ZNK7CDColor9GetHexRGBEv
0000000000103be0	ldrb	w8, [sp, #0x27]
0000000000103be4	sxtb	w9, w8
0000000000103be8	ldp	x10, x11, [sp, #0x10]
0000000000103bec	cmp	w9, #0x0
0000000000103bf0	csel	x1, x10, x21, lt
0000000000103bf4	csel	x2, x11, x8, lt
0000000000103bf8	add	x0, sp, #0x28
0000000000103bfc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000103c00	mov	w8, #0x30
0000000000103c04	strb	w8, [sp, #0x8]
0000000000103c08	add	x1, sp, #0x8
0000000000103c0c	bl	__ZNSt3__1lsB8ue170006INS_11char_traitsIcEEEERNS_13basic_ostreamIcT_EES6_RKNS_8__iom_t4IcEE
0000000000103c10	ldr	x8, [x0]
0000000000103c14	ldur	x9, [x8, #-0x18]
0000000000103c18	add	x9, x0, x9
0000000000103c1c	mov	w10, #0x2
0000000000103c20	str	x10, [x9, #0x18]
0000000000103c24	ldur	x8, [x8, #-0x18]
0000000000103c28	add	x8, x0, x8
0000000000103c2c	ldr	w9, [x8, #0x8]
0000000000103c30	mov	w10, #-0x4b
0000000000103c34	and	w9, w9, w10
0000000000103c38	orr	w9, w9, #0x8
0000000000103c3c	str	w9, [x8, #0x8]
0000000000103c40	ldrb	w1, [x20, #0xd]
0000000000103c44	bl	0x5756d4 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEj
0000000000103c48	ldrsb	w8, [sp, #0x27]
0000000000103c4c	tbz	w8, #0x1f, 0x103c58
0000000000103c50	ldr	x0, [sp, #0x10]
0000000000103c54	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000103c58	add	x21, sp, #0x28
0000000000103c5c	add	x20, x21, #0x8
0000000000103c60	mov	x8, x19
0000000000103c64	mov	x0, x20
0000000000103c68	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
0000000000103c6c	adrp	x19, 1399 ; 0x67a000
0000000000103c70	ldr	x19, [x19, #0x9f0] ; literal pool symbol address: __ZTTNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
0000000000103c74	ldr	x8, [x19]
0000000000103c78	str	x8, [sp, #0x28]
0000000000103c7c	ldr	x9, [x19, #0x18]
0000000000103c80	ldur	x8, [x8, #-0x18]
0000000000103c84	str	x9, [x21, x8]
0000000000103c88	adrp	x8, 1399 ; 0x67a000
0000000000103c8c	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
0000000000103c90	add	x8, x8, #0x10
0000000000103c94	str	x8, [sp, #0x30]
0000000000103c98	ldrsb	w8, [sp, #0x87]
0000000000103c9c	tbz	w8, #0x1f, 0x103ca8
0000000000103ca0	ldr	x0, [sp, #0x70]
0000000000103ca4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000103ca8	mov	x0, x20
0000000000103cac	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
0000000000103cb0	add	x1, x19, #0x8
0000000000103cb4	add	x19, sp, #0x28
0000000000103cb8	add	x0, sp, #0x28
0000000000103cbc	bl	0x57568c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
0000000000103cc0	add	x0, x19, #0x70
0000000000103cc4	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
0000000000103cc8	ldp	x29, x30, [sp, #0x150]
0000000000103ccc	ldp	x20, x19, [sp, #0x140]
0000000000103cd0	ldp	x22, x21, [sp, #0x130]
0000000000103cd4	add	sp, sp, #0x160
0000000000103cd8	ret
0000000000103cdc	b	0x103d00
0000000000103ce0	b	0x103ce8
0000000000103ce4	b	0x103ce8
0000000000103ce8	mov	x19, x0
0000000000103cec	ldrsb	w8, [sp, #0x27]
0000000000103cf0	tbz	w8, #0x1f, 0x103d04
0000000000103cf4	ldr	x0, [sp, #0x10]
0000000000103cf8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000103cfc	b	0x103d04
0000000000103d00	mov	x19, x0
0000000000103d04	add	x0, sp, #0x28
0000000000103d08	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
0000000000103d0c	mov	x0, x19
0000000000103d10	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDColor::Serialize() const`

- **符号原名**：`__ZNK7CDColor9SerializeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：72 行

```asm
00000000001034b4	sub	sp, sp, #0x170
00000000001034b8	stp	x28, x27, [sp, #0x140]
00000000001034bc	stp	x20, x19, [sp, #0x150]
00000000001034c0	stp	x29, x30, [sp, #0x160]
00000000001034c4	add	x29, sp, #0x160
00000000001034c8	mov	x20, x0
00000000001034cc	mov	x19, x8
00000000001034d0	adrp	x8, 1399 ; 0x67a000
00000000001034d4	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000001034d8	ldr	x8, [x8]
00000000001034dc	stur	x8, [x29, #-0x28]
00000000001034e0	adrp	x1, 1297 ; 0x614000
00000000001034e4	add	x1, x1, #0xcff ; literal pool for: ""
00000000001034e8	mov	x0, x19
00000000001034ec	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001034f0	ldr	w8, [x20, #0x8]
00000000001034f4	cmp	w8, #0x1
00000000001034f8	b.eq	0x10352c
00000000001034fc	cmp	w8, #0x2
0000000000103500	b.eq	0x103518
0000000000103504	cmp	w8, #0x3
0000000000103508	b.ne	0x103584
000000000010350c	adrp	x1, 1301 ; 0x618000
0000000000103510	add	x1, x1, #0x9b7 ; literal pool for: "FOREGRND"
0000000000103514	b	0x103520
0000000000103518	adrp	x1, 1301 ; 0x618000
000000000010351c	add	x1, x1, #0x9c0 ; literal pool for: "BACKGRND"
0000000000103520	mov	x0, x19
0000000000103524	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000103528	b	0x103584
000000000010352c	ldrh	w8, [x20]
0000000000103530	ldrh	w9, [x20, #0x2]
0000000000103534	ldrh	w10, [x20, #0x4]
0000000000103538	ldrh	w11, [x20, #0xc]
000000000010353c	stp	x10, x11, [sp, #0x10]
0000000000103540	stp	x8, x9, [sp]
0000000000103544	adrp	x2, 1301 ; 0x618000
0000000000103548	add	x2, x2, #0x9c9 ; literal pool for: "%04X%04X%04X%04X"
000000000010354c	add	x0, sp, #0x38
0000000000103550	mov	w1, #0x100
0000000000103554	bl	0x576244 ; symbol stub for: _snprintf
0000000000103558	add	x0, sp, #0x20
000000000010355c	add	x1, sp, #0x38
0000000000103560	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000103564	ldrsb	w8, [x19, #0x17]
0000000000103568	tbz	w8, #0x1f, 0x103574
000000000010356c	ldr	x0, [x19]
0000000000103570	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000103574	ldr	q0, [sp, #0x20]
0000000000103578	str	q0, [x19]
000000000010357c	ldr	x8, [sp, #0x30]
0000000000103580	str	x8, [x19, #0x10]
0000000000103584	ldur	x8, [x29, #-0x28]
0000000000103588	adrp	x9, 1399 ; 0x67a000
000000000010358c	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000103590	ldr	x9, [x9]
0000000000103594	cmp	x9, x8
0000000000103598	b.ne	0x1035b0
000000000010359c	ldp	x29, x30, [sp, #0x160]
00000000001035a0	ldp	x20, x19, [sp, #0x150]
00000000001035a4	ldp	x28, x27, [sp, #0x140]
00000000001035a8	add	sp, sp, #0x170
00000000001035ac	ret
00000000001035b0	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000001035b4	b	0x1035b8
00000000001035b8	mov	x20, x0
00000000001035bc	ldrsb	w8, [x19, #0x17]
00000000001035c0	tbz	w8, #0x1f, 0x1035cc
00000000001035c4	ldr	x0, [x19]
00000000001035c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001035cc	mov	x0, x20
00000000001035d0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDColor::Fade(int) const`

- **符号原名**：`__ZNK7CDColor4FadeEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：49 行

```asm
0000000000103694	ldr	w10, [x0]
0000000000103698	str	w10, [x8]
000000000010369c	ldrh	w9, [x0, #0x4]
00000000001036a0	strh	w9, [x8, #0x4]
00000000001036a4	ldp	w12, w11, [x0, #0x8]
00000000001036a8	str	w11, [x8, #0xc]
00000000001036ac	and	w11, w10, #0xffff
00000000001036b0	lsr	w10, w10, #16
00000000001036b4	cmp	w12, #0x1
00000000001036b8	mov	w12, #0xffff
00000000001036bc	ccmp	w11, w12, #0x0, eq
00000000001036c0	ccmp	w10, w12, #0x0, eq
00000000001036c4	ccmp	w9, w12, #0x0, eq
00000000001036c8	b.ne	0x1036e0
00000000001036cc	mov	w9, #0x0
00000000001036d0	mov	w10, #0x0
00000000001036d4	mov	w11, #0x0
00000000001036d8	str	xzr, [x8]
00000000001036dc	str	w12, [x8, #0xc]
00000000001036e0	eor	w11, w11, #0xff00
00000000001036e4	lsr	w11, w11, #8
00000000001036e8	mul	w11, w11, w1
00000000001036ec	mov	w12, #0x851f
00000000001036f0	movk	w12, #0x51eb, lsl #16
00000000001036f4	umull	x11, w11, w12
00000000001036f8	lsr	x11, x11, #37
00000000001036fc	mov	w13, #0xff
0000000000103700	sub	w11, w13, w11
0000000000103704	bfi	w11, w11, #8, #24
0000000000103708	strh	w11, [x8]
000000000010370c	eor	w10, w10, #0xff00
0000000000103710	lsr	w10, w10, #8
0000000000103714	mul	w10, w10, w1
0000000000103718	umull	x10, w10, w12
000000000010371c	lsr	x10, x10, #37
0000000000103720	sub	w10, w13, w10
0000000000103724	bfi	w10, w10, #8, #24
0000000000103728	strh	w10, [x8, #0x2]
000000000010372c	eor	w9, w9, #0xff00
0000000000103730	lsr	w9, w9, #8
0000000000103734	mul	w9, w9, w1
0000000000103738	umull	x9, w9, w12
000000000010373c	lsr	x9, x9, #37
0000000000103740	sub	w9, w13, w9
0000000000103744	bfi	w9, w9, #8, #24
0000000000103748	strh	w9, [x8, #0x4]
000000000010374c	mov	w9, #0x1
0000000000103750	str	w9, [x8, #0x8]
0000000000103754	ret
```

### `CDColor::ContrastGray(bool) const`

- **符号原名**：`__ZNK7CDColor12ContrastGrayEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：41 行

```asm
0000000000103868	sub	sp, sp, #0x40
000000000010386c	stp	x22, x21, [sp, #0x10]
0000000000103870	stp	x20, x19, [sp, #0x20]
0000000000103874	stp	x29, x30, [sp, #0x30]
0000000000103878	add	x29, sp, #0x30
000000000010387c	mov	x19, x1
0000000000103880	mov	x20, x0
0000000000103884	mov	x21, x8
0000000000103888	ldr	w8, [x0]
000000000010388c	str	w8, [sp, #0x8]
0000000000103890	ldrh	w8, [x0, #0x4]
0000000000103894	strh	w8, [sp, #0xc]
0000000000103898	add	x0, sp, #0x8
000000000010389c	bl	__Z14Color_RGBToHSLRK8RGBColor
00000000001038a0	ubfx	x8, x0, #32, #16
00000000001038a4	mov	w9, #-0xc0c0
00000000001038a8	add	w9, w8, w9
00000000001038ac	mov	w10, #0xc0c0
00000000001038b0	sub	w8, w10, w8
00000000001038b4	ubfx	x10, x0, #38, #10
00000000001038b8	cmp	w10, #0x303
00000000001038bc	csel	w8, w8, w9, lo
00000000001038c0	cmp	w19, #0x0
00000000001038c4	mov	x9, #-0x7777777777777778
00000000001038c8	movk	x9, #0x0, lsl #48
00000000001038cc	mov	x10, #-0x2222222222222223
00000000001038d0	movk	x10, #0x0, lsl #48
00000000001038d4	csel	x11, x10, x9, ne
00000000001038d8	csel	x9, x9, x10, ne
00000000001038dc	mov	w10, #0x1011
00000000001038e0	cmp	w8, w10
00000000001038e4	csel	x8, x9, x11, lt
00000000001038e8	str	x8, [x21]
00000000001038ec	ldrh	w8, [x20, #0xc]
00000000001038f0	mov	w9, #0x1
00000000001038f4	stp	w9, w8, [x21, #0x8]
00000000001038f8	ldp	x29, x30, [sp, #0x30]
00000000001038fc	ldp	x20, x19, [sp, #0x20]
0000000000103900	ldp	x22, x21, [sp, #0x10]
0000000000103904	add	sp, sp, #0x40
0000000000103908	ret
```

### `CDColor::Blend(CDColor const&, double) const`

- **符号原名**：`__ZNK7CDColor5BlendERKS_d`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：34 行

```asm
00000000001037e0	ldrb	w9, [x0, #0x1]
00000000001037e4	ldrh	w10, [x1]
00000000001037e8	lsr	x11, x10, #8
00000000001037ec	ucvtf	d1, w11
00000000001037f0	sub	x9, x9, x10, lsr #8
00000000001037f4	scvtf	d2, x9
00000000001037f8	fmadd	d1, d0, d2, d1
00000000001037fc	fcvtzu	w9, d1
0000000000103800	add	w9, w9, w9, lsl #8
0000000000103804	strh	w9, [x8]
0000000000103808	ldrb	w9, [x0, #0x3]
000000000010380c	ldrh	w10, [x1, #0x2]
0000000000103810	lsr	x11, x10, #8
0000000000103814	ucvtf	d1, w11
0000000000103818	sub	x9, x9, x10, lsr #8
000000000010381c	scvtf	d2, x9
0000000000103820	fmadd	d1, d0, d2, d1
0000000000103824	fcvtzu	w9, d1
0000000000103828	add	w9, w9, w9, lsl #8
000000000010382c	ldrb	w10, [x0, #0x5]
0000000000103830	ldrh	w11, [x1, #0x4]
0000000000103834	lsr	x12, x11, #8
0000000000103838	ucvtf	d1, w12
000000000010383c	sub	x10, x10, x11, lsr #8
0000000000103840	scvtf	d2, x10
0000000000103844	fmadd	d0, d0, d2, d1
0000000000103848	fcvtzu	w10, d0
000000000010384c	strh	w9, [x8, #0x2]
0000000000103850	add	w9, w10, w10, lsl #8
0000000000103854	strh	w9, [x8, #0x4]
0000000000103858	adrp	x9, 1160 ; 0x58b000
000000000010385c	ldr	d0, [x9, #0x640]
0000000000103860	str	d0, [x8, #0x8]
0000000000103864	ret
```

### `CDColor::operator<(CDColor const&) const`

- **符号原名**：`__ZNK7CDColorltERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
000000000010390c	ldr	w8, [x0, #0x8]
0000000000103910	ldr	w9, [x1, #0x8]
0000000000103914	cmp	w8, w9
0000000000103918	b.ne	0x103968
000000000010391c	cmp	w8, #0x1
0000000000103920	b.ne	0x103970
0000000000103924	ldrh	w8, [x0]
0000000000103928	ldrh	w9, [x1]
000000000010392c	cmp	w8, w9
0000000000103930	b.ne	0x103960
0000000000103934	ldrh	w8, [x0, #0x2]
0000000000103938	ldrh	w9, [x1, #0x2]
000000000010393c	cmp	w8, w9
0000000000103940	b.ne	0x103960
0000000000103944	ldrh	w8, [x0, #0x4]
0000000000103948	ldrh	w9, [x1, #0x4]
000000000010394c	cmp	w8, w9
0000000000103950	b.ne	0x103960
0000000000103954	ldrh	w8, [x0, #0xc]
0000000000103958	ldrh	w9, [x1, #0xc]
000000000010395c	cmp	w8, w9
0000000000103960	cset	w0, lo
0000000000103964	ret
0000000000103968	cset	w0, lt
000000000010396c	ret
0000000000103970	mov	w0, #0x0
0000000000103974	ret
```

### `CDColor::CDColor(double, double, double, double)`

- **符号原名**：`__ZN7CDColorC2Edddd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：26 行

```asm
0000000000103194	fmov	d4, #1.00000000
0000000000103198	fmin	d0, d0, d4
000000000010319c	movi	d5, #0000000000000000
00000000001031a0	fmax	d0, d0, d5
00000000001031a4	adrp	x8, 1160 ; 0x58b000
00000000001031a8	ldr	d6, [x8, #0x4a0]
00000000001031ac	fmul	d0, d0, d6
00000000001031b0	fcvtzs	w8, d0
00000000001031b4	strh	w8, [x0]
00000000001031b8	fmin	d0, d1, d4
00000000001031bc	fmax	d0, d0, d5
00000000001031c0	fmul	d0, d0, d6
00000000001031c4	fcvtzs	w8, d0
00000000001031c8	strh	w8, [x0, #0x2]
00000000001031cc	fmin	d0, d2, d4
00000000001031d0	fmax	d0, d0, d5
00000000001031d4	fmul	d0, d0, d6
00000000001031d8	fcvtzs	w8, d0
00000000001031dc	strh	w8, [x0, #0x4]
00000000001031e0	fmin	d0, d3, d4
00000000001031e4	fmax	d0, d0, d5
00000000001031e8	fmul	d0, d0, d6
00000000001031ec	fcvtzs	w8, d0
00000000001031f0	mov	w9, #0x1
00000000001031f4	stp	w9, w8, [x0, #0x8]
00000000001031f8	ret
```

### `CDColor::operator!=(CDColor const&) const`

- **符号原名**：`__ZNK7CDColorneERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
0000000000103978	ldr	w8, [x1, #0x8]
000000000010397c	ldr	w9, [x0, #0x8]
0000000000103980	cmp	w8, w9
0000000000103984	b.ne	0x1039c8
0000000000103988	cmp	w8, #0x1
000000000010398c	b.ne	0x1039d0
0000000000103990	ldrh	w8, [x0]
0000000000103994	ldrh	w9, [x1]
0000000000103998	cmp	w8, w9
000000000010399c	b.ne	0x1039c8
00000000001039a0	ldrh	w8, [x0, #0x2]
00000000001039a4	ldrh	w9, [x1, #0x2]
00000000001039a8	cmp	w8, w9
00000000001039ac	b.ne	0x1039c8
00000000001039b0	ldrh	w8, [x0, #0x4]
00000000001039b4	ldrh	w9, [x1, #0x4]
00000000001039b8	cmp	w8, w9
00000000001039bc	cset	w8, eq
00000000001039c0	eor	w8, w8, #0x1
00000000001039c4	b	0x1039d4
00000000001039c8	mov	w8, #0x1
00000000001039cc	b	0x1039d4
00000000001039d0	mov	w8, #0x0
00000000001039d4	and	w0, w8, #0x1
00000000001039d8	ret
```

### `CDColor::Complement() const`

- **符号原名**：`__ZNK7CDColor10ComplementEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
0000000000103f88	sub	sp, sp, #0x30
0000000000103f8c	stp	x20, x19, [sp, #0x10]
0000000000103f90	stp	x29, x30, [sp, #0x20]
0000000000103f94	add	x29, sp, #0x20
0000000000103f98	mov	x19, x0
0000000000103f9c	mov	x20, x8
0000000000103fa0	bl	__Z14Color_RGBToHSLRK8RGBColor
0000000000103fa4	str	w0, [sp, #0x8]
0000000000103fa8	lsr	x8, x0, #32
0000000000103fac	strh	w8, [sp, #0xc]
0000000000103fb0	eor	w8, w0, #0x8000
0000000000103fb4	strh	w8, [sp, #0x8]
0000000000103fb8	add	x0, sp, #0x8
0000000000103fbc	bl	__Z14Color_HSLToRGBRK8HSLColor
0000000000103fc0	str	w0, [x20]
0000000000103fc4	lsr	x8, x0, #32
0000000000103fc8	strh	w8, [x20, #0x4]
0000000000103fcc	mov	w8, #0x1
0000000000103fd0	ldrh	w9, [x19, #0xc]
0000000000103fd4	stp	w8, w9, [x20, #0x8]
0000000000103fd8	ldp	x29, x30, [sp, #0x20]
0000000000103fdc	ldp	x20, x19, [sp, #0x10]
0000000000103fe0	add	sp, sp, #0x30
0000000000103fe4	ret
```

### `CDColor::operator==(CDColor const&) const`

- **符号原名**：`__ZNK7CDColoreqERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
0000000000103758	ldr	w8, [x1, #0x8]
000000000010375c	ldr	w9, [x0, #0x8]
0000000000103760	cmp	w8, w9
0000000000103764	b.ne	0x1037a4
0000000000103768	cmp	w8, #0x1
000000000010376c	b.ne	0x1037ac
0000000000103770	ldrh	w8, [x0]
0000000000103774	ldrh	w9, [x1]
0000000000103778	cmp	w8, w9
000000000010377c	b.ne	0x1037a4
0000000000103780	ldrh	w8, [x0, #0x2]
0000000000103784	ldrh	w9, [x1, #0x2]
0000000000103788	cmp	w8, w9
000000000010378c	b.ne	0x1037a4
0000000000103790	ldrh	w8, [x0, #0x4]
0000000000103794	ldrh	w9, [x1, #0x4]
0000000000103798	cmp	w8, w9
000000000010379c	cset	w0, eq
00000000001037a0	ret
00000000001037a4	mov	w0, #0x0
00000000001037a8	ret
00000000001037ac	mov	w0, #0x1
00000000001037b0	ret
```

### `CDColor::CDColor(RGBColor const&, double)`

- **符号原名**：`__ZN7CDColorC2ERK8RGBColord`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
000000000010363c	ldr	w8, [x1]
0000000000103640	ldrh	w9, [x1, #0x4]
0000000000103644	strh	w9, [x0, #0x4]
0000000000103648	str	w8, [x0]
000000000010364c	adrp	x8, 1160 ; 0x58b000
0000000000103650	ldr	d1, [x8, #0x4a0]
0000000000103654	fmul	d0, d0, d1
0000000000103658	fcvtzu	w8, d0
000000000010365c	mov	w9, #0x1
0000000000103660	stp	w9, w8, [x0, #0x8]
0000000000103664	ret
```

### `CDColor::CDColor(RGBColor const&, double)`

- **符号原名**：`__ZN7CDColorC1ERK8RGBColord`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
0000000000103668	ldr	w8, [x1]
000000000010366c	ldrh	w9, [x1, #0x4]
0000000000103670	strh	w9, [x0, #0x4]
0000000000103674	str	w8, [x0]
0000000000103678	adrp	x8, 1160 ; 0x58b000
000000000010367c	ldr	d1, [x8, #0x4a0]
0000000000103680	fmul	d0, d0, d1
0000000000103684	fcvtzu	w8, d0
0000000000103688	mov	w9, #0x1
000000000010368c	stp	w9, w8, [x0, #0x8]
0000000000103690	ret
```

### `CDColor::BlendColorComponent(unsigned short const&, unsigned short const&, double) const`

- **符号原名**：`__ZNK7CDColor19BlendColorComponentERKtS1_d`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
00000000001037b4	ldrb	w8, [x1, #0x1]
00000000001037b8	ldrh	w9, [x2]
00000000001037bc	lsr	x10, x9, #8
00000000001037c0	ucvtf	d1, w10
00000000001037c4	sub	x8, x8, x9, lsr #8
00000000001037c8	scvtf	d2, x8
00000000001037cc	fmadd	d0, d0, d2, d1
00000000001037d0	fcvtzu	w8, d0
00000000001037d4	add	w8, w8, w8, lsl #8
00000000001037d8	and	w0, w8, #0xffff
00000000001037dc	ret
```

### `CDColor::CDColor(CDXColor const&)`

- **符号原名**：`__ZN7CDColorC2ERK8CDXColor`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
0000000000103154	ldrh	w8, [x1]
0000000000103158	strh	w8, [x0]
000000000010315c	ldur	w8, [x1, #0x2]
0000000000103160	stur	w8, [x0, #0x2]
0000000000103164	adrp	x8, 1160 ; 0x58b000
0000000000103168	ldr	d0, [x8, #0x640]
000000000010316c	str	d0, [x0, #0x8]
0000000000103170	ret
```

### `CDColor::CDColor(CDXColor const&)`

- **符号原名**：`__ZN7CDColorC1ERK8CDXColor`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
0000000000103174	ldrh	w8, [x1]
0000000000103178	strh	w8, [x0]
000000000010317c	ldur	w8, [x1, #0x2]
0000000000103180	stur	w8, [x0, #0x2]
0000000000103184	adrp	x8, 1160 ; 0x58b000
0000000000103188	ldr	d0, [x8, #0x640]
000000000010318c	str	d0, [x0, #0x8]
0000000000103190	ret
```

### `CDColor::CDColor(RGBColor const&)`

- **符号原名**：`__ZN7CDColorC2ERK8RGBColor`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
00000000001035d4	ldr	w8, [x1]
00000000001035d8	ldrh	w9, [x1, #0x4]
00000000001035dc	strh	w9, [x0, #0x4]
00000000001035e0	str	w8, [x0]
00000000001035e4	adrp	x8, 1160 ; 0x58b000
00000000001035e8	ldr	d0, [x8, #0x640]
00000000001035ec	str	d0, [x0, #0x8]
00000000001035f0	ret
```

### `CDColor::CDColor(RGBColor const&)`

- **符号原名**：`__ZN7CDColorC1ERK8RGBColor`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
00000000001035f4	ldr	w8, [x1]
00000000001035f8	ldrh	w9, [x1, #0x4]
00000000001035fc	strh	w9, [x0, #0x4]
0000000000103600	str	w8, [x0]
0000000000103604	adrp	x8, 1160 ; 0x58b000
0000000000103608	ldr	d0, [x8, #0x640]
000000000010360c	str	d0, [x0, #0x8]
0000000000103610	ret
```

### `CDColor::CDColor(CDColor const&)`

- **符号原名**：`__ZN7CDColorC2ERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
000000000010311c	ldr	w8, [x1]
0000000000103120	ldrh	w9, [x1, #0x4]
0000000000103124	strh	w9, [x0, #0x4]
0000000000103128	str	w8, [x0]
000000000010312c	ldr	d0, [x1, #0x8]
0000000000103130	str	d0, [x0, #0x8]
0000000000103134	ret
```

### `CDColor::CDColor(CDColor const&)`

- **符号原名**：`__ZN7CDColorC1ERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
0000000000103138	ldr	w8, [x1]
000000000010313c	ldrh	w9, [x1, #0x4]
0000000000103140	strh	w9, [x0, #0x4]
0000000000103144	str	w8, [x0]
0000000000103148	ldr	d0, [x1, #0x8]
000000000010314c	str	d0, [x0, #0x8]
0000000000103150	ret
```

### `CDColor::CDColor()`

- **符号原名**：`__ZN7CDColorC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000001030f4	strh	wzr, [x0, #0x4]
00000000001030f8	str	wzr, [x0]
00000000001030fc	movi	d0, #0x00ffff00000000
0000000000103100	str	d0, [x0, #0x8]
0000000000103104	ret
```

### `CDColor::CDColor()`

- **符号原名**：`__ZN7CDColorC1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000103108	strh	wzr, [x0, #0x4]
000000000010310c	str	wzr, [x0]
0000000000103110	movi	d0, #0x00ffff00000000
0000000000103114	str	d0, [x0, #0x8]
0000000000103118	ret
```

### `CDColor::CDColor(ColorMethod)`

- **符号原名**：`__ZN7CDColorC2E11ColorMethod`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000103614	strh	wzr, [x0, #0x4]
0000000000103618	str	wzr, [x0]
000000000010361c	mov	w8, #0xffff
0000000000103620	stp	w1, w8, [x0, #0x8]
0000000000103624	ret
```

### `CDColor::CDColor(ColorMethod)`

- **符号原名**：`__ZN7CDColorC1E11ColorMethod`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000103628	strh	wzr, [x0, #0x4]
000000000010362c	str	wzr, [x0]
0000000000103630	mov	w8, #0xffff
0000000000103634	stp	w1, w8, [x0, #0x8]
0000000000103638	ret
```


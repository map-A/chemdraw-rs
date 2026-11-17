# 类反汇编规范：`MDLConnTabBond`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：14

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDLConnTabBond::~MDLConnTabBond()` | 1 | Trivial/Inline |
| `MDLConnTabBond::MDLConnTabBond(istreamTracker&, int, MDLConnTab&)` | 383 | Complex |
| `MDLConnTabBond::CheckBondType(istreamTracker&, MDLConnTab&)` | 83 | Complex |
| `MDLConnTabBond::CheckBondStereo(istreamTracker&, MDLConnTab&)` | 96 | Complex |
| `MDLConnTabBond::CheckBondTopology(istreamTracker&, MDLConnTab&)` | 81 | Complex |
| `MDLConnTabBond::CheckBondRxnCenter(istreamTracker&, MDLConnTab&)` | 82 | Complex |
| `MDLConnTabBond::MDLConnTabBond(istreamTracker&, int, MDLConnTab&)` | 1 | Trivial/Inline |
| `MDLConnTabBond::~MDLConnTabBond()` | 14 | Medium |
| `MDLConnTabBond::MDLConnTabBond()` | 10 | Medium |
| `MDLConnTabBond::Init()` | 8 | Medium |
| `MDLConnTabBond::MDLConnTabBond()` | 10 | Medium |
| `MDLConnTabBond::MDLConnTabBond(MDLConnTabBond const&)` | 20 | Medium |
| `MDLConnTabBond::operator=(MDLConnTabBond const&)` | 49 | Complex |
| `MDLConnTabBond::MDLConnTabBond(MDLConnTabBond const&)` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDLConnTabBond::MDLConnTabBond(istreamTracker&, int, MDLConnTab&)`

- **符号原名**：`__ZN14MDLConnTabBondC2ER14istreamTrackeriR10MDLConnTab`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：383 行

```asm
0000000000522f84	sub	sp, sp, #0x70
0000000000522f88	stp	x26, x25, [sp, #0x20]
0000000000522f8c	stp	x24, x23, [sp, #0x30]
0000000000522f90	stp	x22, x21, [sp, #0x40]
0000000000522f94	stp	x20, x19, [sp, #0x50]
0000000000522f98	stp	x29, x30, [sp, #0x60]
0000000000522f9c	add	x29, sp, #0x60
0000000000522fa0	mov	x21, x3
0000000000522fa4	mov	x20, x2
0000000000522fa8	mov	x22, x1
0000000000522fac	mov	x19, x0
0000000000522fb0	mov	x25, x0
0000000000522fb4	stp	xzr, xzr, [x25, #0x20]!
0000000000522fb8	str	xzr, [x25, #0x10]
0000000000522fbc	str	xzr, [x25, #0x20]
0000000000522fc0	mov	x0, x1
0000000000522fc4	bl	__ZNK14istreamTracker3eofEv
0000000000522fc8	cbnz	w0, 0x5233f4
0000000000522fcc	mov	x0, x19
0000000000522fd0	bl	__ZN14MDLConnTabBond4InitEv
0000000000522fd4	ldr	w8, [x22, #0x20]
0000000000522fd8	add	w8, w8, #0x1
0000000000522fdc	str	w8, [x22, #0x20]
0000000000522fe0	ldr	x0, [x22]
0000000000522fe4	add	x23, x22, #0x8
0000000000522fe8	ldrsb	w2, [x22, #0x28]
0000000000522fec	ldrb	w3, [x22, #0x29]
0000000000522ff0	mov	x1, x23
0000000000522ff4	bl	__Z8getline1RNSt3__113basic_istreamIcNS_11char_traitsIcEEEERNS_12basic_stringIcS2_NS_9allocatorIcEEEEcb
0000000000522ff8	str	w20, [x19]
0000000000522ffc	mov	x0, x23
0000000000523000	mov	x1, #0x0
0000000000523004	mov	w2, #0x3
0000000000523008	bl	__Z6getintRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEmm
000000000052300c	str	w0, [x19, #0x4]
0000000000523010	mov	x0, x23
0000000000523014	mov	w1, #0x3
0000000000523018	mov	w2, #0x3
000000000052301c	bl	__Z6getintRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEmm
0000000000523020	str	w0, [x19, #0x8]
0000000000523024	mov	x0, x22
0000000000523028	bl	__ZNK14istreamTracker3eofEv
000000000052302c	cbnz	w0, 0x523448
0000000000523030	ldr	w8, [x19, #0x4]
0000000000523034	cmp	w8, #0x1
0000000000523038	b.lt	0x5233a0
000000000052303c	ldr	w9, [x22, #0x24]
0000000000523040	cmp	w8, w9
0000000000523044	b.gt	0x5233a0
0000000000523048	ldr	w10, [x19, #0x8]
000000000052304c	cmp	w10, #0x1
0000000000523050	b.lt	0x5233a0
0000000000523054	cmp	w10, w9
0000000000523058	b.gt	0x5233a0
000000000052305c	cmp	w8, w10
0000000000523060	b.eq	0x5233a0
0000000000523064	mov	x0, x23
0000000000523068	mov	w1, #0x6
000000000052306c	mov	w2, #0x3
0000000000523070	bl	__Z6getintRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEmm
0000000000523074	str	w0, [x19, #0xc]
0000000000523078	mov	x0, x19
000000000052307c	mov	x1, x22
0000000000523080	mov	x2, x21
0000000000523084	bl	__ZN14MDLConnTabBond13CheckBondTypeER14istreamTrackerR10MDLConnTab
0000000000523088	ldr	w8, [x19, #0xc]
000000000052308c	cmp	w8, #0xa
0000000000523090	b.eq	0x5230a8
0000000000523094	cmp	w8, #0x9
0000000000523098	b.ne	0x5230b0
000000000052309c	mov	w8, #0x1
00000000005230a0	strb	w8, [x19, #0x3a]
00000000005230a4	b	0x5230b0
00000000005230a8	mov	w8, #0x1
00000000005230ac	strb	w8, [x19, #0x3b]
00000000005230b0	mov	x0, x23
00000000005230b4	mov	w1, #0x9
00000000005230b8	mov	w2, #0x3
00000000005230bc	bl	__Z6getintRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEmm
00000000005230c0	str	w0, [x19, #0x10]
00000000005230c4	mov	x0, x19
00000000005230c8	mov	x1, x22
00000000005230cc	mov	x2, x21
00000000005230d0	bl	__ZN14MDLConnTabBond15CheckBondStereoER14istreamTrackerR10MDLConnTab
00000000005230d4	ldrb	w8, [x19, #0x3a]
00000000005230d8	cbz	w8, 0x5231a8
00000000005230dc	add	x8, sp, #0x8
00000000005230e0	mov	x0, x22
00000000005230e4	mov	w1, #0xc
00000000005230e8	mov	w2, #0x3
00000000005230ec	bl	__ZNK14istreamTracker6substrEmm
00000000005230f0	adrp	x8, 1229 ; 0x9f0000
00000000005230f4	add	x8, x8, #0xa28
00000000005230f8	ldaprb	w8, [x8]
00000000005230fc	tbz	w8, #0x0, 0x5234a8
0000000000523100	ldrb	w26, [sp, #0x1f]
0000000000523104	sxtb	w8, w26
0000000000523108	ldr	x9, [sp, #0x10]
000000000052310c	cmp	w8, #0x0
0000000000523110	csel	x2, x9, x26, lt
0000000000523114	adrp	x9, 1229 ; 0x9f0000
0000000000523118	add	x9, x9, #0xa18
000000000052311c	ldrb	w10, [x9, #0xf]
0000000000523120	sxtb	w8, w10
0000000000523124	ldr	x9, [x9]
0000000000523128	cmp	w8, #0x0
000000000052312c	csel	x9, x9, x10, lt
0000000000523130	cmp	x2, x9
0000000000523134	b.ne	0x523198
0000000000523138	adrp	x9, 1229 ; 0x9f0000
000000000052313c	add	x9, x9, #0xa10
0000000000523140	ldr	x10, [x9]
0000000000523144	cmp	w8, #0x0
0000000000523148	csel	x1, x10, x9, lt
000000000052314c	tbnz	w26, #0x7, 0x523180
0000000000523150	cbz	x2, 0x523190
0000000000523154	add	x8, sp, #0x8
0000000000523158	mov	x9, x26
000000000052315c	ldrb	w10, [x8]
0000000000523160	ldrb	w11, [x1]
0000000000523164	cmp	w10, w11
0000000000523168	b.ne	0x523198
000000000052316c	add	x8, x8, #0x1
0000000000523170	add	x1, x1, #0x1
0000000000523174	subs	x9, x9, #0x1
0000000000523178	b.ne	0x52315c
000000000052317c	b	0x523190
0000000000523180	ldr	x24, [sp, #0x8]
0000000000523184	mov	x0, x24
0000000000523188	bl	0x88967c ; symbol stub for: _memcmp
000000000052318c	cbnz	w0, 0x5231a0
0000000000523190	mov	w8, #0x1
0000000000523194	sturh	w8, [x19, #0x39]
0000000000523198	tbz	w26, #0x7, 0x5231a8
000000000052319c	ldr	x24, [sp, #0x8]
00000000005231a0	mov	x0, x24
00000000005231a4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005231a8	mov	x0, x23
00000000005231ac	mov	w1, #0xf
00000000005231b0	mov	w2, #0x3
00000000005231b4	bl	__Z6getintRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEmm
00000000005231b8	str	w0, [x19, #0x14]
00000000005231bc	mov	x0, x19
00000000005231c0	mov	x1, x22
00000000005231c4	mov	x2, x21
00000000005231c8	bl	__ZN14MDLConnTabBond17CheckBondTopologyER14istreamTrackerR10MDLConnTab
00000000005231cc	mov	x0, x23
00000000005231d0	mov	w1, #0x12
00000000005231d4	mov	w2, #0x3
00000000005231d8	bl	__Z6getintRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEmm
00000000005231dc	str	w0, [x19, #0x18]
00000000005231e0	mov	x0, x19
00000000005231e4	mov	x1, x22
00000000005231e8	mov	x2, x21
00000000005231ec	bl	__ZN14MDLConnTabBond18CheckBondRxnCenterER14istreamTrackerR10MDLConnTab
00000000005231f0	ldr	w8, [x19, #0x4]
00000000005231f4	ldr	x9, [x21, #0x88]
00000000005231f8	sub	w10, w8, #0x1
00000000005231fc	cmp	x9, x8
0000000000523200	ccmp	w8, #0x1, #0x8, hs
0000000000523204	ldr	x8, [x21, #0x98]
0000000000523208	mov	w9, #0x128
000000000052320c	umaddl	x8, w10, w9, x8
0000000000523210	adrp	x22, 1229 ; 0x9f0000
0000000000523214	add	x22, x22, #0x898
0000000000523218	csel	x23, x22, x8, lt
000000000052321c	ldp	x9, x8, [x23, #0x118]
0000000000523220	cmp	x9, x8
0000000000523224	b.eq	0x523234
0000000000523228	str	w20, [x9], #0x4
000000000052322c	str	x9, [x23, #0x118]
0000000000523230	b	0x5232bc
0000000000523234	add	x8, x23, #0x110
0000000000523238	ldr	x0, [x8]
000000000052323c	sub	x10, x9, x0
0000000000523240	asr	x24, x10, #2
0000000000523244	add	x11, x24, #0x1
0000000000523248	lsr	x12, x11, #62
000000000052324c	cbnz	x12, 0x52349c
0000000000523250	asr	x8, x10, #1
0000000000523254	cmp	x8, x11
0000000000523258	csel	x8, x8, x11, hi
000000000052325c	mov	x11, #0x7ffffffffffffffc
0000000000523260	mov	x12, #0x3fffffffffffffff
0000000000523264	cmp	x10, x11
0000000000523268	csel	x1, x8, x12, lo
000000000052326c	cbz	x1, 0x523284
0000000000523270	add	x0, x23, #0x120
0000000000523274	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000523278	mov	x8, x0
000000000052327c	ldp	x0, x9, [x23, #0x110]
0000000000523280	b	0x523288
0000000000523284	mov	x8, #0x0
0000000000523288	add	x10, x8, x24, lsl #2
000000000052328c	add	x8, x8, x1, lsl #2
0000000000523290	mov	x11, x10
0000000000523294	str	w20, [x11], #0x4
0000000000523298	cmp	x9, x0
000000000052329c	b.eq	0x5232ac
00000000005232a0	ldr	w12, [x9, #-0x4]!
00000000005232a4	str	w12, [x10, #-0x4]!
00000000005232a8	b	0x523298
00000000005232ac	stp	x10, x11, [x23, #0x110]
00000000005232b0	str	x8, [x23, #0x120]
00000000005232b4	cbz	x0, 0x5232bc
00000000005232b8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005232bc	ldr	w8, [x19, #0x8]
00000000005232c0	ldr	x9, [x21, #0x88]
00000000005232c4	sub	w10, w8, #0x1
00000000005232c8	cmp	x9, x8
00000000005232cc	ccmp	w8, #0x1, #0x8, hs
00000000005232d0	ldr	x8, [x21, #0x98]
00000000005232d4	mov	w9, #0x128
00000000005232d8	umaddl	x8, w10, w9, x8
00000000005232dc	csel	x21, x22, x8, lt
00000000005232e0	ldp	x9, x8, [x21, #0x118]
00000000005232e4	cmp	x9, x8
00000000005232e8	b.eq	0x5232f8
00000000005232ec	str	w20, [x9], #0x4
00000000005232f0	str	x9, [x21, #0x118]
00000000005232f4	b	0x523380
00000000005232f8	add	x8, x21, #0x110
00000000005232fc	ldr	x0, [x8]
0000000000523300	sub	x10, x9, x0
0000000000523304	asr	x22, x10, #2
0000000000523308	add	x11, x22, #0x1
000000000052330c	lsr	x12, x11, #62
0000000000523310	cbnz	x12, 0x52349c
0000000000523314	asr	x8, x10, #1
0000000000523318	cmp	x8, x11
000000000052331c	csel	x8, x8, x11, hi
0000000000523320	mov	x11, #0x7ffffffffffffffc
0000000000523324	mov	x12, #0x3fffffffffffffff
0000000000523328	cmp	x10, x11
000000000052332c	csel	x1, x8, x12, lo
0000000000523330	cbz	x1, 0x523348
0000000000523334	add	x0, x21, #0x120
0000000000523338	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000052333c	mov	x8, x0
0000000000523340	ldp	x0, x9, [x21, #0x110]
0000000000523344	b	0x52334c
0000000000523348	mov	x8, #0x0
000000000052334c	add	x10, x8, x22, lsl #2
0000000000523350	add	x8, x8, x1, lsl #2
0000000000523354	mov	x11, x10
0000000000523358	str	w20, [x11], #0x4
000000000052335c	cmp	x9, x0
0000000000523360	b.eq	0x523370
0000000000523364	ldr	w12, [x9, #-0x4]!
0000000000523368	str	w12, [x10, #-0x4]!
; ... (truncated 133 instructions)
```

### `MDLConnTabBond::CheckBondStereo(istreamTracker&, MDLConnTab&)`

- **符号原名**：`__ZN14MDLConnTabBond15CheckBondStereoER14istreamTrackerR10MDLConnTab`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：96 行

```asm
00000000005236cc	sub	sp, sp, #0x150
00000000005236d0	stp	x22, x21, [sp, #0x120]
00000000005236d4	stp	x20, x19, [sp, #0x130]
00000000005236d8	stp	x29, x30, [sp, #0x140]
00000000005236dc	add	x29, sp, #0x140
00000000005236e0	mov	x19, x2
00000000005236e4	mov	x20, x1
00000000005236e8	mov	x21, x0
00000000005236ec	ldr	w8, [x0, #0xc]
00000000005236f0	cmp	w8, #0x2
00000000005236f4	b.eq	0x523724
00000000005236f8	cmp	w8, #0x1
00000000005236fc	b.ne	0x523808
0000000000523700	ldr	w8, [x21, #0x10]
0000000000523704	cmp	w8, #0x6
0000000000523708	mov	w9, #0x1
000000000052370c	lsl	w8, w9, w8
0000000000523710	mov	w9, #0x53
0000000000523714	and	w8, w8, w9
0000000000523718	ccmp	w8, #0x0, #0x4, ls
000000000052371c	b.ne	0x523808
0000000000523720	b	0x523734
0000000000523724	ldr	w8, [x21, #0x10]
0000000000523728	cmp	w8, #0x0
000000000052372c	ccmp	w8, #0x3, #0x4, ne
0000000000523730	b.eq	0x523808
0000000000523734	str	wzr, [x21, #0x10]
0000000000523738	add	x0, sp, #0x18
000000000052373c	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
0000000000523740	adrp	x1, 1034 ; 0x92d000
0000000000523744	add	x1, x1, #0xe4e ; literal pool for: "Unrecognized bond stereo type ("
0000000000523748	add	x0, sp, #0x18
000000000052374c	mov	w2, #0x1f
0000000000523750	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000523754	ldr	w1, [x21, #0x10]
0000000000523758	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000052375c	adrp	x1, 1034 ; 0x92d000
0000000000523760	add	x1, x1, #0xdd3 ; literal pool for: ") -- removed"
0000000000523764	mov	w2, #0xc
0000000000523768	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000052376c	add	x8, sp, #0x18
0000000000523770	add	x21, x8, #0x8
0000000000523774	mov	x8, sp
0000000000523778	mov	x0, x21
000000000052377c	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
0000000000523780	ldr	w2, [x20, #0x20]
0000000000523784	add	x3, x20, #0x8
0000000000523788	ldr	x8, [x19]
000000000052378c	ldr	x8, [x8, #0x38]
0000000000523790	mov	x1, sp
0000000000523794	mov	x0, x19
0000000000523798	blr	x8
000000000052379c	ldrsb	w8, [sp, #0x17]
00000000005237a0	tbz	w8, #0x1f, 0x5237ac
00000000005237a4	ldr	x0, [sp]
00000000005237a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005237ac	adrp	x19, 1205 ; 0x9d8000
00000000005237b0	add	x19, x19, #0x6c8
00000000005237b4	ldr	x8, [x19]
00000000005237b8	str	x8, [sp, #0x18]
00000000005237bc	ldr	x9, [x19, #0x18]
00000000005237c0	ldur	x8, [x8, #-0x18]
00000000005237c4	add	x20, sp, #0x18
00000000005237c8	str	x9, [x20, x8]
00000000005237cc	adrp	x8, 1205 ; 0x9d8000
00000000005237d0	add	x8, x8, #0x750
00000000005237d4	add	x8, x8, #0x10
00000000005237d8	str	x8, [sp, #0x20]
00000000005237dc	ldrsb	w8, [sp, #0x77]
00000000005237e0	tbz	w8, #0x1f, 0x5237ec
00000000005237e4	ldr	x0, [sp, #0x60]
00000000005237e8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005237ec	mov	x0, x21
00000000005237f0	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000005237f4	add	x1, x19, #0x8
00000000005237f8	add	x0, sp, #0x18
00000000005237fc	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
0000000000523800	add	x0, x20, #0x70
0000000000523804	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
0000000000523808	ldp	x29, x30, [sp, #0x140]
000000000052380c	ldp	x20, x19, [sp, #0x130]
0000000000523810	ldp	x22, x21, [sp, #0x120]
0000000000523814	add	sp, sp, #0x150
0000000000523818	ret
000000000052381c	mov	x19, x0
0000000000523820	ldrsb	w8, [sp, #0x17]
0000000000523824	tbz	w8, #0x1f, 0x52383c
0000000000523828	ldr	x0, [sp]
000000000052382c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000523830	b	0x52383c
0000000000523834	b	0x523838
0000000000523838	mov	x19, x0
000000000052383c	add	x0, sp, #0x18
0000000000523840	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
0000000000523844	mov	x0, x19
0000000000523848	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLConnTabBond::CheckBondType(istreamTracker&, MDLConnTab&)`

- **符号原名**：`__ZN14MDLConnTabBond13CheckBondTypeER14istreamTrackerR10MDLConnTab`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：83 行

```asm
0000000000523580	sub	sp, sp, #0x150
0000000000523584	stp	x22, x21, [sp, #0x120]
0000000000523588	stp	x20, x19, [sp, #0x130]
000000000052358c	stp	x29, x30, [sp, #0x140]
0000000000523590	add	x29, sp, #0x140
0000000000523594	ldr	w8, [x0, #0xc]
0000000000523598	sub	w8, w8, #0xb
000000000052359c	cmn	w8, #0xb
00000000005235a0	b.hi	0x523688
00000000005235a4	mov	x19, x2
00000000005235a8	mov	x20, x1
00000000005235ac	mov	x21, x0
00000000005235b0	mov	w8, #0x1
00000000005235b4	str	w8, [x0, #0xc]
00000000005235b8	add	x0, sp, #0x18
00000000005235bc	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000005235c0	adrp	x1, 1034 ; 0x92d000
00000000005235c4	add	x1, x1, #0xe15 ; literal pool for: "Unrecognized bond type ("
00000000005235c8	add	x0, sp, #0x18
00000000005235cc	mov	w2, #0x18
00000000005235d0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000005235d4	ldr	w1, [x21, #0xc]
00000000005235d8	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000005235dc	adrp	x1, 1034 ; 0x92d000
00000000005235e0	add	x1, x1, #0xe2e ; literal pool for: ") -- converted to a single bond"
00000000005235e4	mov	w2, #0x1f
00000000005235e8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000005235ec	add	x8, sp, #0x18
00000000005235f0	add	x21, x8, #0x8
00000000005235f4	mov	x8, sp
00000000005235f8	mov	x0, x21
00000000005235fc	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
0000000000523600	ldr	w2, [x20, #0x20]
0000000000523604	add	x3, x20, #0x8
0000000000523608	ldr	x8, [x19]
000000000052360c	ldr	x8, [x8, #0x38]
0000000000523610	mov	x1, sp
0000000000523614	mov	x0, x19
0000000000523618	blr	x8
000000000052361c	ldrsb	w8, [sp, #0x17]
0000000000523620	tbz	w8, #0x1f, 0x52362c
0000000000523624	ldr	x0, [sp]
0000000000523628	bl	0x889280 ; symbol stub for: __ZdlPv
000000000052362c	adrp	x19, 1205 ; 0x9d8000
0000000000523630	add	x19, x19, #0x6c8
0000000000523634	ldr	x8, [x19]
0000000000523638	str	x8, [sp, #0x18]
000000000052363c	ldr	x9, [x19, #0x18]
0000000000523640	ldur	x8, [x8, #-0x18]
0000000000523644	add	x20, sp, #0x18
0000000000523648	str	x9, [x20, x8]
000000000052364c	adrp	x8, 1205 ; 0x9d8000
0000000000523650	add	x8, x8, #0x750
0000000000523654	add	x8, x8, #0x10
0000000000523658	str	x8, [sp, #0x20]
000000000052365c	ldrsb	w8, [sp, #0x77]
0000000000523660	tbz	w8, #0x1f, 0x52366c
0000000000523664	ldr	x0, [sp, #0x60]
0000000000523668	bl	0x889280 ; symbol stub for: __ZdlPv
000000000052366c	mov	x0, x21
0000000000523670	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
0000000000523674	add	x1, x19, #0x8
0000000000523678	add	x0, sp, #0x18
000000000052367c	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
0000000000523680	add	x0, x20, #0x70
0000000000523684	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
0000000000523688	ldp	x29, x30, [sp, #0x140]
000000000052368c	ldp	x20, x19, [sp, #0x130]
0000000000523690	ldp	x22, x21, [sp, #0x120]
0000000000523694	add	sp, sp, #0x150
0000000000523698	ret
000000000052369c	mov	x19, x0
00000000005236a0	ldrsb	w8, [sp, #0x17]
00000000005236a4	tbz	w8, #0x1f, 0x5236bc
00000000005236a8	ldr	x0, [sp]
00000000005236ac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005236b0	b	0x5236bc
00000000005236b4	b	0x5236b8
00000000005236b8	mov	x19, x0
00000000005236bc	add	x0, sp, #0x18
00000000005236c0	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000005236c4	mov	x0, x19
00000000005236c8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLConnTabBond::CheckBondRxnCenter(istreamTracker&, MDLConnTab&)`

- **符号原名**：`__ZN14MDLConnTabBond18CheckBondRxnCenterER14istreamTrackerR10MDLConnTab`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：82 行

```asm
0000000000523990	sub	sp, sp, #0x150
0000000000523994	stp	x22, x21, [sp, #0x120]
0000000000523998	stp	x20, x19, [sp, #0x130]
000000000052399c	stp	x29, x30, [sp, #0x140]
00000000005239a0	add	x29, sp, #0x140
00000000005239a4	ldr	w8, [x0, #0x18]
00000000005239a8	sub	w8, w8, #0x10
00000000005239ac	cmn	w8, #0x12
00000000005239b0	b.hi	0x523a94
00000000005239b4	mov	x19, x2
00000000005239b8	mov	x20, x1
00000000005239bc	mov	x21, x0
00000000005239c0	str	wzr, [x0, #0x18]
00000000005239c4	add	x0, sp, #0x18
00000000005239c8	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000005239cc	adrp	x1, 1034 ; 0x92d000
00000000005239d0	add	x1, x1, #0xea4 ; literal pool for: "Unrecognized bond reacting center status ("
00000000005239d4	add	x0, sp, #0x18
00000000005239d8	mov	w2, #0x2a
00000000005239dc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000005239e0	ldr	w1, [x21, #0x18]
00000000005239e4	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000005239e8	adrp	x1, 1034 ; 0x92d000
00000000005239ec	add	x1, x1, #0xecf ; literal pool for: ") -- converted to unmarked"
00000000005239f0	mov	w2, #0x1a
00000000005239f4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000005239f8	add	x8, sp, #0x18
00000000005239fc	add	x21, x8, #0x8
0000000000523a00	mov	x8, sp
0000000000523a04	mov	x0, x21
0000000000523a08	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
0000000000523a0c	ldr	w2, [x20, #0x20]
0000000000523a10	add	x3, x20, #0x8
0000000000523a14	ldr	x8, [x19]
0000000000523a18	ldr	x8, [x8, #0x38]
0000000000523a1c	mov	x1, sp
0000000000523a20	mov	x0, x19
0000000000523a24	blr	x8
0000000000523a28	ldrsb	w8, [sp, #0x17]
0000000000523a2c	tbz	w8, #0x1f, 0x523a38
0000000000523a30	ldr	x0, [sp]
0000000000523a34	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000523a38	adrp	x19, 1205 ; 0x9d8000
0000000000523a3c	add	x19, x19, #0x6c8
0000000000523a40	ldr	x8, [x19]
0000000000523a44	str	x8, [sp, #0x18]
0000000000523a48	ldr	x9, [x19, #0x18]
0000000000523a4c	ldur	x8, [x8, #-0x18]
0000000000523a50	add	x20, sp, #0x18
0000000000523a54	str	x9, [x20, x8]
0000000000523a58	adrp	x8, 1205 ; 0x9d8000
0000000000523a5c	add	x8, x8, #0x750
0000000000523a60	add	x8, x8, #0x10
0000000000523a64	str	x8, [sp, #0x20]
0000000000523a68	ldrsb	w8, [sp, #0x77]
0000000000523a6c	tbz	w8, #0x1f, 0x523a78
0000000000523a70	ldr	x0, [sp, #0x60]
0000000000523a74	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000523a78	mov	x0, x21
0000000000523a7c	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
0000000000523a80	add	x1, x19, #0x8
0000000000523a84	add	x0, sp, #0x18
0000000000523a88	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
0000000000523a8c	add	x0, x20, #0x70
0000000000523a90	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
0000000000523a94	ldp	x29, x30, [sp, #0x140]
0000000000523a98	ldp	x20, x19, [sp, #0x130]
0000000000523a9c	ldp	x22, x21, [sp, #0x120]
0000000000523aa0	add	sp, sp, #0x150
0000000000523aa4	ret
0000000000523aa8	mov	x19, x0
0000000000523aac	ldrsb	w8, [sp, #0x17]
0000000000523ab0	tbz	w8, #0x1f, 0x523ac8
0000000000523ab4	ldr	x0, [sp]
0000000000523ab8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000523abc	b	0x523ac8
0000000000523ac0	b	0x523ac4
0000000000523ac4	mov	x19, x0
0000000000523ac8	add	x0, sp, #0x18
0000000000523acc	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
0000000000523ad0	mov	x0, x19
0000000000523ad4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLConnTabBond::CheckBondTopology(istreamTracker&, MDLConnTab&)`

- **符号原名**：`__ZN14MDLConnTabBond17CheckBondTopologyER14istreamTrackerR10MDLConnTab`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：81 行

```asm
000000000052384c	sub	sp, sp, #0x150
0000000000523850	stp	x22, x21, [sp, #0x120]
0000000000523854	stp	x20, x19, [sp, #0x130]
0000000000523858	stp	x29, x30, [sp, #0x140]
000000000052385c	add	x29, sp, #0x140
0000000000523860	ldr	w8, [x0, #0x14]
0000000000523864	cmp	w8, #0x3
0000000000523868	b.lo	0x52394c
000000000052386c	mov	x19, x2
0000000000523870	mov	x20, x1
0000000000523874	mov	x21, x0
0000000000523878	str	wzr, [x0, #0x14]
000000000052387c	add	x0, sp, #0x18
0000000000523880	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
0000000000523884	adrp	x1, 1034 ; 0x92d000
0000000000523888	add	x1, x1, #0xe6e ; literal pool for: "Unrecognized bond topology ("
000000000052388c	add	x0, sp, #0x18
0000000000523890	mov	w2, #0x1c
0000000000523894	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000523898	ldr	w1, [x21, #0x14]
000000000052389c	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000005238a0	adrp	x1, 1034 ; 0x92d000
00000000005238a4	add	x1, x1, #0xe8b ; literal pool for: ") -- converted to either"
00000000005238a8	mov	w2, #0x18
00000000005238ac	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000005238b0	add	x8, sp, #0x18
00000000005238b4	add	x21, x8, #0x8
00000000005238b8	mov	x8, sp
00000000005238bc	mov	x0, x21
00000000005238c0	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000005238c4	ldr	w2, [x20, #0x20]
00000000005238c8	add	x3, x20, #0x8
00000000005238cc	ldr	x8, [x19]
00000000005238d0	ldr	x8, [x8, #0x38]
00000000005238d4	mov	x1, sp
00000000005238d8	mov	x0, x19
00000000005238dc	blr	x8
00000000005238e0	ldrsb	w8, [sp, #0x17]
00000000005238e4	tbz	w8, #0x1f, 0x5238f0
00000000005238e8	ldr	x0, [sp]
00000000005238ec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005238f0	adrp	x19, 1205 ; 0x9d8000
00000000005238f4	add	x19, x19, #0x6c8
00000000005238f8	ldr	x8, [x19]
00000000005238fc	str	x8, [sp, #0x18]
0000000000523900	ldr	x9, [x19, #0x18]
0000000000523904	ldur	x8, [x8, #-0x18]
0000000000523908	add	x20, sp, #0x18
000000000052390c	str	x9, [x20, x8]
0000000000523910	adrp	x8, 1205 ; 0x9d8000
0000000000523914	add	x8, x8, #0x750
0000000000523918	add	x8, x8, #0x10
000000000052391c	str	x8, [sp, #0x20]
0000000000523920	ldrsb	w8, [sp, #0x77]
0000000000523924	tbz	w8, #0x1f, 0x523930
0000000000523928	ldr	x0, [sp, #0x60]
000000000052392c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000523930	mov	x0, x21
0000000000523934	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
0000000000523938	add	x1, x19, #0x8
000000000052393c	add	x0, sp, #0x18
0000000000523940	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
0000000000523944	add	x0, x20, #0x70
0000000000523948	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000052394c	ldp	x29, x30, [sp, #0x140]
0000000000523950	ldp	x20, x19, [sp, #0x130]
0000000000523954	ldp	x22, x21, [sp, #0x120]
0000000000523958	add	sp, sp, #0x150
000000000052395c	ret
0000000000523960	mov	x19, x0
0000000000523964	ldrsb	w8, [sp, #0x17]
0000000000523968	tbz	w8, #0x1f, 0x523980
000000000052396c	ldr	x0, [sp]
0000000000523970	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000523974	b	0x523980
0000000000523978	b	0x52397c
000000000052397c	mov	x19, x0
0000000000523980	add	x0, sp, #0x18
0000000000523984	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
0000000000523988	mov	x0, x19
000000000052398c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLConnTabBond::operator=(MDLConnTabBond const&)`

- **符号原名**：`__ZN14MDLConnTabBondaSERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：49 行

```asm
000000000059d5b4	stp	x22, x21, [sp, #-0x30]!
000000000059d5b8	stp	x20, x19, [sp, #0x10]
000000000059d5bc	stp	x29, x30, [sp, #0x20]
000000000059d5c0	add	x29, sp, #0x20
000000000059d5c4	mov	x20, x1
000000000059d5c8	mov	x19, x0
000000000059d5cc	ldr	q0, [x1]
000000000059d5d0	str	q0, [x0]
000000000059d5d4	ldr	d0, [x1, #0x10]
000000000059d5d8	str	d0, [x0, #0x10]
000000000059d5dc	ldr	w8, [x1, #0x18]
000000000059d5e0	str	w8, [x0, #0x18]
000000000059d5e4	ldrb	w8, [x1, #0x1c]
000000000059d5e8	strb	w8, [x0, #0x1c]
000000000059d5ec	cmp	x0, x1
000000000059d5f0	b.eq	0x59d608
000000000059d5f4	add	x0, x19, #0x20
000000000059d5f8	ldp	x1, x2, [x20, #0x20]
000000000059d5fc	sub	x8, x2, x1
000000000059d600	asr	x3, x8, #2
000000000059d604	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
000000000059d608	ldr	x22, [x20, #0x40]
000000000059d60c	cbz	x22, 0x59d638
000000000059d610	mov	w0, #0x18
000000000059d614	bl	0x889298 ; symbol stub for: __Znwm
000000000059d618	mov	x21, x0
000000000059d61c	stp	xzr, xzr, [x0, #0x8]
000000000059d620	str	xzr, [x0]
000000000059d624	ldp	x1, x2, [x22]
000000000059d628	sub	x8, x2, x1
000000000059d62c	asr	x3, x8, #2
000000000059d630	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
000000000059d634	b	0x59d63c
000000000059d638	mov	x21, #0x0
000000000059d63c	str	x21, [x19, #0x40]
000000000059d640	ldr	d0, [x20, #0x48]
000000000059d644	str	d0, [x19, #0x48]
000000000059d648	ldr	w8, [x20, #0x38]
000000000059d64c	str	w8, [x19, #0x38]
000000000059d650	mov	x0, x19
000000000059d654	ldp	x29, x30, [sp, #0x20]
000000000059d658	ldp	x20, x19, [sp, #0x10]
000000000059d65c	ldp	x22, x21, [sp], #0x30
000000000059d660	ret
000000000059d664	mov	x19, x0
000000000059d668	mov	x0, x21
000000000059d66c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000059d670	mov	x0, x19
000000000059d674	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLConnTabBond::MDLConnTabBond(MDLConnTabBond const&)`

- **符号原名**：`__ZN14MDLConnTabBondC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
000000000059d564	stp	x20, x19, [sp, #-0x20]!
000000000059d568	stp	x29, x30, [sp, #0x10]
000000000059d56c	add	x29, sp, #0x10
000000000059d570	mov	x19, x0
000000000059d574	mov	x20, x0
000000000059d578	str	xzr, [x20, #0x20]!
000000000059d57c	stp	xzr, xzr, [x0, #0x28]
000000000059d580	bl	__ZN14MDLConnTabBondaSERKS_
000000000059d584	mov	x0, x19
000000000059d588	ldp	x29, x30, [sp, #0x10]
000000000059d58c	ldp	x20, x19, [sp], #0x20
000000000059d590	ret
000000000059d594	mov	x8, x20
000000000059d598	mov	x20, x0
000000000059d59c	ldr	x0, [x8]
000000000059d5a0	cbz	x0, 0x59d5ac
000000000059d5a4	str	x0, [x19, #0x28]
000000000059d5a8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000059d5ac	mov	x0, x20
000000000059d5b0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLConnTabBond::~MDLConnTabBond()`

- **符号原名**：`__ZN14MDLConnTabBondD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
0000000000523b0c	stp	x20, x19, [sp, #-0x20]!
0000000000523b10	stp	x29, x30, [sp, #0x10]
0000000000523b14	add	x29, sp, #0x10
0000000000523b18	mov	x19, x0
0000000000523b1c	add	x0, x0, #0x40
0000000000523b20	bl	__Z13DeleteAndNullINSt3__16vectorIiNS0_9allocatorIiEEEEEvRPT_
0000000000523b24	ldr	x0, [x19, #0x20]
0000000000523b28	cbz	x0, 0x523b34
0000000000523b2c	str	x0, [x19, #0x28]
0000000000523b30	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000523b34	mov	x0, x19
0000000000523b38	ldp	x29, x30, [sp, #0x10]
0000000000523b3c	ldp	x20, x19, [sp], #0x20
0000000000523b40	ret
```

### `MDLConnTabBond::MDLConnTabBond()`

- **符号原名**：`__ZN14MDLConnTabBondC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
000000000059d4f4	stp	xzr, xzr, [x0, #0x20]
000000000059d4f8	str	xzr, [x0, #0x30]
000000000059d4fc	str	xzr, [x0, #0x40]
000000000059d500	stp	xzr, xzr, [x0, #0x8]
000000000059d504	str	xzr, [x0]
000000000059d508	stur	xzr, [x0, #0x15]
000000000059d50c	movi.2d	v0, #0xffffffffffffffff
000000000059d510	str	d0, [x0, #0x48]
000000000059d514	str	wzr, [x0, #0x38]
000000000059d518	ret
```

### `MDLConnTabBond::MDLConnTabBond()`

- **符号原名**：`__ZN14MDLConnTabBondC1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
000000000059d53c	stp	xzr, xzr, [x0, #0x20]
000000000059d540	str	xzr, [x0, #0x30]
000000000059d544	str	xzr, [x0, #0x40]
000000000059d548	stp	xzr, xzr, [x0, #0x8]
000000000059d54c	str	xzr, [x0]
000000000059d550	stur	xzr, [x0, #0x15]
000000000059d554	movi.2d	v0, #0xffffffffffffffff
000000000059d558	str	d0, [x0, #0x48]
000000000059d55c	str	wzr, [x0, #0x38]
000000000059d560	ret
```

### `MDLConnTabBond::Init()`

- **符号原名**：`__ZN14MDLConnTabBond4InitEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
000000000059d51c	str	xzr, [x0, #0x40]
000000000059d520	stp	xzr, xzr, [x0, #0x8]
000000000059d524	str	xzr, [x0]
000000000059d528	stur	xzr, [x0, #0x15]
000000000059d52c	movi.2d	v0, #0xffffffffffffffff
000000000059d530	str	d0, [x0, #0x48]
000000000059d534	str	wzr, [x0, #0x38]
000000000059d538	ret
```


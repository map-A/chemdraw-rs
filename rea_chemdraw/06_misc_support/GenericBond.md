# 类反汇编规范：`GenericBond`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `GenericBond::GenericBond(GenericType, istreamTracker&, int)` | 453 | Complex |
| `GenericBond::GenericBond(GenericType, istreamTracker&, int)` | 1 | Trivial/Inline |
| `GenericBond::Init()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `GenericBond::GenericBond(GenericType, istreamTracker&, int)`

- **符号原名**：`__ZN11GenericBondC2E11GenericTypeR14istreamTrackeri`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：453 行

```asm
0000000000119d50	sub	sp, sp, #0x170
0000000000119d54	stp	x24, x23, [sp, #0x130]
0000000000119d58	stp	x22, x21, [sp, #0x140]
0000000000119d5c	stp	x20, x19, [sp, #0x150]
0000000000119d60	stp	x29, x30, [sp, #0x160]
0000000000119d64	add	x29, sp, #0x160
0000000000119d68	mov	x23, x3
0000000000119d6c	mov	x21, x2
0000000000119d70	mov	x22, x1
0000000000119d74	mov	x19, x0
0000000000119d78	mov	x0, x2
0000000000119d7c	bl	__ZNK14istreamTracker3eofEv
0000000000119d80	cbnz	w0, 0x11a338
0000000000119d84	mov	x0, x19
0000000000119d88	bl	__ZN11GenericBond4InitEv
0000000000119d8c	ldr	w8, [x21, #0x20]
0000000000119d90	add	w8, w8, #0x1
0000000000119d94	str	w8, [x21, #0x20]
0000000000119d98	ldr	x0, [x21]
0000000000119d9c	add	x20, x21, #0x8
0000000000119da0	ldrsb	w2, [x21, #0x28]
0000000000119da4	ldrb	w3, [x21, #0x29]
0000000000119da8	mov	x1, x20
0000000000119dac	bl	__Z8getline1RNSt3__113basic_istreamIcNS_11char_traitsIcEEEERNS_12basic_stringIcS2_NS_9allocatorIcEEEEcb
0000000000119db0	str	w23, [x19]
0000000000119db4	cmp	w22, #0x2
0000000000119db8	b.eq	0x119efc
0000000000119dbc	cmp	w22, #0x1
0000000000119dc0	b.eq	0x119e20
0000000000119dc4	cbnz	w22, 0x11a1f8
0000000000119dc8	add	x0, sp, #0x20
0000000000119dcc	mov	x1, x20
0000000000119dd0	mov	w2, #0x8
0000000000119dd4	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
0000000000119dd8	add	x0, sp, #0x20
0000000000119ddc	add	x1, sp, #0x8
0000000000119de0	bl	0x888eb4 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERi
0000000000119de4	add	x0, sp, #0x20
0000000000119de8	add	x1, sp, #0x8
0000000000119dec	bl	0x888eb4 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERi
0000000000119df0	ldr	w8, [sp, #0x8]
0000000000119df4	sub	w8, w8, #0x2
0000000000119df8	cmp	w8, #0x11
0000000000119dfc	b.hi	0x11a170
0000000000119e00	adrp	x9, 2114 ; 0x95b000
0000000000119e04	add	x9, x9, #0xca8
0000000000119e08	adr	x10, #16
0000000000119e0c	ldrb	w11, [x9, x8]
0000000000119e10	add	x10, x10, x11, lsl #2
0000000000119e14	br	x10
0000000000119e18	mov	w8, #0x2
0000000000119e1c	b	0x11a12c
0000000000119e20	add	x0, sp, #0x20
0000000000119e24	mov	x1, x20
0000000000119e28	mov	w2, #0x8
0000000000119e2c	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
0000000000119e30	add	x22, x19, #0x4
0000000000119e34	add	x0, sp, #0x20
0000000000119e38	mov	x1, x22
0000000000119e3c	bl	0x888eb4 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERi
0000000000119e40	add	x23, x19, #0x8
0000000000119e44	add	x0, sp, #0x20
0000000000119e48	mov	x1, x23
0000000000119e4c	bl	0x888eb4 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERi
0000000000119e50	ldr	w8, [x22]
0000000000119e54	cmp	w8, #0x1
0000000000119e58	b.lt	0x11a38c
0000000000119e5c	ldr	w9, [x21, #0x24]
0000000000119e60	cmp	w8, w9
0000000000119e64	b.gt	0x11a38c
0000000000119e68	ldr	w10, [x23]
0000000000119e6c	cmp	w10, #0x1
0000000000119e70	b.lt	0x11a38c
0000000000119e74	cmp	w10, w9
0000000000119e78	b.gt	0x11a38c
0000000000119e7c	cmp	w8, w10
0000000000119e80	b.eq	0x11a38c
0000000000119e84	add	x20, x19, #0xc
0000000000119e88	add	x0, sp, #0x20
0000000000119e8c	mov	x1, x20
0000000000119e90	bl	0x888eb4 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERi
0000000000119e94	add	x21, x19, #0x10
0000000000119e98	add	x0, sp, #0x20
0000000000119e9c	mov	x1, x21
0000000000119ea0	bl	0x888eb4 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERi
0000000000119ea4	ldr	w8, [x20]
0000000000119ea8	sub	w8, w8, #0x1
0000000000119eac	cmp	w8, #0x5
0000000000119eb0	b.hi	0x11a0b4
0000000000119eb4	adrp	x9, 2114 ; 0x95b000
0000000000119eb8	add	x9, x9, #0xc80
0000000000119ebc	adr	x10, #16
0000000000119ec0	ldrb	w11, [x9, x8]
0000000000119ec4	add	x10, x10, x11, lsl #2
0000000000119ec8	br	x10
0000000000119ecc	ldr	w8, [x21]
0000000000119ed0	sub	w8, w8, #0x1
0000000000119ed4	cmp	w8, #0x10
0000000000119ed8	b.hi	0x11a0b4
0000000000119edc	adrp	x9, 2114 ; 0x95b000
0000000000119ee0	add	x9, x9, #0xc86
0000000000119ee4	adr	x10, #16
0000000000119ee8	ldrh	w11, [x9, x8, lsl #1]
0000000000119eec	add	x10, x10, x11, lsl #2
0000000000119ef0	br	x10
0000000000119ef4	str	wzr, [x21]
0000000000119ef8	b	0x11a0b4
0000000000119efc	mov	x0, x20
0000000000119f00	mov	x1, #0x0
0000000000119f04	mov	w2, #0x4
0000000000119f08	bl	__Z6getintRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEmm
0000000000119f0c	mov	x21, x19
0000000000119f10	str	w0, [x21, #0x4]!
0000000000119f14	stp	wzr, wzr, [sp, #0x4]
0000000000119f18	cmp	w0, #0x3e6
0000000000119f1c	b.gt	0x119fcc
0000000000119f20	add	x0, sp, #0x20
0000000000119f24	mov	x1, x20
0000000000119f28	mov	w2, #0x8
0000000000119f2c	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
0000000000119f30	add	x0, sp, #0x20
0000000000119f34	mov	x1, x21
0000000000119f38	bl	0x888eb4 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERi
0000000000119f3c	add	x1, x19, #0x8
0000000000119f40	add	x0, sp, #0x20
0000000000119f44	bl	0x888eb4 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERi
0000000000119f48	add	x0, sp, #0x20
0000000000119f4c	add	x1, sp, #0x8
0000000000119f50	bl	0x888eb4 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERi
0000000000119f54	add	x20, sp, #0x20
0000000000119f58	add	x0, sp, #0x20
0000000000119f5c	add	x1, sp, #0x4
0000000000119f60	bl	0x888eb4 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERi
0000000000119f64	adrp	x21, 2187 ; 0x9a4000
0000000000119f68	ldr	x21, [x21, #0xa08] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
0000000000119f6c	ldr	x8, [x21]
0000000000119f70	str	x8, [sp, #0x20]
0000000000119f74	ldr	x9, [x21, #0x18]
0000000000119f78	ldur	x8, [x8, #-0x18]
0000000000119f7c	str	x9, [x20, x8]
0000000000119f80	add	x20, x20, #0x10
0000000000119f84	adrp	x8, 2239 ; 0x9d8000
0000000000119f88	add	x8, x8, #0x750
0000000000119f8c	add	x8, x8, #0x10
0000000000119f90	str	x8, [sp, #0x30]
0000000000119f94	ldrsb	w8, [sp, #0x87]
0000000000119f98	tbz	w8, #0x1f, 0x119fa4
0000000000119f9c	ldr	x0, [sp, #0x70]
0000000000119fa0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000119fa4	mov	x0, x20
0000000000119fa8	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
0000000000119fac	add	x1, x21, #0x8
0000000000119fb0	add	x20, sp, #0x20
0000000000119fb4	add	x0, sp, #0x20
0000000000119fb8	bl	0x888e84 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
0000000000119fbc	add	x0, x20, #0x78
0000000000119fc0	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
0000000000119fc4	ldr	w21, [sp, #0x8]
0000000000119fc8	b	0x11a008
0000000000119fcc	mov	x0, x20
0000000000119fd0	mov	w1, #0x4
0000000000119fd4	mov	w2, #0x4
0000000000119fd8	bl	__Z6getintRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEmm
0000000000119fdc	str	w0, [x19, #0x8]
0000000000119fe0	mov	x0, x20
0000000000119fe4	mov	w1, #0x8
0000000000119fe8	mov	w2, #0x2
0000000000119fec	bl	__Z6getintRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEmm
0000000000119ff0	mov	x21, x0
0000000000119ff4	mov	x0, x20
0000000000119ff8	mov	w1, #0xa
0000000000119ffc	mov	w2, #0x2
000000000011a000	bl	__Z6getintRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEmm
000000000011a004	str	w0, [sp, #0x4]
000000000011a008	cmp	w21, #0x1
000000000011a00c	b.eq	0x11a034
000000000011a010	cmp	w21, #0x2
000000000011a014	b.eq	0x11a028
000000000011a018	cmp	w21, #0x3
000000000011a01c	b.ne	0x11a1f8
000000000011a020	mov	w8, #0x4
000000000011a024	b	0x11a02c
000000000011a028	mov	w8, #0x2
000000000011a02c	str	w8, [x19, #0xc]
000000000011a030	b	0x11a1f8
000000000011a034	mov	w8, #0x1
000000000011a038	str	w8, [x19, #0xc]
000000000011a03c	ldr	w8, [sp, #0x4]
000000000011a040	cmp	w8, #0x6
000000000011a044	b.eq	0x11a228
000000000011a048	cmp	w8, #0x4
000000000011a04c	b.eq	0x11a220
000000000011a050	cmp	w8, #0x1
000000000011a054	b.ne	0x11a234
000000000011a058	mov	w8, #0x6
000000000011a05c	b	0x11a22c
000000000011a060	adrp	x8, 2113 ; 0x95b000
000000000011a064	ldr	d0, [x8, #0xbf8]
000000000011a068	b	0x11a0b0
000000000011a06c	adrp	x8, 2113 ; 0x95b000
000000000011a070	ldr	d0, [x8, #0xc08]
000000000011a074	b	0x11a0b0
000000000011a078	adrp	x8, 2113 ; 0x95b000
000000000011a07c	ldr	d0, [x8, #0xc00]
000000000011a080	b	0x11a0b0
000000000011a084	mov	w9, #0x2
000000000011a088	str	w9, [x20]
000000000011a08c	ldr	w8, [x21]
000000000011a090	tbnz	w8, #0x0, 0x11a214
000000000011a094	tbnz	w8, #0x1, 0x11a23c
000000000011a098	mov	w9, #0x1
000000000011a09c	str	w9, [x19, #0x18]
000000000011a0a0	mov	w9, #0x101
000000000011a0a4	b	0x11a244
000000000011a0a8	adrp	x8, 2113 ; 0x95b000
000000000011a0ac	ldr	d0, [x8, #0xbf0]
000000000011a0b0	str	d0, [x20]
000000000011a0b4	adrp	x21, 2186 ; 0x9a4000
000000000011a0b8	ldr	x21, [x21, #0xa08] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000011a0bc	ldr	x8, [x21]
000000000011a0c0	str	x8, [sp, #0x20]
000000000011a0c4	ldr	x9, [x21, #0x18]
000000000011a0c8	ldur	x8, [x8, #-0x18]
000000000011a0cc	add	x22, sp, #0x20
000000000011a0d0	str	x9, [x22, x8]
000000000011a0d4	add	x20, x22, #0x10
000000000011a0d8	adrp	x8, 2238 ; 0x9d8000
000000000011a0dc	add	x8, x8, #0x750
000000000011a0e0	add	x8, x8, #0x10
000000000011a0e4	str	x8, [sp, #0x30]
000000000011a0e8	ldrsb	w8, [sp, #0x87]
000000000011a0ec	tbz	w8, #0x1f, 0x11a0f8
000000000011a0f0	ldr	x0, [sp, #0x70]
000000000011a0f4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000011a0f8	mov	x0, x20
000000000011a0fc	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
000000000011a100	add	x1, x21, #0x8
000000000011a104	add	x0, sp, #0x20
000000000011a108	bl	0x888e84 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
000000000011a10c	add	x0, x22, #0x78
000000000011a110	b	0x11a1f4
000000000011a114	adrp	x8, 2113 ; 0x95b000
000000000011a118	ldr	d0, [x8, #0xc50]
000000000011a11c	b	0x11a178
000000000011a120	movi.2s	v0, #0x1
000000000011a124	b	0x11a178
000000000011a128	mov	w8, #0x4
000000000011a12c	str	w8, [x19, #0xc]
000000000011a130	b	0x11a17c
000000000011a134	adrp	x8, 2113 ; 0x95b000
; ... (truncated 203 instructions)
```

### `GenericBond::Init()`

- **符号原名**：`__ZN11GenericBond4InitEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000227d00	stp	xzr, xzr, [x0]
0000000000227d04	str	xzr, [x0, #0x10]
0000000000227d08	mov	w8, #-0x1
0000000000227d0c	str	w8, [x0, #0x18]
0000000000227d10	ret
```


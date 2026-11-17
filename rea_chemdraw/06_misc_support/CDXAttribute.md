# 类反汇编规范：`CDXAttribute`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXAttribute::CDXAttribute(CDXAttribute const&)` | 23 | Medium |
| `CDXAttribute::CDXAttribute(CDXAttribute const&)` | 1 | Trivial/Inline |
| `CDXAttribute::CDXAttribute(unsigned short, signed char*, unsigned long)` | 3 | Trivial/Inline |
| `CDXAttribute::CDXAttribute(unsigned short, signed char*, unsigned long)` | 3 | Trivial/Inline |
| `CDXAttribute::operator=(CDXAttribute const&)` | 25 | Medium |
| `CDXAttribute::WriteTo(CDXDataSink&) const` | 35 | Complex |
| `CDXAttribute::XMLWrite(XMLDataSink&) const` | 87 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXAttribute::XMLWrite(XMLDataSink&) const`

- **符号原名**：`__ZNK12CDXAttribute8XMLWriteER11XMLDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：87 行

```asm
0000000000690e48	sub	sp, sp, #0x60
0000000000690e4c	stp	x24, x23, [sp, #0x20]
0000000000690e50	stp	x22, x21, [sp, #0x30]
0000000000690e54	stp	x20, x19, [sp, #0x40]
0000000000690e58	stp	x29, x30, [sp, #0x50]
0000000000690e5c	add	x29, sp, #0x50
0000000000690e60	mov	x19, x1
0000000000690e64	mov	x20, x0
0000000000690e68	ldr	x0, [x1]
0000000000690e6c	adrp	x1, 645 ; 0x915000
0000000000690e70	add	x1, x1, #0x6c1 ; literal pool for: " "
0000000000690e74	mov	w2, #0x1
0000000000690e78	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000690e7c	mov	x21, x0
0000000000690e80	ldrh	w0, [x20, #0x10]
0000000000690e84	bl	__Z18CDXMLAttributeNamet
0000000000690e88	ldrb	w8, [x0, #0x17]
0000000000690e8c	sxtb	w9, w8
0000000000690e90	ldp	x10, x11, [x0]
0000000000690e94	cmp	w9, #0x0
0000000000690e98	csel	x1, x10, x0, lt
0000000000690e9c	csel	x2, x11, x8, lt
0000000000690ea0	mov	x0, x21
0000000000690ea4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000690ea8	adrp	x1, 682 ; 0x93a000
0000000000690eac	add	x1, x1, #0x777 ; literal pool for: "=\"|x|"
0000000000690eb0	mov	w2, #0x5
0000000000690eb4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000690eb8	ldr	x21, [x20, #0x8]
0000000000690ebc	cbz	x21, 0x690f1c
0000000000690ec0	ldr	x20, [x20]
0000000000690ec4	mov	w22, #0x30
0000000000690ec8	mov	w23, #0x37
0000000000690ecc	ldr	x0, [x19]
0000000000690ed0	ldrb	w8, [x20]
0000000000690ed4	cmp	w8, #0x9f
0000000000690ed8	csel	w9, w23, w22, hi
0000000000690edc	add	w8, w9, w8, lsr #4
0000000000690ee0	strb	w8, [sp, #0x8]
0000000000690ee4	add	x1, sp, #0x8
0000000000690ee8	mov	w2, #0x1
0000000000690eec	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000690ef0	ldrb	w8, [x20], #0x1
0000000000690ef4	and	w8, w8, #0xf
0000000000690ef8	cmp	w8, #0x9
0000000000690efc	csel	w9, w23, w22, hi
0000000000690f00	add	w8, w9, w8
0000000000690f04	strb	w8, [sp, #0x8]
0000000000690f08	add	x1, sp, #0x8
0000000000690f0c	mov	w2, #0x1
0000000000690f10	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000690f14	subs	x21, x21, #0x1
0000000000690f18	b.ne	0x690ecc
0000000000690f1c	ldr	x0, [x19]
0000000000690f20	adrp	x1, 645 ; 0x915000
0000000000690f24	add	x1, x1, #0x2e4 ; literal pool for: "\""
0000000000690f28	mov	w2, #0x1
0000000000690f2c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000690f30	mov	x19, x0
0000000000690f34	add	x20, sp, #0x8
0000000000690f38	add	x8, sp, #0x8
0000000000690f3c	bl	__Z10GetTextEOLv
0000000000690f40	ldrb	w8, [sp, #0x1f]
0000000000690f44	sxtb	w9, w8
0000000000690f48	ldp	x10, x11, [sp, #0x8]
0000000000690f4c	cmp	w9, #0x0
0000000000690f50	csel	x1, x10, x20, lt
0000000000690f54	csel	x2, x11, x8, lt
0000000000690f58	mov	x0, x19
0000000000690f5c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000690f60	ldrsb	w8, [sp, #0x1f]
0000000000690f64	tbz	w8, #0x1f, 0x690f70
0000000000690f68	ldr	x0, [sp, #0x8]
0000000000690f6c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000690f70	ldp	x29, x30, [sp, #0x50]
0000000000690f74	ldp	x20, x19, [sp, #0x40]
0000000000690f78	ldp	x22, x21, [sp, #0x30]
0000000000690f7c	ldp	x24, x23, [sp, #0x20]
0000000000690f80	add	sp, sp, #0x60
0000000000690f84	ret
0000000000690f88	mov	x19, x0
0000000000690f8c	ldrsb	w8, [sp, #0x1f]
0000000000690f90	tbz	w8, #0x1f, 0x690f9c
0000000000690f94	ldr	x0, [sp, #0x8]
0000000000690f98	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000690f9c	mov	x0, x19
0000000000690fa0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXAttribute::WriteTo(CDXDataSink&) const`

- **符号原名**：`__ZNK12CDXAttribute7WriteToER11CDXDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
0000000000690dbc	stp	x20, x19, [sp, #-0x20]!
0000000000690dc0	stp	x29, x30, [sp, #0x10]
0000000000690dc4	add	x29, sp, #0x10
0000000000690dc8	mov	x19, x1
0000000000690dcc	ldrh	w1, [x0, #0x10]
0000000000690dd0	cbz	w1, 0x690e3c
0000000000690dd4	mov	x20, x0
0000000000690dd8	mov	x0, x19
0000000000690ddc	bl	__ZN11CDXDataSink3PutEt
0000000000690de0	ldr	x8, [x20, #0x8]
0000000000690de4	mov	w9, #0xfffe
0000000000690de8	cmp	x8, x9
0000000000690dec	b.hi	0x690e00
0000000000690df0	and	w1, w8, #0xffff
0000000000690df4	mov	x0, x19
0000000000690df8	bl	__ZN11CDXDataSink3PutEt
0000000000690dfc	b	0x690e18
0000000000690e00	mov	x0, x19
0000000000690e04	mov	w1, #0xffff
0000000000690e08	bl	__ZN11CDXDataSink3PutEt
0000000000690e0c	ldr	w1, [x20, #0x8]
0000000000690e10	mov	x0, x19
0000000000690e14	bl	__ZN11CDXDataSink3PutEj
0000000000690e18	ldr	x1, [x20]
0000000000690e1c	cbz	x1, 0x690e3c
0000000000690e20	ldr	x2, [x20, #0x8]
0000000000690e24	ldr	x8, [x19]
0000000000690e28	ldr	x3, [x8, #0x10]
0000000000690e2c	mov	x0, x19
0000000000690e30	ldp	x29, x30, [sp, #0x10]
0000000000690e34	ldp	x20, x19, [sp], #0x20
0000000000690e38	br	x3
0000000000690e3c	ldp	x29, x30, [sp, #0x10]
0000000000690e40	ldp	x20, x19, [sp], #0x20
0000000000690e44	ret
```

### `CDXAttribute::operator=(CDXAttribute const&)`

- **符号原名**：`__ZN12CDXAttributeaSERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
0000000000690d58	stp	x20, x19, [sp, #-0x20]!
0000000000690d5c	stp	x29, x30, [sp, #0x10]
0000000000690d60	add	x29, sp, #0x10
0000000000690d64	mov	x19, x0
0000000000690d68	ldrh	w8, [x1, #0x10]
0000000000690d6c	strh	w8, [x0, #0x10]
0000000000690d70	ldp	x9, x8, [x1]
0000000000690d74	str	x8, [x0, #0x8]
0000000000690d78	cbz	x9, 0x690d9c
0000000000690d7c	ldr	x0, [x1, #0x8]
0000000000690d80	bl	0x88928c ; symbol stub for: __Znam
0000000000690d84	mov	x8, x0
0000000000690d88	ldr	x0, [x19]
0000000000690d8c	str	x8, [x19]
0000000000690d90	cbz	x0, 0x690dac
0000000000690d94	bl	0x889274 ; symbol stub for: __ZdaPv
0000000000690d98	b	0x690dac
0000000000690d9c	ldr	x0, [x19]
0000000000690da0	cbz	x0, 0x690da8
0000000000690da4	bl	0x889274 ; symbol stub for: __ZdaPv
0000000000690da8	str	xzr, [x19]
0000000000690dac	mov	x0, x19
0000000000690db0	ldp	x29, x30, [sp, #0x10]
0000000000690db4	ldp	x20, x19, [sp], #0x20
0000000000690db8	ret
```

### `CDXAttribute::CDXAttribute(CDXAttribute const&)`

- **符号原名**：`__ZN12CDXAttributeC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
0000000000690ce0	stp	x22, x21, [sp, #-0x30]!
0000000000690ce4	stp	x20, x19, [sp, #0x10]
0000000000690ce8	stp	x29, x30, [sp, #0x20]
0000000000690cec	add	x29, sp, #0x20
0000000000690cf0	mov	x19, x0
0000000000690cf4	str	xzr, [x0]
0000000000690cf8	ldp	x8, x20, [x1]
0000000000690cfc	str	x20, [x0, #0x8]
0000000000690d00	ldrh	w9, [x1, #0x10]
0000000000690d04	strh	w9, [x0, #0x10]
0000000000690d08	cbz	x8, 0x690d28
0000000000690d0c	mov	x21, x1
0000000000690d10	mov	x0, x20
0000000000690d14	bl	0x88928c ; symbol stub for: __Znam
0000000000690d18	str	x0, [x19]
0000000000690d1c	ldr	x1, [x21]
0000000000690d20	mov	x2, x20
0000000000690d24	bl	0x889688 ; symbol stub for: _memcpy
0000000000690d28	mov	x0, x19
0000000000690d2c	ldp	x29, x30, [sp, #0x20]
0000000000690d30	ldp	x20, x19, [sp, #0x10]
0000000000690d34	ldp	x22, x21, [sp], #0x30
0000000000690d38	ret
```


# 类反汇编规范：`MDLConnTabSText`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDLConnTabSText::MDLConnTabSText(istreamTracker&, int, MDLConnTab&)` | 89 | Complex |
| `MDLConnTabSText::MDLConnTabSText(istreamTracker&, int, MDLConnTab&)` | 1 | Trivial/Inline |
| `MDLConnTabSText::MDLConnTabSText()` | 4 | Trivial/Inline |
| `MDLConnTabSText::MDLConnTabSText()` | 4 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDLConnTabSText::MDLConnTabSText(istreamTracker&, int, MDLConnTab&)`

- **符号原名**：`__ZN15MDLConnTabSTextC2ER14istreamTrackeriR10MDLConnTab`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：89 行

```asm
0000000000523b44	sub	sp, sp, #0x60
0000000000523b48	stp	x24, x23, [sp, #0x20]
0000000000523b4c	stp	x22, x21, [sp, #0x30]
0000000000523b50	stp	x20, x19, [sp, #0x40]
0000000000523b54	stp	x29, x30, [sp, #0x50]
0000000000523b58	add	x29, sp, #0x50
0000000000523b5c	mov	x20, x1
0000000000523b60	mov	x19, x0
0000000000523b64	mov	x22, x0
0000000000523b68	stp	xzr, xzr, [x22, #0x10]!
0000000000523b6c	str	xzr, [x22, #0x10]
0000000000523b70	mov	x0, x1
0000000000523b74	bl	__ZNK14istreamTracker3eofEv
0000000000523b78	cbnz	w0, 0x523c04
0000000000523b7c	ldr	w8, [x20, #0x20]
0000000000523b80	add	w8, w8, #0x1
0000000000523b84	str	w8, [x20, #0x20]
0000000000523b88	ldr	x0, [x20]
0000000000523b8c	add	x21, x20, #0x8
0000000000523b90	ldrsb	w2, [x20, #0x28]
0000000000523b94	ldrb	w3, [x20, #0x29]
0000000000523b98	mov	x1, x21
0000000000523b9c	bl	__Z8getline1RNSt3__113basic_istreamIcNS_11char_traitsIcEEEERNS_12basic_stringIcS2_NS_9allocatorIcEEEEcb
0000000000523ba0	mov	x0, x21
0000000000523ba4	mov	x1, #0x0
0000000000523ba8	mov	w2, #0xa
0000000000523bac	bl	__Z8getfloatRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEmm
0000000000523bb0	str	d0, [x19]
0000000000523bb4	mov	x0, x21
0000000000523bb8	mov	w1, #0xa
0000000000523bbc	mov	w2, #0xa
0000000000523bc0	bl	__Z8getfloatRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEmm
0000000000523bc4	str	d0, [x19, #0x8]
0000000000523bc8	ldr	w8, [x20, #0x20]
0000000000523bcc	add	w8, w8, #0x1
0000000000523bd0	str	w8, [x20, #0x20]
0000000000523bd4	ldr	x0, [x20]
0000000000523bd8	ldrsb	w2, [x20, #0x28]
0000000000523bdc	ldrb	w3, [x20, #0x29]
0000000000523be0	mov	x1, x21
0000000000523be4	bl	__Z8getline1RNSt3__113basic_istreamIcNS_11char_traitsIcEEEERNS_12basic_stringIcS2_NS_9allocatorIcEEEEcb
0000000000523be8	mov	x0, x19
0000000000523bec	ldp	x29, x30, [sp, #0x50]
0000000000523bf0	ldp	x20, x19, [sp, #0x40]
0000000000523bf4	ldp	x22, x21, [sp, #0x30]
0000000000523bf8	ldp	x24, x23, [sp, #0x20]
0000000000523bfc	add	sp, sp, #0x60
0000000000523c00	ret
0000000000523c04	mov	w0, #0x30
0000000000523c08	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000523c0c	mov	x21, x0
0000000000523c10	adrp	x1, 1015 ; 0x91a000
0000000000523c14	add	x1, x1, #0x2b5 ; literal pool for: "Unexpected end of file."
0000000000523c18	add	x0, sp, #0x8
0000000000523c1c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000523c20	ldr	w2, [x20, #0x20]
0000000000523c24	add	x3, x20, #0x8
0000000000523c28	mov	w23, #0x1
0000000000523c2c	add	x1, sp, #0x8
0000000000523c30	mov	x0, x21
0000000000523c34	bl	__ZN11ffTextErrorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiS8_
0000000000523c38	mov	w23, #0x0
0000000000523c3c	adrp	x1, 1181 ; 0x9c0000
0000000000523c40	add	x1, x1, #0x148
0000000000523c44	adrp	x2, -1034 ; 0x119000
0000000000523c48	add	x2, x2, #0xd48
0000000000523c4c	mov	x0, x21
0000000000523c50	bl	0x889334 ; symbol stub for: ___cxa_throw
0000000000523c54	brk	#0x1
0000000000523c58	mov	x20, x0
0000000000523c5c	ldrsb	w8, [sp, #0x1f]
0000000000523c60	tbz	w8, #0x1f, 0x523c74
0000000000523c64	ldr	x0, [sp, #0x8]
0000000000523c68	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000523c6c	tbnz	w23, #0x0, 0x523c80
0000000000523c70	b	0x523c90
0000000000523c74	cbnz	w23, 0x523c80
0000000000523c78	b	0x523c90
0000000000523c7c	mov	x20, x0
0000000000523c80	mov	x0, x21
0000000000523c84	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
0000000000523c88	b	0x523c90
0000000000523c8c	mov	x20, x0
0000000000523c90	ldrsb	w8, [x19, #0x27]
0000000000523c94	tbz	w8, #0x1f, 0x523ca0
0000000000523c98	ldr	x0, [x22]
0000000000523c9c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000523ca0	mov	x0, x20
0000000000523ca4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```


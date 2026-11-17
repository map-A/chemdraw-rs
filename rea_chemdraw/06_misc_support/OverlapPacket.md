# 类反汇编规范：`OverlapPacket`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `OverlapPacket::operator>(OverlapPacket const&) const` | 28 | Medium |
| `OverlapPacket::operator<(OverlapPacket const&) const` | 30 | Medium |
| `OverlapPacket::OverlapsString(std::__1::vector<OverlapPacket, std::__1::allocator<OverlapPacket>> const&, int)` | 169 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `OverlapPacket::OverlapsString(std::__1::vector<OverlapPacket, std::__1::allocator<OverlapPacket>> const&, int)`

- **符号原名**：`__ZN13OverlapPacket14OverlapsStringERKNSt3__16vectorIS_NS0_9allocatorIS_EEEEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：169 行

```asm
0000000000380c98	sub	sp, sp, #0xa0
0000000000380c9c	stp	x28, x27, [sp, #0x40]
0000000000380ca0	stp	x26, x25, [sp, #0x50]
0000000000380ca4	stp	x24, x23, [sp, #0x60]
0000000000380ca8	stp	x22, x21, [sp, #0x70]
0000000000380cac	stp	x20, x19, [sp, #0x80]
0000000000380cb0	stp	x29, x30, [sp, #0x90]
0000000000380cb4	add	x29, sp, #0x90
0000000000380cb8	mov	x21, x1
0000000000380cbc	mov	x20, x0
0000000000380cc0	mov	x19, x8
0000000000380cc4	adrp	x1, 1439 ; 0x91f000
0000000000380cc8	add	x1, x1, #0xa76 ; literal pool for: "{"
0000000000380ccc	mov	x0, x8
0000000000380cd0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000380cd4	ldp	x23, x8, [x20]
0000000000380cd8	sub	x8, x8, x23
0000000000380cdc	asr	x8, x8, #4
0000000000380ce0	mov	x9, #-0x5555555555555556
0000000000380ce4	movk	x9, #0xaaab
0000000000380ce8	mul	x8, x8, x9
0000000000380cec	cmp	x8, w21, sxtw
0000000000380cf0	b.ls	0x380eac
0000000000380cf4	sxtw	x25, w21
0000000000380cf8	add	x8, x25, x25, lsl #1
0000000000380cfc	mov	w26, #0x4142
0000000000380d00	movk	w26, #0x41, lsl #16
0000000000380d04	lsl	x27, x8, #4
0000000000380d08	str	x25, [sp]
0000000000380d0c	mov	w24, #0x3f
0000000000380d10	ldr	x8, [sp]
0000000000380d14	cmp	x25, x8
0000000000380d18	b.le	0x380d2c
0000000000380d1c	mov	x0, x19
0000000000380d20	adrp	x1, 1431 ; 0x917000
0000000000380d24	add	x1, x1, #0x14e ; literal pool for: "; "
0000000000380d28	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000380d2c	add	x8, x23, x27
0000000000380d30	ldp	w28, w0, [x8]
0000000000380d34	lsl	w21, w28, #3
0000000000380d38	add	w8, w26, #0x100
0000000000380d3c	and	x9, x21, #0xfffff8
0000000000380d40	lsr	w8, w8, w9
0000000000380d44	cmp	w28, #0x3
0000000000380d48	mov	w22, #0x4142
0000000000380d4c	movk	w22, #0x41, lsl #16
0000000000380d50	csel	w26, w8, w24, lo
0000000000380d54	add	x8, sp, #0x8
0000000000380d58	adrp	x1, 1447 ; 0x927000
0000000000380d5c	add	x1, x1, #0x976 ; literal pool for: "%2d:"
0000000000380d60	bl	__ZN2cs8NumToStrEiPKc
0000000000380d64	and	x8, x21, #0xfffff8
0000000000380d68	lsr	w8, w22, w8
0000000000380d6c	cmp	w28, #0x3
0000000000380d70	csel	w8, w8, w24, lo
0000000000380d74	ldrsb	w9, [sp, #0x1f]
0000000000380d78	ldr	x10, [sp, #0x8]
0000000000380d7c	cmp	w9, #0x0
0000000000380d80	add	x21, sp, #0x8
0000000000380d84	csel	x1, x10, x21, lt
0000000000380d88	sxtb	w2, w8
0000000000380d8c	add	x0, sp, #0x8
0000000000380d90	bl	0x888d1c ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertENS_11__wrap_iterIPKcEEc
0000000000380d94	ldr	x8, [sp, #0x18]
0000000000380d98	str	x8, [sp, #0x30]
0000000000380d9c	ldur	q0, [sp, #0x8]
0000000000380da0	str	q0, [sp, #0x20]
0000000000380da4	stp	xzr, xzr, [sp, #0x10]
0000000000380da8	str	xzr, [sp, #0x8]
0000000000380dac	lsr	x8, x8, #56
0000000000380db0	sxtb	w9, w8
0000000000380db4	ldp	x10, x11, [sp, #0x20]
0000000000380db8	cmp	w9, #0x0
0000000000380dbc	add	x22, sp, #0x20
0000000000380dc0	csel	x1, x10, x22, lt
0000000000380dc4	csel	x2, x11, x8, lt
0000000000380dc8	mov	x0, x19
0000000000380dcc	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000380dd0	ldrsb	w8, [sp, #0x37]
0000000000380dd4	tbz	w8, #0x1f, 0x380de0
0000000000380dd8	ldr	x0, [sp, #0x20]
0000000000380ddc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000380de0	ldrsb	w8, [sp, #0x1f]
0000000000380de4	tbz	w8, #0x1f, 0x380df0
0000000000380de8	ldr	x0, [sp, #0x8]
0000000000380dec	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000380df0	add	x8, x23, x27
0000000000380df4	ldr	w0, [x8, #0x8]
0000000000380df8	add	x8, sp, #0x8
0000000000380dfc	adrp	x1, 1441 ; 0x921000
0000000000380e00	add	x1, x1, #0x803 ; literal pool for: "%2d"
0000000000380e04	bl	__ZN2cs8NumToStrEiPKc
0000000000380e08	ldrsb	w8, [sp, #0x1f]
0000000000380e0c	ldr	x9, [sp, #0x8]
0000000000380e10	cmp	w8, #0x0
0000000000380e14	csel	x1, x9, x21, lt
0000000000380e18	sxtb	w2, w26
0000000000380e1c	add	x0, sp, #0x8
0000000000380e20	bl	0x888d1c ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertENS_11__wrap_iterIPKcEEc
0000000000380e24	ldr	x8, [sp, #0x18]
0000000000380e28	str	x8, [sp, #0x30]
0000000000380e2c	ldur	q0, [sp, #0x8]
0000000000380e30	str	q0, [sp, #0x20]
0000000000380e34	stp	xzr, xzr, [sp, #0x10]
0000000000380e38	str	xzr, [sp, #0x8]
0000000000380e3c	lsr	x8, x8, #56
0000000000380e40	sxtb	w9, w8
0000000000380e44	ldp	x10, x11, [sp, #0x20]
0000000000380e48	cmp	w9, #0x0
0000000000380e4c	csel	x1, x10, x22, lt
0000000000380e50	csel	x2, x11, x8, lt
0000000000380e54	mov	x0, x19
0000000000380e58	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000380e5c	mov	w26, #0x4142
0000000000380e60	movk	w26, #0x41, lsl #16
0000000000380e64	ldrsb	w8, [sp, #0x37]
0000000000380e68	tbz	w8, #0x1f, 0x380e74
0000000000380e6c	ldr	x0, [sp, #0x20]
0000000000380e70	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000380e74	ldrsb	w8, [sp, #0x1f]
0000000000380e78	tbz	w8, #0x1f, 0x380e84
0000000000380e7c	ldr	x0, [sp, #0x8]
0000000000380e80	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000380e84	add	x25, x25, #0x1
0000000000380e88	ldp	x23, x8, [x20]
0000000000380e8c	sub	x8, x8, x23
0000000000380e90	asr	x8, x8, #4
0000000000380e94	mov	x9, #-0x5555555555555556
0000000000380e98	movk	x9, #0xaaab
0000000000380e9c	mul	x8, x8, x9
0000000000380ea0	add	x27, x27, #0x30
0000000000380ea4	cmp	x8, x25
0000000000380ea8	b.hi	0x380d10
0000000000380eac	adrp	x1, 1439 ; 0x91f000
0000000000380eb0	add	x1, x1, #0xa78 ; literal pool for: "}"
0000000000380eb4	mov	x0, x19
0000000000380eb8	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000380ebc	ldp	x29, x30, [sp, #0x90]
0000000000380ec0	ldp	x20, x19, [sp, #0x80]
0000000000380ec4	ldp	x22, x21, [sp, #0x70]
0000000000380ec8	ldp	x24, x23, [sp, #0x60]
0000000000380ecc	ldp	x26, x25, [sp, #0x50]
0000000000380ed0	ldp	x28, x27, [sp, #0x40]
0000000000380ed4	add	sp, sp, #0xa0
0000000000380ed8	ret
0000000000380edc	b	0x380f20
0000000000380ee0	b	0x380f20
0000000000380ee4	b	0x380ef0
0000000000380ee8	b	0x380f08
0000000000380eec	b	0x380f20
0000000000380ef0	mov	x20, x0
0000000000380ef4	ldrsb	w8, [sp, #0x37]
0000000000380ef8	tbz	w8, #0x1f, 0x380f0c
0000000000380efc	ldr	x0, [sp, #0x20]
0000000000380f00	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000380f04	b	0x380f0c
0000000000380f08	mov	x20, x0
0000000000380f0c	ldrsb	w8, [sp, #0x1f]
0000000000380f10	tbz	w8, #0x1f, 0x380f24
0000000000380f14	ldr	x0, [sp, #0x8]
0000000000380f18	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000380f1c	b	0x380f24
0000000000380f20	mov	x20, x0
0000000000380f24	ldrsb	w8, [x19, #0x17]
0000000000380f28	tbz	w8, #0x1f, 0x380f34
0000000000380f2c	ldr	x0, [x19]
0000000000380f30	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000380f34	mov	x0, x20
0000000000380f38	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `OverlapPacket::operator<(OverlapPacket const&) const`

- **符号原名**：`__ZNK13OverlapPacketltERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
0000000000380c20	ldrb	w8, [x0, #0x28]
0000000000380c24	ldrb	w9, [x1, #0x28]
0000000000380c28	cmp	w8, w9
0000000000380c2c	b.ne	0x380c48
0000000000380c30	ldr	d0, [x0, #0x20]
0000000000380c34	ldr	d1, [x1, #0x20]
0000000000380c38	fcmp	d0, d1
0000000000380c3c	b.eq	0x380c54
0000000000380c40	cset	w0, mi
0000000000380c44	ret
0000000000380c48	cmp	w8, #0x0
0000000000380c4c	cset	w0, eq
0000000000380c50	ret
0000000000380c54	ldr	w8, [x0, #0xc]
0000000000380c58	ldr	w9, [x1, #0xc]
0000000000380c5c	cmp	w8, w9
0000000000380c60	b.ne	0x380c90
0000000000380c64	ldr	w8, [x0, #0x10]
0000000000380c68	ldr	w9, [x1, #0x10]
0000000000380c6c	cmp	w8, w9
0000000000380c70	b.ne	0x380c90
0000000000380c74	ldp	w9, w8, [x0, #0x4]
0000000000380c78	cmp	w8, w9
0000000000380c7c	csel	w8, w8, w9, lt
0000000000380c80	ldp	w10, w9, [x1, #0x4]
0000000000380c84	cmp	w9, w10
0000000000380c88	csel	w9, w9, w10, lt
0000000000380c8c	cmp	w8, w9
0000000000380c90	cset	w0, lt
0000000000380c94	ret
```

### `OverlapPacket::operator>(OverlapPacket const&) const`

- **符号原名**：`__ZNK13OverlapPacketgtERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
0000000000380bb0	ldrb	w8, [x0, #0x28]
0000000000380bb4	ldrb	w9, [x1, #0x28]
0000000000380bb8	cmp	w8, w9
0000000000380bbc	b.ne	0x380c14
0000000000380bc0	ldr	d0, [x0, #0x20]
0000000000380bc4	ldr	d1, [x1, #0x20]
0000000000380bc8	fcmp	d0, d1
0000000000380bcc	b.ne	0x380c0c
0000000000380bd0	ldr	w8, [x0, #0xc]
0000000000380bd4	ldr	w9, [x1, #0xc]
0000000000380bd8	cmp	w8, w9
0000000000380bdc	b.ne	0x380c0c
0000000000380be0	ldr	w8, [x0, #0x10]
0000000000380be4	ldr	w9, [x1, #0x10]
0000000000380be8	cmp	w8, w9
0000000000380bec	b.ne	0x380c0c
0000000000380bf0	ldp	w9, w8, [x0, #0x4]
0000000000380bf4	cmp	w8, w9
0000000000380bf8	csel	w8, w8, w9, lt
0000000000380bfc	ldp	w10, w9, [x1, #0x4]
0000000000380c00	cmp	w9, w10
0000000000380c04	csel	w9, w9, w10, lt
0000000000380c08	cmp	w8, w9
0000000000380c0c	cset	w0, gt
0000000000380c10	ret
0000000000380c14	cmp	w8, #0x0
0000000000380c18	cset	w0, ne
0000000000380c1c	ret
```


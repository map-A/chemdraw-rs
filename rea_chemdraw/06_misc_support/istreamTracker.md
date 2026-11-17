# 类反汇编规范：`istreamTracker`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `istreamTracker::substr(unsigned long, unsigned long) const` | 25 | Medium |
| `istreamTracker::getline1()` | 17 | Medium |
| `istreamTracker::eof() const` | 7 | Medium |
| `istreamTracker::getline()` | 47 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `istreamTracker::getline()`

- **符号原名**：`__ZN14istreamTracker7getlineEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：47 行

```asm
0000000000541f60	stp	x20, x19, [sp, #-0x20]!
0000000000541f64	stp	x29, x30, [sp, #0x10]
0000000000541f68	add	x29, sp, #0x10
0000000000541f6c	mov	x20, x0
0000000000541f70	ldr	w8, [x0, #0x20]
0000000000541f74	add	w8, w8, #0x1
0000000000541f78	str	w8, [x0, #0x20]
0000000000541f7c	add	x19, x0, #0x8
0000000000541f80	mov	x0, x19
0000000000541f84	mov	w1, #0xff
0000000000541f88	bl	0x888d7c ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE7reserveEm
0000000000541f8c	ldr	x0, [x20]
0000000000541f90	ldrsb	w2, [x20, #0x28]
0000000000541f94	mov	x1, x19
0000000000541f98	bl	__ZNSt3__17getlineB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEERNS_13basic_istreamIT_T0_EES9_RNS_12basic_stringIS6_S7_T1_EES6_
0000000000541f9c	ldrb	w8, [x20, #0x29]
0000000000541fa0	cbz	w8, 0x541fe0
0000000000541fa4	ldrb	w8, [x20, #0x28]
0000000000541fa8	cmp	w8, #0xd
0000000000541fac	b.ne	0x54200c
0000000000541fb0	ldr	x0, [x20]
0000000000541fb4	ldr	x8, [x0]
0000000000541fb8	ldur	x8, [x8, #-0x18]
0000000000541fbc	add	x8, x0, x8
0000000000541fc0	ldr	w8, [x8, #0x20]
0000000000541fc4	cbnz	w8, 0x541fe0
0000000000541fc8	bl	0x888e0c ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE4peekEv
0000000000541fcc	cmp	w0, #0xd
0000000000541fd0	b.ne	0x541fe0
0000000000541fd4	ldr	x0, [x20]
0000000000541fd8	bl	0x888e00 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE3getEv
0000000000541fdc	b	0x541f9c
0000000000541fe0	ldrb	w8, [x20, #0x28]
0000000000541fe4	cmp	w8, #0xd
0000000000541fe8	b.ne	0x54200c
0000000000541fec	ldr	x0, [x20]
0000000000541ff0	bl	0x888e0c ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE4peekEv
0000000000541ff4	cmp	w0, #0xa
0000000000541ff8	b.ne	0x54200c
0000000000541ffc	mov	w8, #0x1
0000000000542000	strb	w8, [x20, #0x29]
0000000000542004	ldr	x0, [x20]
0000000000542008	bl	0x888e00 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE3getEv
000000000054200c	mov	x0, x19
0000000000542010	ldp	x29, x30, [sp, #0x10]
0000000000542014	ldp	x20, x19, [sp], #0x20
0000000000542018	ret
```

### `istreamTracker::substr(unsigned long, unsigned long) const`

- **符号原名**：`__ZNK14istreamTracker6substrEmm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
0000000000119ce4	sub	sp, sp, #0x20
0000000000119ce8	stp	x29, x30, [sp, #0x10]
0000000000119cec	add	x29, sp, #0x10
0000000000119cf0	mov	x3, x2
0000000000119cf4	mov	x2, x1
0000000000119cf8	ldrsb	w9, [x0, #0x1f]
0000000000119cfc	tbnz	w9, #0x1f, 0x119d08
0000000000119d00	and	x9, x9, #0xff
0000000000119d04	b	0x119d0c
0000000000119d08	ldr	x9, [x0, #0x10]
0000000000119d0c	cmp	x9, x2
0000000000119d10	b.ls	0x119d30
0000000000119d14	add	x1, x0, #0x8
0000000000119d18	add	x4, sp, #0x8
0000000000119d1c	mov	x0, x8
0000000000119d20	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
0000000000119d24	ldp	x29, x30, [sp, #0x10]
0000000000119d28	add	sp, sp, #0x20
0000000000119d2c	ret
0000000000119d30	adrp	x1, 2044 ; 0x915000
0000000000119d34	add	x1, x1, #0x2f9 ; literal pool for: ""
0000000000119d38	mov	x0, x8
0000000000119d3c	ldp	x29, x30, [sp, #0x10]
0000000000119d40	add	sp, sp, #0x20
0000000000119d44	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
```

### `istreamTracker::getline1()`

- **符号原名**：`__ZN14istreamTracker8getline1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
0000000000522e68	stp	x20, x19, [sp, #-0x20]!
0000000000522e6c	stp	x29, x30, [sp, #0x10]
0000000000522e70	add	x29, sp, #0x10
0000000000522e74	ldr	w8, [x0, #0x20]
0000000000522e78	add	w8, w8, #0x1
0000000000522e7c	str	w8, [x0, #0x20]
0000000000522e80	ldr	x8, [x0]
0000000000522e84	add	x19, x0, #0x8
0000000000522e88	ldrsb	w2, [x0, #0x28]
0000000000522e8c	ldrb	w3, [x0, #0x29]
0000000000522e90	mov	x0, x8
0000000000522e94	mov	x1, x19
0000000000522e98	bl	__Z8getline1RNSt3__113basic_istreamIcNS_11char_traitsIcEEEERNS_12basic_stringIcS2_NS_9allocatorIcEEEEcb
0000000000522e9c	mov	x0, x19
0000000000522ea0	ldp	x29, x30, [sp, #0x10]
0000000000522ea4	ldp	x20, x19, [sp], #0x20
0000000000522ea8	ret
```

### `istreamTracker::eof() const`

- **符号原名**：`__ZNK14istreamTracker3eofEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
0000000000541f44	ldr	x8, [x0]
0000000000541f48	ldr	x9, [x8]
0000000000541f4c	ldur	x9, [x9, #-0x18]
0000000000541f50	add	x8, x8, x9
0000000000541f54	ldrb	w8, [x8, #0x20]
0000000000541f58	ubfx	w0, w8, #1, #1
0000000000541f5c	ret
```


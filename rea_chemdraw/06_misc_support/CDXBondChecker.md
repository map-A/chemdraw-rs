# 类反汇编规范：`CDXBondChecker`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXBondChecker::IsCrossLink() const` | 115 | Complex |
| `CDXBondChecker::IsHorizontal() const` | 25 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXBondChecker::IsCrossLink() const`

- **符号原名**：`__ZNK14CDXBondChecker11IsCrossLinkEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：115 行

```asm
00000000004ba928	sub	sp, sp, #0x60
00000000004ba92c	stp	x22, x21, [sp, #0x30]
00000000004ba930	stp	x20, x19, [sp, #0x40]
00000000004ba934	stp	x29, x30, [sp, #0x50]
00000000004ba938	add	x29, sp, #0x50
00000000004ba93c	ldr	x9, [x0]
00000000004ba940	ldr	x8, [x9, #0x160]
00000000004ba944	ldr	w10, [x8, #0x168]
00000000004ba948	cmp	w10, #0xc
00000000004ba94c	b.eq	0x4baa30
00000000004ba950	ldr	w11, [x9, #0x14c]
00000000004ba954	cmp	w11, #0x2
00000000004ba958	b.eq	0x4ba96c
00000000004ba95c	ldr	x9, [x9, #0x168]
00000000004ba960	ldr	w11, [x9, #0x168]
00000000004ba964	cmp	w11, #0xc
00000000004ba968	b.ne	0x4ba974
00000000004ba96c	mov	w0, #0x1
00000000004ba970	b	0x4ba984
00000000004ba974	cmp	w10, #0x9
00000000004ba978	ccmp	w11, #0x9, #0x4, ne
00000000004ba97c	b.ne	0x4ba998
00000000004ba980	mov	w0, #0x0
00000000004ba984	ldp	x29, x30, [sp, #0x50]
00000000004ba988	ldp	x20, x19, [sp, #0x40]
00000000004ba98c	ldp	x22, x21, [sp, #0x30]
00000000004ba990	add	sp, sp, #0x60
00000000004ba994	ret
00000000004ba998	ldr	w10, [x9, #0x13c]
00000000004ba99c	ldr	w11, [x8, #0x13c]
00000000004ba9a0	cmp	w10, #0x1
00000000004ba9a4	b.ne	0x4ba9c0
00000000004ba9a8	cmp	w11, #0x1
00000000004ba9ac	b.eq	0x4ba9c8
00000000004ba9b0	cmp	w11, #0x5
00000000004ba9b4	ccmp	w11, #0xe, #0x4, ne
00000000004ba9b8	b.eq	0x4ba9d4
00000000004ba9bc	b	0x4ba980
00000000004ba9c0	cmp	w11, #0x1
00000000004ba9c4	b.ne	0x4ba980
00000000004ba9c8	cmp	w10, #0xe
00000000004ba9cc	ccmp	w10, #0x5, #0x4, ne
00000000004ba9d0	b.ne	0x4ba980
00000000004ba9d4	ldr	w10, [x8, #0xf0]
00000000004ba9d8	ldp	w11, w12, [x8, #0x3c]
00000000004ba9dc	ldp	w13, w8, [x8, #0x34]
00000000004ba9e0	tst	w10, #0x2
00000000004ba9e4	csel	w8, w8, w12, eq
00000000004ba9e8	csel	w10, w13, w11, eq
00000000004ba9ec	ldr	w11, [x9, #0xf0]
00000000004ba9f0	ldp	w12, w13, [x9, #0x3c]
00000000004ba9f4	ldp	w14, w9, [x9, #0x34]
00000000004ba9f8	tst	w11, #0x2
00000000004ba9fc	csel	w9, w9, w13, eq
00000000004baa00	csel	w11, w14, w12, eq
00000000004baa04	subs	w8, w8, w9
00000000004baa08	cneg	w8, w8, mi
00000000004baa0c	subs	w9, w10, w11
00000000004baa10	cneg	w9, w9, mi
00000000004baa14	mov	w10, #0xcccd
00000000004baa18	movk	w10, #0xcccc, lsl #16
00000000004baa1c	umull	x8, w8, w10
00000000004baa20	lsr	x8, x8, #35
00000000004baa24	cmp	w9, w8
00000000004baa28	b.ls	0x4ba96c
00000000004baa2c	b	0x4ba980
00000000004baa30	mov	w0, #0x20
00000000004baa34	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000004baa38	mov	x19, x0
00000000004baa3c	adrp	x1, 1136 ; 0x92a000
00000000004baa40	add	x1, x1, #0xcac ; literal pool for: "m_bond.m_beginNode->m_externalConnectionType != kCDXExternalConnection_UnlinkedBranch"
00000000004baa44	add	x0, sp, #0x18
00000000004baa48	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004baa4c	adrp	x1, 1136 ; 0x92a000
00000000004baa50	add	x1, x1, #0xd02 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/CommonCS/LibCommon/Src/CDXBondChecker.cpp"
00000000004baa54	mov	x0, sp
00000000004baa58	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004baa5c	mov	w21, #0x1
00000000004baa60	add	x1, sp, #0x18
00000000004baa64	mov	x2, sp
00000000004baa68	mov	x0, x19
00000000004baa6c	mov	w3, #0x26
00000000004baa70	bl	__ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000004baa74	mov	w21, #0x0
00000000004baa78	adrp	x1, 1287 ; 0x9c1000
00000000004baa7c	add	x1, x1, #0x48
00000000004baa80	adrp	x2, -901 ; 0x135000
00000000004baa84	add	x2, x2, #0x1c0
00000000004baa88	mov	x0, x19
00000000004baa8c	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000004baa90	brk	#0x1
00000000004baa94	mov	x20, x0
00000000004baa98	ldrsb	w8, [sp, #0x17]
00000000004baa9c	tbz	w8, #0x1f, 0x4baaa8
00000000004baaa0	ldr	x0, [sp]
00000000004baaa4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004baaa8	ldrsb	w8, [sp, #0x2f]
00000000004baaac	tbz	w8, #0x1f, 0x4baac0
00000000004baab0	ldr	x0, [sp, #0x18]
00000000004baab4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004baab8	tbnz	w21, #0x0, 0x4baae4
00000000004baabc	b	0x4baaec
00000000004baac0	cbnz	w21, 0x4baae4
00000000004baac4	b	0x4baaec
00000000004baac8	mov	x20, x0
00000000004baacc	ldrsb	w8, [sp, #0x2f]
00000000004baad0	tbz	w8, #0x1f, 0x4baae4
00000000004baad4	ldr	x0, [sp, #0x18]
00000000004baad8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004baadc	b	0x4baae4
00000000004baae0	mov	x20, x0
00000000004baae4	mov	x0, x19
00000000004baae8	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000004baaec	mov	x0, x20
00000000004baaf0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXBondChecker::IsHorizontal() const`

- **符号原名**：`__ZNK14CDXBondChecker12IsHorizontalEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
00000000004baaf4	ldr	x8, [x0]
00000000004baaf8	ldp	x9, x8, [x8, #0x160]
00000000004baafc	ldr	w10, [x9, #0xf0]
00000000004bab00	ldp	w11, w12, [x9, #0x3c]
00000000004bab04	ldp	w13, w9, [x9, #0x34]
00000000004bab08	tst	w10, #0x2
00000000004bab0c	csel	w9, w9, w12, eq
00000000004bab10	csel	w10, w13, w11, eq
00000000004bab14	ldr	w11, [x8, #0xf0]
00000000004bab18	ldp	w12, w13, [x8, #0x3c]
00000000004bab1c	ldp	w14, w8, [x8, #0x34]
00000000004bab20	tst	w11, #0x2
00000000004bab24	csel	w8, w8, w13, eq
00000000004bab28	csel	w11, w14, w12, eq
00000000004bab2c	subs	w8, w9, w8
00000000004bab30	cneg	w8, w8, mi
00000000004bab34	subs	w9, w10, w11
00000000004bab38	cneg	w9, w9, mi
00000000004bab3c	mov	w10, #0xcccd
00000000004bab40	movk	w10, #0xcccc, lsl #16
00000000004bab44	umull	x9, w9, w10
00000000004bab48	lsr	x9, x9, #35
00000000004bab4c	cmp	w8, w9
00000000004bab50	cset	w0, lo
00000000004bab54	ret
```


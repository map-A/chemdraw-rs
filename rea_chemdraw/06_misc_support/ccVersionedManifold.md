# 类反汇编规范：`ccVersionedManifold`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccVersionedManifold::Delete()` | 45 | Complex |
| `ccVersionedManifold::BuildScreeningIfMissing(ccSearchOptions const&) const` | 84 | Complex |
| `ccVersionedManifold::BuildAbasIfMissing(bool, ccSearchOptions const&, csTimeout_Base*, bool) const` | 77 | Complex |
| `ccVersionedManifold::ccVersionedManifold()` | 26 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccVersionedManifold::BuildScreeningIfMissing(ccSearchOptions const&) const`

- **符号原名**：`__ZNK19ccVersionedManifold23BuildScreeningIfMissingERK15ccSearchOptions`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：84 行

```asm
0000000000278b10	stp	x24, x23, [sp, #-0x40]!
0000000000278b14	stp	x22, x21, [sp, #0x10]
0000000000278b18	stp	x20, x19, [sp, #0x20]
0000000000278b1c	stp	x29, x30, [sp, #0x30]
0000000000278b20	add	x29, sp, #0x30
0000000000278b24	mov	x19, x0
0000000000278b28	ldp	x24, x8, [x0]
0000000000278b2c	cmp	x24, x8
0000000000278b30	b.eq	0x278b98
0000000000278b34	mov	x20, x1
0000000000278b38	add	x21, x19, #0x18
0000000000278b3c	ldrb	w9, [x24, #0x50]
0000000000278b40	cbz	w9, 0x278b84
0000000000278b44	ldr	x8, [x24, #0x8]
0000000000278b48	cbnz	x8, 0x278c34
0000000000278b4c	ldr	x23, [x24]
0000000000278b50	mov	w0, #0x20
0000000000278b54	bl	0x889298 ; symbol stub for: __Znwm
0000000000278b58	mov	x22, x0
0000000000278b5c	mov	x1, x23
0000000000278b60	mov	w2, #0x1
0000000000278b64	mov	x3, x21
0000000000278b68	mov	x4, x20
0000000000278b6c	mov	w5, #0x0
0000000000278b70	mov	x6, #0x0
0000000000278b74	mov	x7, #0x0
0000000000278b78	bl	__ZN8ccScreenC1ERK20ccMoleculeOrReactionNS_9QueryFlagERK16ScreenParametersRK15ccSearchOptionsNS_11ScreenFlagsEP10ScreenStatP9csTimeout
0000000000278b7c	str	x22, [x24, #0x8]
0000000000278b80	ldr	x8, [x19, #0x8]
0000000000278b84	add	x24, x24, #0x58
0000000000278b88	cmp	x24, x8
0000000000278b8c	b.ne	0x278b3c
0000000000278b90	ldr	x24, [x19]
0000000000278b94	b	0x278b9c
0000000000278b98	mov	x8, x24
0000000000278b9c	sub	x9, x8, x24
0000000000278ba0	cmp	x9, #0x58
0000000000278ba4	b.ne	0x278bb4
0000000000278ba8	ldr	x8, [x24, #0x8]
0000000000278bac	str	x8, [x19, #0x68]
0000000000278bb0	b	0x278c34
0000000000278bb4	cmp	x24, x8
0000000000278bb8	b.eq	0x278c34
0000000000278bbc	mov	x20, #0x0
0000000000278bc0	mov	x21, #0x0
0000000000278bc4	mov	x23, #0x8ba3
0000000000278bc8	movk	x23, #0xba2e, lsl #16
0000000000278bcc	movk	x23, #0xa2e8, lsl #32
0000000000278bd0	movk	x23, #0x2e8b, lsl #48
0000000000278bd4	add	x8, x24, x20
0000000000278bd8	ldrb	w8, [x8, #0x50]
0000000000278bdc	cbz	w8, 0x278c14
0000000000278be0	ldr	x0, [x19, #0x68]
0000000000278be4	cbz	x0, 0x278bf8
0000000000278be8	add	x8, x24, x20
0000000000278bec	ldr	x1, [x8, #0x8]
0000000000278bf0	bl	__ZN8ccScreenaNERKS_
0000000000278bf4	b	0x278c14
0000000000278bf8	mov	w0, #0x20
0000000000278bfc	bl	0x889298 ; symbol stub for: __Znwm
0000000000278c00	mov	x22, x0
0000000000278c04	add	x8, x24, x20
0000000000278c08	ldr	x1, [x8, #0x8]
0000000000278c0c	bl	__ZN8ccScreenC1ERKS_
0000000000278c10	str	x22, [x19, #0x68]
0000000000278c14	add	x21, x21, #0x1
0000000000278c18	ldp	x24, x8, [x19]
0000000000278c1c	sub	x8, x8, x24
0000000000278c20	asr	x8, x8, #3
0000000000278c24	mul	x8, x8, x23
0000000000278c28	add	x20, x20, #0x58
0000000000278c2c	cmp	x8, x21
0000000000278c30	b.hi	0x278bd4
0000000000278c34	ldp	x29, x30, [sp, #0x30]
0000000000278c38	ldp	x20, x19, [sp, #0x20]
0000000000278c3c	ldp	x22, x21, [sp, #0x10]
0000000000278c40	ldp	x24, x23, [sp], #0x40
0000000000278c44	ret
0000000000278c48	b	0x278c4c
0000000000278c4c	mov	x19, x0
0000000000278c50	mov	x0, x22
0000000000278c54	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000278c58	mov	x0, x19
0000000000278c5c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccVersionedManifold::BuildAbasIfMissing(bool, ccSearchOptions const&, csTimeout_Base*, bool) const`

- **符号原名**：`__ZNK19ccVersionedManifold18BuildAbasIfMissingEbRK15ccSearchOptionsP14csTimeout_Baseb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：77 行

```asm
0000000000278c60	stp	x28, x27, [sp, #-0x60]!
0000000000278c64	stp	x26, x25, [sp, #0x10]
0000000000278c68	stp	x24, x23, [sp, #0x20]
0000000000278c6c	stp	x22, x21, [sp, #0x30]
0000000000278c70	stp	x20, x19, [sp, #0x40]
0000000000278c74	stp	x29, x30, [sp, #0x50]
0000000000278c78	add	x29, sp, #0x50
0000000000278c7c	mov	x19, x4
0000000000278c80	mov	x20, x3
0000000000278c84	mov	x21, x2
0000000000278c88	mov	x22, x1
0000000000278c8c	mov	x23, x0
0000000000278c90	ldr	x26, [x0]
0000000000278c94	cbz	w1, 0x278ca0
0000000000278c98	ldr	x8, [x26, #0x18]
0000000000278c9c	cbnz	x8, 0x278d60
0000000000278ca0	tbnz	w22, #0x0, 0x278cac
0000000000278ca4	ldr	x8, [x26, #0x10]
0000000000278ca8	cbnz	x8, 0x278d60
0000000000278cac	ldr	x8, [x23, #0x8]
0000000000278cb0	cmp	x8, x26
0000000000278cb4	b.eq	0x278d60
0000000000278cb8	mov	x27, #0x0
0000000000278cbc	mov	x28, #0x0
0000000000278cc0	ldr	x25, [x26, x27]
0000000000278cc4	mov	w0, #0x20
0000000000278cc8	bl	0x889298 ; symbol stub for: __Znwm
0000000000278ccc	mov	x24, x0
0000000000278cd0	cbz	w22, 0x278d00
0000000000278cd4	ldrh	w4, [x23, #0x1c]
0000000000278cd8	mov	x0, x24
0000000000278cdc	mov	x1, x25
0000000000278ce0	mov	w2, #0x1
0000000000278ce4	mov	x3, x21
0000000000278ce8	mov	x5, x20
0000000000278cec	mov	x6, x19
0000000000278cf0	bl	__ZN12ABASOnMolStgC1ERK20ccMoleculeOrReactionbRK15ccSearchOptionstP14csTimeout_Baseb
0000000000278cf4	add	x8, x26, x27
0000000000278cf8	add	x8, x8, #0x18
0000000000278cfc	b	0x278d2c
0000000000278d00	mov	x0, x24
0000000000278d04	mov	x1, x25
0000000000278d08	mov	w2, #0x1
0000000000278d0c	mov	x3, x21
0000000000278d10	mov	x4, x20
0000000000278d14	mov	x5, x19
0000000000278d18	mov	w6, #0x0
0000000000278d1c	bl	__ZN4ABASC1ERK20ccMoleculeOrReactionbRK15ccSearchOptionsP14csTimeout_Basebt
0000000000278d20	mov	w8, #0x58
0000000000278d24	madd	x8, x28, x8, x26
0000000000278d28	add	x8, x8, #0x10
0000000000278d2c	str	x24, [x8]
0000000000278d30	add	x28, x28, #0x1
0000000000278d34	ldp	x26, x8, [x23]
0000000000278d38	sub	x8, x8, x26
0000000000278d3c	asr	x8, x8, #3
0000000000278d40	mov	x9, #0x8ba3
0000000000278d44	movk	x9, #0xba2e, lsl #16
0000000000278d48	movk	x9, #0xa2e8, lsl #32
0000000000278d4c	movk	x9, #0x2e8b, lsl #48
0000000000278d50	mul	x8, x8, x9
0000000000278d54	add	x27, x27, #0x58
0000000000278d58	cmp	x8, x28
0000000000278d5c	b.hi	0x278cc0
0000000000278d60	ldp	x29, x30, [sp, #0x50]
0000000000278d64	ldp	x20, x19, [sp, #0x40]
0000000000278d68	ldp	x22, x21, [sp, #0x30]
0000000000278d6c	ldp	x24, x23, [sp, #0x20]
0000000000278d70	ldp	x26, x25, [sp, #0x10]
0000000000278d74	ldp	x28, x27, [sp], #0x60
0000000000278d78	ret
0000000000278d7c	b	0x278d80
0000000000278d80	mov	x19, x0
0000000000278d84	mov	x0, x24
0000000000278d88	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000278d8c	mov	x0, x19
0000000000278d90	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccVersionedManifold::Delete()`

- **符号原名**：`__ZN19ccVersionedManifold6DeleteEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：45 行

```asm
0000000000278a5c	stp	x22, x21, [sp, #-0x30]!
0000000000278a60	stp	x20, x19, [sp, #0x10]
0000000000278a64	stp	x29, x30, [sp, #0x20]
0000000000278a68	add	x29, sp, #0x20
0000000000278a6c	mov	x19, x0
0000000000278a70	ldp	x1, x8, [x0]
0000000000278a74	sub	x9, x8, x1
0000000000278a78	asr	x9, x9, #3
0000000000278a7c	mov	x10, #0x8ba3
0000000000278a80	movk	x10, #0xba2e, lsl #16
0000000000278a84	movk	x10, #0xa2e8, lsl #32
0000000000278a88	movk	x10, #0x2e8b, lsl #48
0000000000278a8c	mul	x9, x9, x10
0000000000278a90	cmp	x9, #0x2
0000000000278a94	b.lo	0x278ab0
0000000000278a98	ldr	x0, [x19, #0x68]
0000000000278a9c	cbz	x0, 0x278ab0
0000000000278aa0	ldr	x8, [x0]
0000000000278aa4	ldr	x8, [x8, #0x8]
0000000000278aa8	blr	x8
0000000000278aac	ldp	x1, x8, [x19]
0000000000278ab0	str	xzr, [x19, #0x68]
0000000000278ab4	cmp	x8, x1
0000000000278ab8	b.eq	0x278afc
0000000000278abc	mov	x20, #0x0
0000000000278ac0	mov	x21, #0x0
0000000000278ac4	mov	x22, #0x8ba3
0000000000278ac8	movk	x22, #0xba2e, lsl #16
0000000000278acc	movk	x22, #0xa2e8, lsl #32
0000000000278ad0	movk	x22, #0x2e8b, lsl #48
0000000000278ad4	add	x0, x1, x20
0000000000278ad8	bl	__ZN20ccOneQueryInManifold6DeleteEv
0000000000278adc	add	x21, x21, #0x1
0000000000278ae0	ldp	x1, x8, [x19]
0000000000278ae4	sub	x8, x8, x1
0000000000278ae8	asr	x8, x8, #3
0000000000278aec	mul	x8, x8, x22
0000000000278af0	add	x20, x20, #0x58
0000000000278af4	cmp	x8, x21
0000000000278af8	b.hi	0x278ad4
0000000000278afc	mov	x0, x19
0000000000278b00	ldp	x29, x30, [sp, #0x20]
0000000000278b04	ldp	x20, x19, [sp, #0x10]
0000000000278b08	ldp	x22, x21, [sp], #0x30
0000000000278b0c	b	__ZNSt3__16vectorI20ccOneQueryInManifoldNS_9allocatorIS1_EEE22__base_destruct_at_endB8ue170006EPS1_
```

### `ccVersionedManifold::ccVersionedManifold()`

- **符号原名**：`__ZN19ccVersionedManifoldC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：26 行

```asm
000000000027c844	sub	sp, sp, #0x30
000000000027c848	stp	x20, x19, [sp, #0x10]
000000000027c84c	stp	x29, x30, [sp, #0x20]
000000000027c850	add	x29, sp, #0x20
000000000027c854	mov	x19, x0
000000000027c858	stp	xzr, xzr, [x0]
000000000027c85c	str	xzr, [x0, #0x10]
000000000027c860	add	x0, x0, #0x18
000000000027c864	mov	w1, #0x2
000000000027c868	mov	w2, #0x0
000000000027c86c	mov	w3, #0x0
000000000027c870	mov	w4, #-0x1
000000000027c874	mov	w5, #0x0
000000000027c878	bl	__ZN16ScreenParametersC1E11mstFileTypetiij
000000000027c87c	str	xzr, [x19, #0x68]
000000000027c880	mov	x0, x19
000000000027c884	ldp	x29, x30, [sp, #0x20]
000000000027c888	ldp	x20, x19, [sp, #0x10]
000000000027c88c	add	sp, sp, #0x30
000000000027c890	ret
000000000027c894	mov	x20, x0
000000000027c898	str	x19, [sp, #0x8]
000000000027c89c	add	x0, sp, #0x8
000000000027c8a0	bl	__ZNSt3__16vectorI20ccOneQueryInManifoldNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000027c8a4	mov	x0, x20
000000000027c8a8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```


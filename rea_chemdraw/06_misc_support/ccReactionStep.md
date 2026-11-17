# 类反汇编规范：`ccReactionStep`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccReactionStep::SetReactants(ccReactionUnit*, bool)` | 20 | Medium |
| `ccReactionStep::SetMoleculesAboveArrow(ccReactionUnit*, bool)` | 20 | Medium |
| `ccReactionStep::SetMoleculesBelowArrow(ccReactionUnit*, bool)` | 20 | Medium |
| `ccReactionStep::SetProducts(ccReactionUnit*, bool)` | 20 | Medium |
| `ccReactionStep::IsReactant(ccMolecule const*) const` | 37 | Complex |
| `ccReactionStep::ccReactionStep(ccReactionStep const&, std::__1::vector<ccMolecule*, std::__1::allocator<ccMolecule*>>&, std::__1::vector<ccMolecule*, std::__1::allocator<ccMolecule*>>&)` | 1 | Trivial/Inline |
| `ccReactionStep::ccReactionStep(ccReactionStep const&, std::__1::vector<ccMolecule*, std::__1::allocator<ccMolecule*>>&, std::__1::vector<ccMolecule*, std::__1::allocator<ccMolecule*>>&)` | 67 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccReactionStep::ccReactionStep(ccReactionStep const&, std::__1::vector<ccMolecule*, std::__1::allocator<ccMolecule*>>&, std::__1::vector<ccMolecule*, std::__1::allocator<ccMolecule*>>&)`

- **符号原名**：`__ZN14ccReactionStepC2ERKS_RNSt3__16vectorIP10ccMoleculeNS2_9allocatorIS5_EEEES9_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：67 行

```asm
00000000002c4ac8	stp	x24, x23, [sp, #-0x40]!
00000000002c4acc	stp	x22, x21, [sp, #0x10]
00000000002c4ad0	stp	x20, x19, [sp, #0x20]
00000000002c4ad4	stp	x29, x30, [sp, #0x30]
00000000002c4ad8	add	x29, sp, #0x30
00000000002c4adc	mov	x20, x3
00000000002c4ae0	mov	x21, x2
00000000002c4ae4	mov	x22, x1
00000000002c4ae8	mov	x19, x0
00000000002c4aec	movi.2d	v0, #0000000000000000
00000000002c4af0	stp	q0, q0, [x0]
00000000002c4af4	ldrh	w8, [x1, #0x20]
00000000002c4af8	strh	w8, [x0, #0x20]
00000000002c4afc	ldr	x24, [x1]
00000000002c4b00	cbz	x24, 0x2c4b24
00000000002c4b04	mov	w0, #0x18
00000000002c4b08	bl	0x889298 ; symbol stub for: __Znwm
00000000002c4b0c	mov	x23, x0
00000000002c4b10	mov	x1, x24
00000000002c4b14	mov	x2, x21
00000000002c4b18	mov	x3, x20
00000000002c4b1c	bl	__ZN14ccReactionUnitC2ERKS_RNSt3__16vectorIP10ccMoleculeNS2_9allocatorIS5_EEEES9_
00000000002c4b20	str	x23, [x19]
00000000002c4b24	ldr	x24, [x22, #0x8]
00000000002c4b28	cbz	x24, 0x2c4b4c
00000000002c4b2c	mov	w0, #0x18
00000000002c4b30	bl	0x889298 ; symbol stub for: __Znwm
00000000002c4b34	mov	x23, x0
00000000002c4b38	mov	x1, x24
00000000002c4b3c	mov	x2, x21
00000000002c4b40	mov	x3, x20
00000000002c4b44	bl	__ZN14ccReactionUnitC2ERKS_RNSt3__16vectorIP10ccMoleculeNS2_9allocatorIS5_EEEES9_
00000000002c4b48	str	x23, [x19, #0x8]
00000000002c4b4c	ldr	x24, [x22, #0x10]
00000000002c4b50	cbz	x24, 0x2c4b74
00000000002c4b54	mov	w0, #0x18
00000000002c4b58	bl	0x889298 ; symbol stub for: __Znwm
00000000002c4b5c	mov	x23, x0
00000000002c4b60	mov	x1, x24
00000000002c4b64	mov	x2, x21
00000000002c4b68	mov	x3, x20
00000000002c4b6c	bl	__ZN14ccReactionUnitC2ERKS_RNSt3__16vectorIP10ccMoleculeNS2_9allocatorIS5_EEEES9_
00000000002c4b70	str	x23, [x19, #0x10]
00000000002c4b74	ldr	x22, [x22, #0x18]
00000000002c4b78	cbz	x22, 0x2c4b9c
00000000002c4b7c	mov	w0, #0x18
00000000002c4b80	bl	0x889298 ; symbol stub for: __Znwm
00000000002c4b84	mov	x23, x0
00000000002c4b88	mov	x1, x22
00000000002c4b8c	mov	x2, x21
00000000002c4b90	mov	x3, x20
00000000002c4b94	bl	__ZN14ccReactionUnitC2ERKS_RNSt3__16vectorIP10ccMoleculeNS2_9allocatorIS5_EEEES9_
00000000002c4b98	str	x23, [x19, #0x18]
00000000002c4b9c	mov	x0, x19
00000000002c4ba0	ldp	x29, x30, [sp, #0x30]
00000000002c4ba4	ldp	x20, x19, [sp, #0x20]
00000000002c4ba8	ldp	x22, x21, [sp, #0x10]
00000000002c4bac	ldp	x24, x23, [sp], #0x40
00000000002c4bb0	ret
00000000002c4bb4	b	0x2c4bc0
00000000002c4bb8	b	0x2c4bc0
00000000002c4bbc	b	0x2c4bc0
00000000002c4bc0	mov	x19, x0
00000000002c4bc4	mov	x0, x23
00000000002c4bc8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002c4bcc	mov	x0, x19
00000000002c4bd0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccReactionStep::IsReactant(ccMolecule const*) const`

- **符号原名**：`__ZNK14ccReactionStep10IsReactantEPK10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：37 行

```asm
00000000000335cc	ldr	x9, [x0]
00000000000335d0	cbz	x9, 0x335f4
00000000000335d4	ldp	x8, x9, [x9]
00000000000335d8	cmp	x8, x9
00000000000335dc	b.eq	0x335f4
00000000000335e0	ldr	x10, [x8]
00000000000335e4	cmp	x10, x1
00000000000335e8	b.eq	0x33658
00000000000335ec	add	x8, x8, #0x8
00000000000335f0	b	0x335d8
00000000000335f4	ldr	x9, [x0, #0x8]
00000000000335f8	cbz	x9, 0x3361c
00000000000335fc	ldp	x8, x9, [x9]
0000000000033600	cmp	x8, x9
0000000000033604	b.eq	0x3361c
0000000000033608	ldr	x10, [x8]
000000000003360c	cmp	x10, x1
0000000000033610	b.eq	0x33658
0000000000033614	add	x8, x8, #0x8
0000000000033618	b	0x33600
000000000003361c	ldr	x8, [x0, #0x10]
0000000000033620	cbz	x8, 0x33650
0000000000033624	ldp	x9, x8, [x8]
0000000000033628	cmp	x9, x8
000000000003362c	b.eq	0x33650
0000000000033630	add	x9, x9, #0x8
0000000000033634	ldur	x10, [x9, #-0x8]
0000000000033638	cmp	x10, x1
000000000003363c	cset	w0, eq
0000000000033640	ccmp	x9, x8, #0x4, ne
0000000000033644	add	x9, x9, #0x8
0000000000033648	b.ne	0x33634
000000000003364c	ret
0000000000033650	mov	w0, #0x0
0000000000033654	ret
0000000000033658	mov	w0, #0x1
000000000003365c	ret
```

### `ccReactionStep::SetReactants(ccReactionUnit*, bool)`

- **符号原名**：`__ZN14ccReactionStep12SetReactantsEP14ccReactionUnitb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
0000000000031e60	stp	x22, x21, [sp, #-0x30]!
0000000000031e64	stp	x20, x19, [sp, #0x10]
0000000000031e68	stp	x29, x30, [sp, #0x20]
0000000000031e6c	add	x29, sp, #0x20
0000000000031e70	mov	x19, x1
0000000000031e74	mov	x20, x0
0000000000031e78	cbz	w2, 0x31e9c
0000000000031e7c	ldr	x21, [x20]
0000000000031e80	cbz	x21, 0x31e9c
0000000000031e84	ldr	x0, [x21]
0000000000031e88	cbz	x0, 0x31e94
0000000000031e8c	str	x0, [x21, #0x8]
0000000000031e90	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000031e94	mov	x0, x21
0000000000031e98	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000031e9c	str	x19, [x20]
0000000000031ea0	ldp	x29, x30, [sp, #0x20]
0000000000031ea4	ldp	x20, x19, [sp, #0x10]
0000000000031ea8	ldp	x22, x21, [sp], #0x30
0000000000031eac	ret
```

### `ccReactionStep::SetMoleculesAboveArrow(ccReactionUnit*, bool)`

- **符号原名**：`__ZN14ccReactionStep22SetMoleculesAboveArrowEP14ccReactionUnitb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
0000000000031eb0	stp	x22, x21, [sp, #-0x30]!
0000000000031eb4	stp	x20, x19, [sp, #0x10]
0000000000031eb8	stp	x29, x30, [sp, #0x20]
0000000000031ebc	add	x29, sp, #0x20
0000000000031ec0	mov	x19, x1
0000000000031ec4	mov	x20, x0
0000000000031ec8	cbz	w2, 0x31eec
0000000000031ecc	ldr	x21, [x20, #0x8]
0000000000031ed0	cbz	x21, 0x31eec
0000000000031ed4	ldr	x0, [x21]
0000000000031ed8	cbz	x0, 0x31ee4
0000000000031edc	str	x0, [x21, #0x8]
0000000000031ee0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000031ee4	mov	x0, x21
0000000000031ee8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000031eec	str	x19, [x20, #0x8]
0000000000031ef0	ldp	x29, x30, [sp, #0x20]
0000000000031ef4	ldp	x20, x19, [sp, #0x10]
0000000000031ef8	ldp	x22, x21, [sp], #0x30
0000000000031efc	ret
```

### `ccReactionStep::SetMoleculesBelowArrow(ccReactionUnit*, bool)`

- **符号原名**：`__ZN14ccReactionStep22SetMoleculesBelowArrowEP14ccReactionUnitb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
0000000000031f00	stp	x22, x21, [sp, #-0x30]!
0000000000031f04	stp	x20, x19, [sp, #0x10]
0000000000031f08	stp	x29, x30, [sp, #0x20]
0000000000031f0c	add	x29, sp, #0x20
0000000000031f10	mov	x19, x1
0000000000031f14	mov	x20, x0
0000000000031f18	cbz	w2, 0x31f3c
0000000000031f1c	ldr	x21, [x20, #0x10]
0000000000031f20	cbz	x21, 0x31f3c
0000000000031f24	ldr	x0, [x21]
0000000000031f28	cbz	x0, 0x31f34
0000000000031f2c	str	x0, [x21, #0x8]
0000000000031f30	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000031f34	mov	x0, x21
0000000000031f38	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000031f3c	str	x19, [x20, #0x10]
0000000000031f40	ldp	x29, x30, [sp, #0x20]
0000000000031f44	ldp	x20, x19, [sp, #0x10]
0000000000031f48	ldp	x22, x21, [sp], #0x30
0000000000031f4c	ret
```

### `ccReactionStep::SetProducts(ccReactionUnit*, bool)`

- **符号原名**：`__ZN14ccReactionStep11SetProductsEP14ccReactionUnitb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
0000000000031f50	stp	x22, x21, [sp, #-0x30]!
0000000000031f54	stp	x20, x19, [sp, #0x10]
0000000000031f58	stp	x29, x30, [sp, #0x20]
0000000000031f5c	add	x29, sp, #0x20
0000000000031f60	mov	x19, x1
0000000000031f64	mov	x20, x0
0000000000031f68	cbz	w2, 0x31f8c
0000000000031f6c	ldr	x21, [x20, #0x18]
0000000000031f70	cbz	x21, 0x31f8c
0000000000031f74	ldr	x0, [x21]
0000000000031f78	cbz	x0, 0x31f84
0000000000031f7c	str	x0, [x21, #0x8]
0000000000031f80	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000031f84	mov	x0, x21
0000000000031f88	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000031f8c	str	x19, [x20, #0x18]
0000000000031f90	ldp	x29, x30, [sp, #0x20]
0000000000031f94	ldp	x20, x19, [sp, #0x10]
0000000000031f98	ldp	x22, x21, [sp], #0x30
0000000000031f9c	ret
```


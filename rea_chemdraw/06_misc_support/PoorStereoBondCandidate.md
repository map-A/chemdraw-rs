# 类反汇编规范：`PoorStereoBondCandidate`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `PoorStereoBondCandidate::operator()(int) const` | 61 | Complex |
| `PoorStereoBondCandidate::PoorStereoBondCandidate(int, ccMolecule const&, ccPercep const&, ccSet const&, ccSet const&, ccSet const&, ccSet const&)` | 116 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `PoorStereoBondCandidate::PoorStereoBondCandidate(int, ccMolecule const&, ccPercep const&, ccSet const&, ccSet const&, ccSet const&, ccSet const&)`

- **符号原名**：`__ZN23PoorStereoBondCandidateC2EiRK10ccMoleculeRK8ccPercepRK5ccSetS8_S8_S8_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：116 行

```asm
00000000004aeab0	sub	sp, sp, #0x80
00000000004aeab4	stp	x28, x27, [sp, #0x20]
00000000004aeab8	stp	x26, x25, [sp, #0x30]
00000000004aeabc	stp	x24, x23, [sp, #0x40]
00000000004aeac0	stp	x22, x21, [sp, #0x50]
00000000004aeac4	stp	x20, x19, [sp, #0x60]
00000000004aeac8	stp	x29, x30, [sp, #0x70]
00000000004aeacc	add	x29, sp, #0x70
00000000004aead0	mov	x22, x2
00000000004aead4	mov	x21, x1
00000000004aead8	mov	x20, x0
00000000004aeadc	stp	x2, x3, [x0]
00000000004aeae0	stp	x4, x5, [x0, #0x10]
00000000004aeae4	stp	x6, x7, [x0, #0x20]
00000000004aeae8	str	w1, [x0, #0x30]
00000000004aeaec	strb	wzr, [x0, #0x34]
00000000004aeaf0	mov	x24, x0
00000000004aeaf4	str	xzr, [x24, #0x40]!
00000000004aeaf8	mov	x19, x0
00000000004aeafc	str	x24, [x19, #0x38]!
00000000004aeb00	str	xzr, [x0, #0x48]
00000000004aeb04	mov	x0, x2
00000000004aeb08	bl	__ZNK10ccMolecule18GetGraphicalStereoEv
00000000004aeb0c	tbnz	w21, #0x1f, 0x4aeb2c
00000000004aeb10	mov	w8, w21
00000000004aeb14	ldp	x9, x10, [x0, #0x8]
00000000004aeb18	sub	x10, x10, x9
00000000004aeb1c	cmp	x8, x10, asr #2
00000000004aeb20	b.hs	0x4aeb2c
00000000004aeb24	ldr	w2, [x9, x8, lsl #2]
00000000004aeb28	b	0x4aeb30
00000000004aeb2c	mov	w2, #0x4
00000000004aeb30	mov	x0, x22
00000000004aeb34	mov	x1, x21
00000000004aeb38	bl	__Z18GetTetModelForAtomRK10ccMoleculei12ccStereoCode
00000000004aeb3c	mov	x21, x0
00000000004aeb40	mov	x25, #0x0
00000000004aeb44	add	x26, sp, #0xc
00000000004aeb48	adrp	x22, 1270 ; 0x9a4000
00000000004aeb4c	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004aeb50	mov	w27, #0x1
00000000004aeb54	add	x8, x21, x25
00000000004aeb58	ldr	w23, [x8, #0x8]
00000000004aeb5c	ldr	w8, [x8, #0x48]
00000000004aeb60	str	w8, [sp, #0xc]
00000000004aeb64	cmn	w23, #0x1
00000000004aeb68	ccmn	w8, #0x1, #0x4, ne
00000000004aeb6c	b.eq	0x4aec10
00000000004aeb70	str	x26, [sp, #0x18]
00000000004aeb74	add	x1, sp, #0xc
00000000004aeb78	add	x3, sp, #0x18
00000000004aeb7c	add	x4, sp, #0x10
00000000004aeb80	mov	x0, x19
00000000004aeb84	mov	x2, x22
00000000004aeb88	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000004aeb8c	str	w23, [x0, #0x20]
00000000004aeb90	ldrb	w8, [x20, #0x34]
00000000004aeb94	cbnz	w8, 0x4aec10
00000000004aeb98	ldr	x0, [x20, #0x10]
00000000004aeb9c	mov	x1, x23
00000000004aeba0	bl	__ZNK5ccSet5IsMemEi
00000000004aeba4	tbnz	w0, #0x0, 0x4aec10
00000000004aeba8	ldr	x0, [x20, #0x18]
00000000004aebac	mov	x1, x23
00000000004aebb0	bl	__ZNK5ccSet5IsMemEi
00000000004aebb4	tbnz	w0, #0x0, 0x4aec10
00000000004aebb8	ldr	x0, [x20, #0x20]
00000000004aebbc	mov	x1, x23
00000000004aebc0	bl	__ZNK5ccSet5IsMemEi
00000000004aebc4	tbnz	w0, #0x0, 0x4aec10
00000000004aebc8	ldr	x0, [x20, #0x28]
00000000004aebcc	ldr	w1, [sp, #0xc]
00000000004aebd0	bl	__ZNK5ccSet5IsMemEi
00000000004aebd4	tbnz	w0, #0x0, 0x4aec10
00000000004aebd8	ldr	x0, [x20]
00000000004aebdc	ldr	w1, [sp, #0xc]
00000000004aebe0	ldr	x8, [x0]
00000000004aebe4	ldr	x8, [x8, #0x1a8]
00000000004aebe8	blr	x8
00000000004aebec	ldr	w8, [x0, #0x1c]
00000000004aebf0	cmp	w8, #0x1
00000000004aebf4	b.ne	0x4aec10
00000000004aebf8	ldr	x8, [x20, #0x8]
00000000004aebfc	add	x0, x8, #0xc30
00000000004aec00	ldr	w1, [sp, #0xc]
00000000004aec04	bl	__ZNK5ccSet5IsMemEi
00000000004aec08	tbnz	w0, #0x0, 0x4aec10
00000000004aec0c	strb	w27, [x20, #0x34]
00000000004aec10	add	x25, x25, #0x4
00000000004aec14	cmp	x25, #0x10
00000000004aec18	b.ne	0x4aeb54
00000000004aec1c	ldr	x8, [x21]
00000000004aec20	ldr	x8, [x8, #0x8]
00000000004aec24	mov	x0, x21
00000000004aec28	blr	x8
00000000004aec2c	mov	x0, x20
00000000004aec30	ldp	x29, x30, [sp, #0x70]
00000000004aec34	ldp	x20, x19, [sp, #0x60]
00000000004aec38	ldp	x22, x21, [sp, #0x50]
00000000004aec3c	ldp	x24, x23, [sp, #0x40]
00000000004aec40	ldp	x26, x25, [sp, #0x30]
00000000004aec44	ldp	x28, x27, [sp, #0x20]
00000000004aec48	add	sp, sp, #0x80
00000000004aec4c	ret
00000000004aec50	mov	x20, x0
00000000004aec54	b	0x4aec6c
00000000004aec58	mov	x20, x0
00000000004aec5c	ldr	x8, [x21]
00000000004aec60	ldr	x8, [x8, #0x8]
00000000004aec64	mov	x0, x21
00000000004aec68	blr	x8
00000000004aec6c	ldr	x1, [x24]
00000000004aec70	mov	x0, x19
00000000004aec74	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004aec78	mov	x0, x20
00000000004aec7c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `PoorStereoBondCandidate::operator()(int) const`

- **符号原名**：`__ZNK23PoorStereoBondCandidateclEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：61 行

```asm
00000000004ae37c	stp	x22, x21, [sp, #-0x30]!
00000000004ae380	stp	x20, x19, [sp, #0x10]
00000000004ae384	stp	x29, x30, [sp, #0x20]
00000000004ae388	add	x29, sp, #0x20
00000000004ae38c	mov	x9, x0
00000000004ae390	ldr	x10, [x9, #0x40]!
00000000004ae394	cbz	x10, 0x4ae45c
00000000004ae398	mov	x19, x1
00000000004ae39c	mov	x20, x0
00000000004ae3a0	mov	x8, x9
00000000004ae3a4	ldr	w11, [x10, #0x1c]
00000000004ae3a8	add	x12, x10, #0x8
00000000004ae3ac	cmp	w11, w19
00000000004ae3b0	csel	x11, x12, x10, lt
00000000004ae3b4	csel	x8, x8, x10, lt
00000000004ae3b8	ldr	x10, [x11]
00000000004ae3bc	cbnz	x10, 0x4ae3a4
00000000004ae3c0	cmp	x8, x9
00000000004ae3c4	b.eq	0x4ae45c
00000000004ae3c8	ldr	w9, [x8, #0x1c]
00000000004ae3cc	cmp	w9, w19
00000000004ae3d0	b.gt	0x4ae45c
00000000004ae3d4	ldrb	w9, [x20, #0x34]
00000000004ae3d8	cbz	w9, 0x4ae410
00000000004ae3dc	ldr	w21, [x8, #0x20]
00000000004ae3e0	ldr	x0, [x20, #0x10]
00000000004ae3e4	mov	x1, x21
00000000004ae3e8	bl	__ZNK5ccSet5IsMemEi
00000000004ae3ec	tbnz	w0, #0x0, 0x4ae45c
00000000004ae3f0	ldr	x0, [x20, #0x18]
00000000004ae3f4	mov	x1, x21
00000000004ae3f8	bl	__ZNK5ccSet5IsMemEi
00000000004ae3fc	tbnz	w0, #0x0, 0x4ae45c
00000000004ae400	ldr	x0, [x20, #0x20]
00000000004ae404	mov	x1, x21
00000000004ae408	bl	__ZNK5ccSet5IsMemEi
00000000004ae40c	tbnz	w0, #0x0, 0x4ae45c
00000000004ae410	ldr	x0, [x20, #0x28]
00000000004ae414	mov	x1, x19
00000000004ae418	bl	__ZNK5ccSet5IsMemEi
00000000004ae41c	tbnz	w0, #0x0, 0x4ae45c
00000000004ae420	ldr	x0, [x20]
00000000004ae424	ldr	x8, [x0]
00000000004ae428	ldr	x8, [x8, #0x1a8]
00000000004ae42c	mov	x1, x19
00000000004ae430	blr	x8
00000000004ae434	ldr	w8, [x0, #0x1c]
00000000004ae438	cmp	w8, #0x1
00000000004ae43c	b.ne	0x4ae45c
00000000004ae440	ldr	x8, [x20, #0x8]
00000000004ae444	add	x0, x8, #0xc30
00000000004ae448	mov	x1, x19
00000000004ae44c	ldp	x29, x30, [sp, #0x20]
00000000004ae450	ldp	x20, x19, [sp, #0x10]
00000000004ae454	ldp	x22, x21, [sp], #0x30
00000000004ae458	b	__ZNK5ccSet5IsMemEi
00000000004ae45c	mov	w0, #0x1
00000000004ae460	ldp	x29, x30, [sp, #0x20]
00000000004ae464	ldp	x20, x19, [sp, #0x10]
00000000004ae468	ldp	x22, x21, [sp], #0x30
00000000004ae46c	ret
```


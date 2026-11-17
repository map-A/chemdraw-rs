# 类反汇编规范：`SNParentHydrideMonocycle`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：9

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNParentHydrideMonocycle::SNParentHydrideMonocycle(SNNamedObject const*, ccSet const&, molecularBaseType)` | 8 | Medium |
| `SNParentHydrideMonocycle::SNParentHydrideMonocycle(SNNamedObject const*, ccSet const&, molecularBaseType)` | 8 | Medium |
| `SNParentHydrideMonocycle::SNParentHydrideMonocycle(SNNamedObject const*, std::__1::vector<std::__1::vector<int, std::__1::allocator<int>>, std::__1::allocator<std::__1::vector<int, std::__1::allocator<int>>>> const&, molecularBaseType)` | 8 | Medium |
| `SNParentHydrideMonocycle::SNParentHydrideMonocycle(SNNamedObject const*, std::__1::vector<std::__1::vector<int, std::__1::allocator<int>>, std::__1::allocator<std::__1::vector<int, std::__1::allocator<int>>>> const&, molecularBaseType)` | 8 | Medium |
| `SNParentHydrideMonocycle::GetBaseRingSet(SNHydrideNumberingChoice const*) const` | 39 | Complex |
| `SNParentHydrideMonocycle::UseIndicatedHydrogen() const` | 37 | Complex |
| `SNParentHydrideMonocycle::GetPossibleChains() const` | 906 | Complex |
| `SNParentHydrideMonocycle::~SNParentHydrideMonocycle()` | 1 | Trivial/Inline |
| `SNParentHydrideMonocycle::~SNParentHydrideMonocycle()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNParentHydrideMonocycle::GetPossibleChains() const`

- **符号原名**：`__ZNK24SNParentHydrideMonocycle17GetPossibleChainsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：906 行

```asm
0000000000149ba4	stp	x28, x27, [sp, #-0x60]!
0000000000149ba8	stp	x26, x25, [sp, #0x10]
0000000000149bac	stp	x24, x23, [sp, #0x20]
0000000000149bb0	stp	x22, x21, [sp, #0x30]
0000000000149bb4	stp	x20, x19, [sp, #0x40]
0000000000149bb8	stp	x29, x30, [sp, #0x50]
0000000000149bbc	add	x29, sp, #0x50
0000000000149bc0	sub	sp, sp, #0x2a0
0000000000149bc4	mov	x19, x0
0000000000149bc8	ldr	x8, [x0]
0000000000149bcc	ldr	x8, [x8, #0xc8]
0000000000149bd0	blr	x8
0000000000149bd4	cbz	w0, 0x149c14
0000000000149bd8	ldr	x8, [x19]
0000000000149bdc	ldr	x8, [x8, #0xc0]
0000000000149be0	mov	x0, x19
0000000000149be4	blr	x8
0000000000149be8	cmp	w0, #0x2
0000000000149bec	b.lt	0x149c14
0000000000149bf0	mov	x0, x19
0000000000149bf4	add	sp, sp, #0x2a0
0000000000149bf8	ldp	x29, x30, [sp, #0x50]
0000000000149bfc	ldp	x20, x19, [sp, #0x40]
0000000000149c00	ldp	x22, x21, [sp, #0x30]
0000000000149c04	ldp	x24, x23, [sp, #0x20]
0000000000149c08	ldp	x26, x25, [sp, #0x10]
0000000000149c0c	ldp	x28, x27, [sp], #0x60
0000000000149c10	b	__ZNK19SNParentHydrideRing29GetPossibleRingAssemblyChainsEv
0000000000149c14	str	x19, [sp, #0x8]
0000000000149c18	sub	x0, x29, #0xb0
0000000000149c1c	mov	w1, #-0x1
0000000000149c20	bl	__ZN5ccSetC1Ei
0000000000149c24	add	x0, sp, #0x1e8
0000000000149c28	mov	w1, #-0x1
0000000000149c2c	bl	__ZN5ccSetC1Ei
0000000000149c30	ldr	x9, [sp, #0x8]
0000000000149c34	ldr	x20, [x9, #0x518]
0000000000149c38	ldr	w8, [x9, #0x408]
0000000000149c3c	cmn	w8, #0x1
0000000000149c40	b.eq	0x14a2c0
0000000000149c44	ldr	x8, [x9]
0000000000149c48	ldr	x8, [x8, #0xc8]
0000000000149c4c	mov	x0, x9
0000000000149c50	blr	x8
0000000000149c54	ldr	x9, [sp, #0x8]
0000000000149c58	cbz	w0, 0x149cd4
0000000000149c5c	ldr	x8, [x9]
0000000000149c60	ldr	x8, [x8, #0xc8]
0000000000149c64	mov	x0, x9
0000000000149c68	blr	x8
0000000000149c6c	ldr	x9, [sp, #0x8]
0000000000149c70	cbz	w0, 0x14a2c0
0000000000149c74	ldr	w0, [x9, #0x464]
0000000000149c78	tbz	w0, #0x1f, 0x149c90
0000000000149c7c	ldr	x8, [sp, #0x8]
0000000000149c80	add	x0, x8, #0x410
0000000000149c84	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000149c88	ldr	x8, [sp, #0x8]
0000000000149c8c	str	w0, [x8, #0x464]
0000000000149c90	cmp	w0, #0xb
0000000000149c94	ldr	x9, [sp, #0x8]
0000000000149c98	b.lt	0x149cd4
0000000000149c9c	mov	x0, x20
0000000000149ca0	mov	w1, #0x0
0000000000149ca4	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
0000000000149ca8	add	x0, x0, #0x318
0000000000149cac	ldr	x8, [sp, #0x8]
0000000000149cb0	add	x1, x8, #0x308
0000000000149cb4	add	x8, sp, #0x190
0000000000149cb8	bl	__ZNK5ccSetanERKS_
0000000000149cbc	ldr	w19, [sp, #0x1e0]
0000000000149cc0	add	x0, sp, #0x190
0000000000149cc4	bl	__ZN5ccSetD1Ev
0000000000149cc8	cmn	w19, #0x1
0000000000149ccc	ldr	x9, [sp, #0x8]
0000000000149cd0	b.eq	0x14a2c0
0000000000149cd4	add	x21, x9, #0x3b8
0000000000149cd8	add	x0, sp, #0x1e8
0000000000149cdc	mov	x1, x21
0000000000149ce0	bl	__ZN5ccSetaSERKS_
0000000000149ce4	ldr	x8, [sp, #0x8]
0000000000149ce8	ldr	w0, [x8, #0x40c]
0000000000149cec	tbz	w0, #0x1f, 0x149d00
0000000000149cf0	mov	x0, x21
0000000000149cf4	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000149cf8	ldr	x8, [sp, #0x8]
0000000000149cfc	str	w0, [x8, #0x40c]
0000000000149d00	cmp	w0, #0x2
0000000000149d04	b.lt	0x14a6cc
0000000000149d08	mov	x0, x20
0000000000149d0c	mov	x1, x21
0000000000149d10	bl	__Z22GetPreferredHeteroatomRK10ccMoleculeRK5ccSet
0000000000149d14	mov	x1, x0
0000000000149d18	ldr	x8, [x20]
0000000000149d1c	ldr	x8, [x8, #0x198]
0000000000149d20	mov	x0, x20
0000000000149d24	blr	x8
0000000000149d28	ldr	w1, [x0, #0x14]
0000000000149d2c	add	x8, sp, #0x138
0000000000149d30	mov	x0, x20
0000000000149d34	mov	w2, #0x0
0000000000149d38	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
0000000000149d3c	add	x8, sp, #0x190
0000000000149d40	add	x1, sp, #0x138
0000000000149d44	mov	x0, x21
0000000000149d48	bl	__ZNK5ccSetanERKS_
0000000000149d4c	add	x0, sp, #0x1e8
0000000000149d50	add	x1, sp, #0x190
0000000000149d54	bl	__ZN5ccSetaSERKS_
0000000000149d58	add	x0, sp, #0x190
0000000000149d5c	bl	__ZN5ccSetD1Ev
0000000000149d60	add	x0, sp, #0x138
0000000000149d64	bl	__ZN5ccSetD1Ev
0000000000149d68	ldr	x0, [sp, #0x8]
0000000000149d6c	ldr	x8, [x0]
0000000000149d70	ldr	x8, [x8, #0xe8]
0000000000149d74	blr	x8
0000000000149d78	mov	x22, x0
0000000000149d7c	ldr	x0, [sp, #0x8]
0000000000149d80	ldr	x8, [x0]
0000000000149d84	ldr	x8, [x8, #0xe8]
0000000000149d88	blr	x8
0000000000149d8c	mov	x0, x22
0000000000149d90	mov	w1, #-0x1
0000000000149d94	bl	__ZNK5ccSet7NextMemEi
0000000000149d98	mov	x22, x0
0000000000149d9c	add	x8, sp, #0xc0
0000000000149da0	add	x26, x8, #0x8
0000000000149da4	add	x8, sp, #0x10
0000000000149da8	add	x23, x8, #0x10
0000000000149dac	mov	x27, #0x7ffffffffffffff8
0000000000149db0	mov	x28, #0x1fffffffffffffff
0000000000149db4	cmn	w22, #0x1
0000000000149db8	b.eq	0x14a6cc
0000000000149dbc	mov	x0, x20
0000000000149dc0	mov	w1, #0x0
0000000000149dc4	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
0000000000149dc8	add	x8, sp, #0x190
0000000000149dcc	mov	x1, x22
0000000000149dd0	bl	__ZNK10ccRingInfo15GetRBlocksAtomsEi
0000000000149dd4	add	x8, sp, #0x138
0000000000149dd8	add	x0, sp, #0x1e8
0000000000149ddc	add	x1, sp, #0x190
0000000000149de0	bl	__ZNK5ccSetanERKS_
0000000000149de4	add	x8, sp, #0xd8
0000000000149de8	add	x0, sp, #0x1e8
0000000000149dec	add	x1, sp, #0x190
0000000000149df0	bl	__ZNK5ccSetanERKS_
0000000000149df4	add	x0, sp, #0x138
0000000000149df8	mov	w1, #-0x1
0000000000149dfc	bl	__ZNK5ccSet7NextMemEi
0000000000149e00	str	w0, [sp, #0x134]
0000000000149e04	add	x0, sp, #0xd8
0000000000149e08	bl	__ZN5ccSetD1Ev
0000000000149e0c	add	x0, sp, #0x138
0000000000149e10	bl	__ZN5ccSetD1Ev
0000000000149e14	ldr	w8, [sp, #0x134]
0000000000149e18	cmn	w8, #0x1
0000000000149e1c	b.eq	0x14a298
0000000000149e20	stp	xzr, xzr, [x26]
0000000000149e24	str	x26, [sp, #0xc0]
0000000000149e28	add	x8, sp, #0xd8
0000000000149e2c	add	x1, sp, #0x134
0000000000149e30	mov	x0, x20
0000000000149e34	bl	__Z10ccAlpha_AARK10ccMoleculeRKi
0000000000149e38	add	x8, sp, #0x138
0000000000149e3c	add	x0, sp, #0x190
0000000000149e40	add	x1, sp, #0xd8
0000000000149e44	bl	__ZNK5ccSetanERKS_
0000000000149e48	add	x8, sp, #0x10
0000000000149e4c	add	x1, sp, #0x134
0000000000149e50	mov	x0, x20
0000000000149e54	bl	__Z10ccAlpha_AARK10ccMoleculeRKi
0000000000149e58	add	x8, sp, #0x68
0000000000149e5c	add	x0, sp, #0x190
0000000000149e60	add	x1, sp, #0x10
0000000000149e64	bl	__ZNK5ccSetanERKS_
0000000000149e68	add	x0, sp, #0x138
0000000000149e6c	mov	w1, #-0x1
0000000000149e70	bl	__ZNK5ccSet7NextMemEi
0000000000149e74	mov	x24, x0
0000000000149e78	add	x0, sp, #0x68
0000000000149e7c	bl	__ZN5ccSetD1Ev
0000000000149e80	add	x0, sp, #0x10
0000000000149e84	bl	__ZN5ccSetD1Ev
0000000000149e88	add	x0, sp, #0x138
0000000000149e8c	bl	__ZN5ccSetD1Ev
0000000000149e90	add	x0, sp, #0xd8
0000000000149e94	bl	__ZN5ccSetD1Ev
0000000000149e98	cmn	w24, #0x1
0000000000149e9c	b.eq	0x149f88
0000000000149ea0	str	w24, [sp, #0x68]
0000000000149ea4	ldr	w25, [sp, #0x134]
0000000000149ea8	mov	w19, #0x1
0000000000149eac	mov	x1, x24
0000000000149eb0	cmp	w24, w25
0000000000149eb4	b.eq	0x149f34
0000000000149eb8	mov	x0, x21
0000000000149ebc	bl	__ZNK5ccSet5IsMemEi
0000000000149ec0	cbnz	w0, 0x149f30
0000000000149ec4	add	x8, sp, #0xd8
0000000000149ec8	add	x1, sp, #0x68
0000000000149ecc	mov	x0, x20
0000000000149ed0	bl	__Z10ccAlpha_AARK10ccMoleculeRKi
0000000000149ed4	add	x8, sp, #0x138
0000000000149ed8	add	x0, sp, #0x190
0000000000149edc	add	x1, sp, #0xd8
0000000000149ee0	bl	__ZNK5ccSetanERKS_
0000000000149ee4	add	x0, sp, #0xd8
0000000000149ee8	bl	__ZN5ccSetD1Ev
0000000000149eec	add	x0, sp, #0x138
0000000000149ef0	mov	x1, x25
0000000000149ef4	mov	w2, #0x0
0000000000149ef8	bl	__ZN5ccSet6SetMemEib
0000000000149efc	ldr	w25, [sp, #0x68]
0000000000149f00	add	x0, sp, #0x138
0000000000149f04	mov	w1, #-0x1
0000000000149f08	bl	__ZNK5ccSet7NextMemEi
0000000000149f0c	add	w19, w19, #0x1
0000000000149f10	str	w0, [sp, #0x68]
0000000000149f14	add	x0, sp, #0x138
0000000000149f18	bl	__ZN5ccSetD1Ev
0000000000149f1c	ldr	w1, [sp, #0x68]
0000000000149f20	ldr	w8, [sp, #0x134]
0000000000149f24	cmp	w1, w8
0000000000149f28	b.ne	0x149eb8
0000000000149f2c	b	0x149f34
0000000000149f30	ldr	w1, [sp, #0x68]
0000000000149f34	str	w19, [sp, #0x138]
0000000000149f38	mov	w8, w24
0000000000149f3c	bfi	x8, x1, #32, #32
0000000000149f40	add	x9, sp, #0x3d
0000000000149f44	stur	x8, [x9, #0xff]
0000000000149f48	add	x0, sp, #0xc0
0000000000149f4c	add	x1, sp, #0x138
0000000000149f50	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairIiiEEEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE15__emplace_multiIJNS2_IKiS3_EEEEENS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEDpOT_
0000000000149f54	add	x8, sp, #0xd8
0000000000149f58	add	x1, sp, #0x134
0000000000149f5c	mov	x0, x20
0000000000149f60	bl	__Z10ccAlpha_AARK10ccMoleculeRKi
0000000000149f64	add	x8, sp, #0x138
0000000000149f68	add	x0, sp, #0x190
0000000000149f6c	add	x1, sp, #0xd8
0000000000149f70	bl	__ZNK5ccSetanERKS_
0000000000149f74	add	x0, sp, #0x138
0000000000149f78	mov	x1, x24
0000000000149f7c	bl	__ZNK5ccSet7NextMemEi
0000000000149f80	mov	x24, x0
0000000000149f84	b	0x149e88
0000000000149f88	ldr	x8, [sp, #0xd0]
; ... (truncated 656 instructions)
```

### `SNParentHydrideMonocycle::GetBaseRingSet(SNHydrideNumberingChoice const*) const`

- **符号原名**：`__ZNK24SNParentHydrideMonocycle14GetBaseRingSetEPK24SNHydrideNumberingChoice`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：39 行

```asm
0000000000149a74	sub	sp, sp, #0x80
0000000000149a78	stp	x20, x19, [sp, #0x60]
0000000000149a7c	stp	x29, x30, [sp, #0x70]
0000000000149a80	add	x29, sp, #0x70
0000000000149a84	cbz	x1, 0x149ae4
0000000000149a88	mov	x20, x0
0000000000149a8c	ldr	x8, [x0]
0000000000149a90	ldr	x8, [x8, #0xe0]
0000000000149a94	blr	x8
0000000000149a98	cbz	w0, 0x149ae4
0000000000149a9c	add	x19, x20, #0x598
0000000000149aa0	ldr	w8, [x20, #0x5e8]
0000000000149aa4	cmn	w8, #0x1
0000000000149aa8	b.ne	0x149ae8
0000000000149aac	ldr	x0, [x20, #0x518]
0000000000149ab0	mov	w1, #0x0
0000000000149ab4	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
0000000000149ab8	add	x1, x20, #0x308
0000000000149abc	add	x8, sp, #0x8
0000000000149ac0	mov	w2, #0x2
0000000000149ac4	mov	w3, #0x1
0000000000149ac8	bl	__ZNK10ccRingInfo13GetAtomsRingsERK5ccSetNS_16FindRingAtomTypeENS_8RingTypeE
0000000000149acc	add	x1, sp, #0x8
0000000000149ad0	mov	x0, x19
0000000000149ad4	bl	__ZN5ccSetaSERKS_
0000000000149ad8	add	x0, sp, #0x8
0000000000149adc	bl	__ZN5ccSetD1Ev
0000000000149ae0	b	0x149ae8
0000000000149ae4	mov	x19, #0x0
0000000000149ae8	mov	x0, x19
0000000000149aec	ldp	x29, x30, [sp, #0x70]
0000000000149af0	ldp	x20, x19, [sp, #0x60]
0000000000149af4	add	sp, sp, #0x80
0000000000149af8	ret
0000000000149afc	mov	x19, x0
0000000000149b00	add	x0, sp, #0x8
0000000000149b04	bl	__ZN5ccSetD1Ev
0000000000149b08	mov	x0, x19
0000000000149b0c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNParentHydrideMonocycle::UseIndicatedHydrogen() const`

- **符号原名**：`__ZNK24SNParentHydrideMonocycle20UseIndicatedHydrogenEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：37 行

```asm
0000000000149b10	sub	sp, sp, #0x80
0000000000149b14	stp	x20, x19, [sp, #0x60]
0000000000149b18	stp	x29, x30, [sp, #0x70]
0000000000149b1c	add	x29, sp, #0x70
0000000000149b20	mov	x19, x0
0000000000149b24	ldr	x0, [x0, #0x518]
0000000000149b28	add	x8, sp, #0x8
0000000000149b2c	mov	w1, #0x6
0000000000149b30	mov	w2, #0x0
0000000000149b34	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
0000000000149b38	add	x1, x19, #0x410
0000000000149b3c	add	x0, sp, #0x8
0000000000149b40	bl	__ZNK5ccSet8ContainsERKS_
0000000000149b44	cbz	w0, 0x149b70
0000000000149b48	ldr	x8, [x19]
0000000000149b4c	ldr	x8, [x8, #0xd8]
0000000000149b50	mov	x0, x19
0000000000149b54	blr	x8
0000000000149b58	mov	x20, x0
0000000000149b5c	add	x0, sp, #0x8
0000000000149b60	bl	__ZN5ccSetD1Ev
0000000000149b64	tbnz	w20, #0x0, 0x149b78
0000000000149b68	mov	w0, #0x0
0000000000149b6c	b	0x149b80
0000000000149b70	add	x0, sp, #0x8
0000000000149b74	bl	__ZN5ccSetD1Ev
0000000000149b78	mov	x0, x19
0000000000149b7c	bl	__ZNK19SNParentHydrideRing20UseIndicatedHydrogenEv
0000000000149b80	ldp	x29, x30, [sp, #0x70]
0000000000149b84	ldp	x20, x19, [sp, #0x60]
0000000000149b88	add	sp, sp, #0x80
0000000000149b8c	ret
0000000000149b90	mov	x19, x0
0000000000149b94	add	x0, sp, #0x8
0000000000149b98	bl	__ZN5ccSetD1Ev
0000000000149b9c	mov	x0, x19
0000000000149ba0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNParentHydrideMonocycle::SNParentHydrideMonocycle(SNNamedObject const*, ccSet const&, molecularBaseType)`

- **符号原名**：`__ZN24SNParentHydrideMonocycleC2EPK13SNNamedObjectRK5ccSet17molecularBaseType`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
00000000001499f4	stp	x29, x30, [sp, #-0x10]!
00000000001499f8	mov	x29, sp
00000000001499fc	bl	__ZN19SNParentHydrideRingC2EPK13SNNamedObjectRK5ccSet17molecularBaseType
0000000000149a00	adrp	x8, 2168 ; 0x9c1000
0000000000149a04	add	x8, x8, #0x810
0000000000149a08	str	x8, [x0]
0000000000149a0c	ldp	x29, x30, [sp], #0x10
0000000000149a10	ret
```

### `SNParentHydrideMonocycle::SNParentHydrideMonocycle(SNNamedObject const*, ccSet const&, molecularBaseType)`

- **符号原名**：`__ZN24SNParentHydrideMonocycleC1EPK13SNNamedObjectRK5ccSet17molecularBaseType`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
0000000000149a14	stp	x29, x30, [sp, #-0x10]!
0000000000149a18	mov	x29, sp
0000000000149a1c	bl	__ZN19SNParentHydrideRingC2EPK13SNNamedObjectRK5ccSet17molecularBaseType
0000000000149a20	adrp	x8, 2168 ; 0x9c1000
0000000000149a24	add	x8, x8, #0x810
0000000000149a28	str	x8, [x0]
0000000000149a2c	ldp	x29, x30, [sp], #0x10
0000000000149a30	ret
```

### `SNParentHydrideMonocycle::SNParentHydrideMonocycle(SNNamedObject const*, std::__1::vector<std::__1::vector<int, std::__1::allocator<int>>, std::__1::allocator<std::__1::vector<int, std::__1::allocator<int>>>> const&, molecularBaseType)`

- **符号原名**：`__ZN24SNParentHydrideMonocycleC2EPK13SNNamedObjectRKNSt3__16vectorINS4_IiNS3_9allocatorIiEEEENS5_IS7_EEEE17molecularBaseType`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
0000000000149a34	stp	x29, x30, [sp, #-0x10]!
0000000000149a38	mov	x29, sp
0000000000149a3c	bl	__ZN19SNParentHydrideRingC2EPK13SNNamedObjectRKNSt3__16vectorINS4_IiNS3_9allocatorIiEEEENS5_IS7_EEEE17molecularBaseType
0000000000149a40	adrp	x8, 2168 ; 0x9c1000
0000000000149a44	add	x8, x8, #0x810
0000000000149a48	str	x8, [x0]
0000000000149a4c	ldp	x29, x30, [sp], #0x10
0000000000149a50	ret
```

### `SNParentHydrideMonocycle::SNParentHydrideMonocycle(SNNamedObject const*, std::__1::vector<std::__1::vector<int, std::__1::allocator<int>>, std::__1::allocator<std::__1::vector<int, std::__1::allocator<int>>>> const&, molecularBaseType)`

- **符号原名**：`__ZN24SNParentHydrideMonocycleC1EPK13SNNamedObjectRKNSt3__16vectorINS4_IiNS3_9allocatorIiEEEENS5_IS7_EEEE17molecularBaseType`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
0000000000149a54	stp	x29, x30, [sp, #-0x10]!
0000000000149a58	mov	x29, sp
0000000000149a5c	bl	__ZN19SNParentHydrideRingC2EPK13SNNamedObjectRKNSt3__16vectorINS4_IiNS3_9allocatorIiEEEENS5_IS7_EEEE17molecularBaseType
0000000000149a60	adrp	x8, 2168 ; 0x9c1000
0000000000149a64	add	x8, x8, #0x810
0000000000149a68	str	x8, [x0]
0000000000149a6c	ldp	x29, x30, [sp], #0x10
0000000000149a70	ret
```

### `SNParentHydrideMonocycle::~SNParentHydrideMonocycle()`

- **符号原名**：`__ZN24SNParentHydrideMonocycleD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000014a9d0	stp	x29, x30, [sp, #-0x10]!
000000000014a9d4	mov	x29, sp
000000000014a9d8	bl	__ZN19SNParentHydrideRingD2Ev
000000000014a9dc	ldp	x29, x30, [sp], #0x10
000000000014a9e0	b	0x889280 ; symbol stub for: __ZdlPv
```


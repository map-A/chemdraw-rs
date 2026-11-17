# 类反汇编规范：`MappedAtomList`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：9

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MappedAtomList::AddMapping(CDAtom const*, CDAtom const*, MappedAtomList::MappingType)` | 285 | Complex |
| `MappedAtomList::DeleteMapping(CDAtom const*)` | 75 | Complex |
| `MappedAtomList::RenumberMapping()` | 47 | Complex |
| `MappedAtomList::GetMappedAtoms(CDAtom const*) const` | 22 | Medium |
| `MappedAtomList::AllMappedAtoms(bool) const` | 40 | Complex |
| `MappedAtomList::MapNumber(CDAtom const*) const` | 22 | Medium |
| `MappedAtomList::GetFirstMappedAtom(int) const` | 33 | Complex |
| `MappedAtomList::~MappedAtomList()` | 22 | Medium |
| `MappedAtomList::~MappedAtomList()` | 23 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MappedAtomList::AddMapping(CDAtom const*, CDAtom const*, MappedAtomList::MappingType)`

- **符号原名**：`__ZN14MappedAtomList10AddMappingEPK6CDAtomS2_NS_11MappingTypeE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：285 行

```asm
00000000001b59cc	sub	sp, sp, #0xe0
00000000001b59d0	stp	x28, x27, [sp, #0x80]
00000000001b59d4	stp	x26, x25, [sp, #0x90]
00000000001b59d8	stp	x24, x23, [sp, #0xa0]
00000000001b59dc	stp	x22, x21, [sp, #0xb0]
00000000001b59e0	stp	x20, x19, [sp, #0xc0]
00000000001b59e4	stp	x29, x30, [sp, #0xd0]
00000000001b59e8	add	x29, sp, #0xd0
00000000001b59ec	mov	x20, x3
00000000001b59f0	mov	x23, x2
00000000001b59f4	mov	x24, x1
00000000001b59f8	mov	x19, x0
00000000001b59fc	add	x8, sp, #0x60
00000000001b5a00	add	x22, x8, #0x8
00000000001b5a04	stp	xzr, xzr, [sp, #0x68]
00000000001b5a08	stp	xzr, x22, [sp, #0x58]
00000000001b5a0c	add	x8, sp, #0x48
00000000001b5a10	add	x25, x8, #0x8
00000000001b5a14	stp	x25, xzr, [sp, #0x48]
00000000001b5a18	add	x21, x0, #0x10
00000000001b5a1c	mov	x0, x21
00000000001b5a20	bl	__ZL18FindAtomMapElementRNSt3__16vectorI14AtomMapElementNS_9allocatorIS1_EEEEPK6CDAtom
00000000001b5a24	ldr	x8, [x19, #0x18]
00000000001b5a28	cmp	x8, x0
00000000001b5a2c	b.ne	0x1b5a48
00000000001b5a30	add	x0, x19, #0x28
00000000001b5a34	mov	x1, x24
00000000001b5a38	bl	__ZL18FindAtomMapElementRNSt3__16vectorI14AtomMapElementNS_9allocatorIS1_EEEEPK6CDAtom
00000000001b5a3c	ldr	x8, [x19, #0x30]
00000000001b5a40	cmp	x8, x0
00000000001b5a44	b.eq	0x1b5a54
00000000001b5a48	add	x1, x0, #0x8
00000000001b5a4c	add	x0, sp, #0x60
00000000001b5a50	bl	__ZN5CDSetI6CDAtom16CDInstanceIDLessIS0_EE5UnionERKS3_
00000000001b5a54	mov	x0, x21
00000000001b5a58	mov	x1, x23
00000000001b5a5c	bl	__ZL18FindAtomMapElementRNSt3__16vectorI14AtomMapElementNS_9allocatorIS1_EEEEPK6CDAtom
00000000001b5a60	ldr	x8, [x19, #0x18]
00000000001b5a64	cmp	x8, x0
00000000001b5a68	b.ne	0x1b5a84
00000000001b5a6c	add	x0, x19, #0x28
00000000001b5a70	mov	x1, x23
00000000001b5a74	bl	__ZL18FindAtomMapElementRNSt3__16vectorI14AtomMapElementNS_9allocatorIS1_EEEEPK6CDAtom
00000000001b5a78	ldr	x8, [x19, #0x30]
00000000001b5a7c	cmp	x8, x0
00000000001b5a80	b.eq	0x1b5a90
00000000001b5a84	add	x1, x0, #0x8
00000000001b5a88	add	x0, sp, #0x48
00000000001b5a8c	bl	__ZN5CDSetI6CDAtom16CDInstanceIDLessIS0_EE5UnionERKS3_
00000000001b5a90	ldr	x8, [sp, #0x70]
00000000001b5a94	cbz	x8, 0x1b5ab4
00000000001b5a98	ldr	x8, [sp, #0x58]
00000000001b5a9c	cbz	x8, 0x1b5ab4
00000000001b5aa0	ldr	x1, [sp, #0x50]
00000000001b5aa4	add	x0, sp, #0x48
00000000001b5aa8	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001b5aac	stp	xzr, xzr, [sp, #0x50]
00000000001b5ab0	str	x25, [sp, #0x48]
00000000001b5ab4	add	x0, sp, #0x60
00000000001b5ab8	add	x1, sp, #0x48
00000000001b5abc	bl	__ZN5CDSetI6CDAtom16CDInstanceIDLessIS0_EE5UnionERKS3_
00000000001b5ac0	str	x24, [sp, #0x8]
00000000001b5ac4	add	x0, sp, #0x60
00000000001b5ac8	add	x1, sp, #0x8
00000000001b5acc	add	x2, sp, #0x8
00000000001b5ad0	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000001b5ad4	str	x23, [sp, #0x8]
00000000001b5ad8	add	x0, sp, #0x60
00000000001b5adc	add	x1, sp, #0x8
00000000001b5ae0	add	x2, sp, #0x8
00000000001b5ae4	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000001b5ae8	ldr	x25, [sp, #0x60]
00000000001b5aec	cmp	x25, x22
00000000001b5af0	b.eq	0x1b5b38
00000000001b5af4	ldr	x1, [x25, #0x20]
00000000001b5af8	mov	x0, x19
00000000001b5afc	bl	__ZN14MappedAtomList13DeleteMappingEPK6CDAtom
00000000001b5b00	ldr	x9, [x25, #0x8]
00000000001b5b04	cbz	x9, 0x1b5b18
00000000001b5b08	mov	x8, x9
00000000001b5b0c	ldr	x9, [x9]
00000000001b5b10	cbnz	x9, 0x1b5b08
00000000001b5b14	b	0x1b5b2c
00000000001b5b18	ldr	x8, [x25, #0x10]
00000000001b5b1c	ldr	x9, [x8]
00000000001b5b20	cmp	x9, x25
00000000001b5b24	mov	x25, x8
00000000001b5b28	b.ne	0x1b5b18
00000000001b5b2c	mov	x25, x8
00000000001b5b30	cmp	x8, x22
00000000001b5b34	b.ne	0x1b5af4
00000000001b5b38	ldr	x8, [sp, #0x70]
00000000001b5b3c	cmp	x8, #0x2
00000000001b5b40	b.ls	0x1b5c58
00000000001b5b44	add	x8, sp, #0x8
00000000001b5b48	add	x25, x8, #0x8
00000000001b5b4c	stp	xzr, xzr, [sp, #0x10]
00000000001b5b50	str	x25, [sp, #0x8]
00000000001b5b54	ldr	x8, [x24, #0x30]
00000000001b5b58	str	x8, [sp, #0x30]
00000000001b5b5c	add	x0, sp, #0x8
00000000001b5b60	add	x1, sp, #0x30
00000000001b5b64	add	x2, sp, #0x30
00000000001b5b68	bl	__ZNSt3__16__treeIP16CDGroupLikeThing16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000001b5b6c	ldr	x8, [x23, #0x30]
00000000001b5b70	str	x8, [sp, #0x30]
00000000001b5b74	add	x26, sp, #0x30
00000000001b5b78	add	x0, sp, #0x8
00000000001b5b7c	add	x1, sp, #0x30
00000000001b5b80	add	x2, sp, #0x30
00000000001b5b84	bl	__ZNSt3__16__treeIP16CDGroupLikeThing16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000001b5b88	add	x8, x26, #0x8
00000000001b5b8c	stp	xzr, xzr, [sp, #0x38]
00000000001b5b90	str	x8, [sp, #0x30]
00000000001b5b94	ldr	x26, [sp, #0x60]
00000000001b5b98	cmp	x26, x22
00000000001b5b9c	b.eq	0x1b5c34
00000000001b5ba0	ldr	x27, [x26, #0x20]
00000000001b5ba4	cmp	x27, x24
00000000001b5ba8	ccmp	x27, x23, #0x4, ne
00000000001b5bac	b.eq	0x1b5be4
00000000001b5bb0	ldr	x8, [x27, #0x30]
00000000001b5bb4	stur	x8, [x29, #-0x58]
00000000001b5bb8	cbz	x8, 0x1b5be4
00000000001b5bbc	add	x0, sp, #0x8
00000000001b5bc0	sub	x1, x29, #0x58
00000000001b5bc4	bl	__ZNKSt3__16__treeIP16CDGroupLikeThing16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000001b5bc8	cmp	x25, x0
00000000001b5bcc	b.eq	0x1b5be4
00000000001b5bd0	stur	x27, [x29, #-0x58]
00000000001b5bd4	add	x0, sp, #0x30
00000000001b5bd8	sub	x1, x29, #0x58
00000000001b5bdc	sub	x2, x29, #0x58
00000000001b5be0	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000001b5be4	ldr	x8, [x27, #0x30]
00000000001b5be8	stur	x8, [x29, #-0x58]
00000000001b5bec	add	x0, sp, #0x8
00000000001b5bf0	sub	x1, x29, #0x58
00000000001b5bf4	sub	x2, x29, #0x58
00000000001b5bf8	bl	__ZNSt3__16__treeIP16CDGroupLikeThing16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000001b5bfc	ldr	x9, [x26, #0x8]
00000000001b5c00	cbz	x9, 0x1b5c14
00000000001b5c04	mov	x8, x9
00000000001b5c08	ldr	x9, [x9]
00000000001b5c0c	cbnz	x9, 0x1b5c04
00000000001b5c10	b	0x1b5c28
00000000001b5c14	ldr	x8, [x26, #0x10]
00000000001b5c18	ldr	x9, [x8]
00000000001b5c1c	cmp	x9, x26
00000000001b5c20	mov	x26, x8
00000000001b5c24	b.ne	0x1b5c14
00000000001b5c28	mov	x26, x8
00000000001b5c2c	cmp	x8, x22
00000000001b5c30	b.ne	0x1b5ba0
00000000001b5c34	add	x0, sp, #0x60
00000000001b5c38	add	x1, sp, #0x30
00000000001b5c3c	bl	__ZN5CDSetI6CDAtom16CDInstanceIDLessIS0_EE8SubtractERKS3_
00000000001b5c40	ldr	x1, [sp, #0x38]
00000000001b5c44	add	x0, sp, #0x30
00000000001b5c48	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001b5c4c	ldr	x1, [sp, #0x10]
00000000001b5c50	add	x0, sp, #0x8
00000000001b5c54	bl	__ZNSt3__16__treeIP16CDGroupLikeThing16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001b5c58	adrp	x24, 1238 ; 0x68b000
00000000001b5c5c	add	x24, x24, #0x668
00000000001b5c60	add	x8, x24, #0x10
00000000001b5c64	add	x9, sp, #0x8
00000000001b5c68	add	x23, x9, #0x8
00000000001b5c6c	add	x9, x9, #0x10
00000000001b5c70	stp	xzr, xzr, [sp, #0x18]
00000000001b5c74	stp	x8, x9, [sp, #0x8]
00000000001b5c78	str	wzr, [sp, #0x28]
00000000001b5c7c	ldr	x1, [sp, #0x60]
00000000001b5c80	mov	x0, x23
00000000001b5c84	mov	x2, x22
00000000001b5c88	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SF_
00000000001b5c8c	mov	x0, x19
00000000001b5c90	ldr	x8, [x0, #0x28]!
00000000001b5c94	ldp	x9, x22, [x0, #-0x18]
00000000001b5c98	sub	x9, x22, x9
00000000001b5c9c	lsr	x9, x9, #3
00000000001b5ca0	mov	w10, #0xcccd
00000000001b5ca4	movk	w10, #0xcccc, lsl #16
00000000001b5ca8	mul	w9, w9, w10
00000000001b5cac	ldr	x25, [x0, #0x8]
00000000001b5cb0	sub	x8, x25, x8
00000000001b5cb4	lsr	x8, x8, #3
00000000001b5cb8	madd	w8, w8, w10, w9
00000000001b5cbc	add	w8, w8, #0x1
00000000001b5cc0	str	w8, [sp, #0x28]
00000000001b5cc4	cmp	w20, #0x1
00000000001b5cc8	b.ne	0x1b5d00
00000000001b5ccc	ldr	x8, [x19, #0x38]
00000000001b5cd0	cmp	x25, x8
00000000001b5cd4	b.eq	0x1b5d34
00000000001b5cd8	add	x8, x24, #0x10
00000000001b5cdc	mov	x0, x25
00000000001b5ce0	str	x8, [x0], #0x8
00000000001b5ce4	mov	x1, x23
00000000001b5ce8	bl	__ZNSt3__13setIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000001b5cec	ldr	w8, [sp, #0x28]
00000000001b5cf0	str	w8, [x25, #0x20]
00000000001b5cf4	add	x8, x25, #0x28
00000000001b5cf8	str	x8, [x19, #0x30]
00000000001b5cfc	b	0x1b5d60
00000000001b5d00	ldr	x8, [x19, #0x20]
00000000001b5d04	cmp	x22, x8
00000000001b5d08	b.eq	0x1b5d40
00000000001b5d0c	add	x8, x24, #0x10
00000000001b5d10	mov	x0, x22
00000000001b5d14	str	x8, [x0], #0x8
00000000001b5d18	mov	x1, x23
00000000001b5d1c	bl	__ZNSt3__13setIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000001b5d20	ldr	w8, [sp, #0x28]
00000000001b5d24	str	w8, [x22, #0x20]
00000000001b5d28	add	x8, x22, #0x28
00000000001b5d2c	str	x8, [x19, #0x18]
00000000001b5d30	b	0x1b5d4c
00000000001b5d34	add	x1, sp, #0x8
00000000001b5d38	bl	__ZNSt3__16vectorI14AtomMapElementNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
00000000001b5d3c	b	0x1b5d60
00000000001b5d40	add	x1, sp, #0x8
00000000001b5d44	mov	x0, x21
00000000001b5d48	bl	__ZNSt3__16vectorI14AtomMapElementNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
00000000001b5d4c	ldp	x8, x9, [x19, #0x28]
00000000001b5d50	cmp	x8, x9
00000000001b5d54	b.eq	0x1b5d60
00000000001b5d58	mov	x0, x19
00000000001b5d5c	bl	__ZN14MappedAtomList15RenumberMappingEv
00000000001b5d60	add	x8, x24, #0x10
00000000001b5d64	str	x8, [sp, #0x8]
00000000001b5d68	ldr	x1, [sp, #0x18]
00000000001b5d6c	mov	x0, x23
00000000001b5d70	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001b5d74	ldr	x1, [sp, #0x50]
00000000001b5d78	add	x0, sp, #0x48
00000000001b5d7c	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001b5d80	ldr	x1, [sp, #0x68]
00000000001b5d84	add	x0, sp, #0x60
00000000001b5d88	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001b5d8c	ldp	x29, x30, [sp, #0xd0]
00000000001b5d90	ldp	x20, x19, [sp, #0xc0]
00000000001b5d94	ldp	x22, x21, [sp, #0xb0]
00000000001b5d98	ldp	x24, x23, [sp, #0xa0]
00000000001b5d9c	ldp	x26, x25, [sp, #0x90]
00000000001b5da0	ldp	x28, x27, [sp, #0x80]
00000000001b5da4	add	sp, sp, #0xe0
00000000001b5da8	ret
00000000001b5dac	mov	x20, x0
00000000001b5db0	str	x22, [x19, #0x18]
; ... (truncated 35 instructions)
```

### `MappedAtomList::DeleteMapping(CDAtom const*)`

- **符号原名**：`__ZN14MappedAtomList13DeleteMappingEPK6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：75 行

```asm
00000000001b5eb4	sub	sp, sp, #0x40
00000000001b5eb8	stp	x22, x21, [sp, #0x10]
00000000001b5ebc	stp	x20, x19, [sp, #0x20]
00000000001b5ec0	stp	x29, x30, [sp, #0x30]
00000000001b5ec4	add	x29, sp, #0x30
00000000001b5ec8	mov	x20, x1
00000000001b5ecc	mov	x19, x0
00000000001b5ed0	add	x0, x0, #0x10
00000000001b5ed4	bl	__ZL18FindAtomMapElementRNSt3__16vectorI14AtomMapElementNS_9allocatorIS1_EEEEPK6CDAtom
00000000001b5ed8	ldr	x2, [x19, #0x18]
00000000001b5edc	cmp	x2, x0
00000000001b5ee0	b.eq	0x1b5f3c
00000000001b5ee4	mov	x3, x0
00000000001b5ee8	ldr	x8, [x0, #0x18]
00000000001b5eec	cmp	x8, #0x3
00000000001b5ef0	b.hs	0x1b5f64
00000000001b5ef4	add	x1, x3, #0x28
00000000001b5ef8	mov	x0, sp
00000000001b5efc	bl	__ZNKSt3__111__move_loopINS_17_ClassicAlgPolicyEEclB8ue170006IP14AtomMapElementS5_S5_EENS_4pairIT_T1_EES7_T0_S8_
00000000001b5f00	mov	x20, x1
00000000001b5f04	ldr	x8, [x19, #0x18]
00000000001b5f08	cmp	x8, x1
00000000001b5f0c	b.eq	0x1b5f34
00000000001b5f10	sub	x21, x8, #0x28
00000000001b5f14	mov	x22, x21
00000000001b5f18	ldr	x8, [x22], #-0x28
00000000001b5f1c	ldr	x8, [x8]
00000000001b5f20	mov	x0, x21
00000000001b5f24	blr	x8
00000000001b5f28	cmp	x21, x20
00000000001b5f2c	mov	x21, x22
00000000001b5f30	b.ne	0x1b5f18
00000000001b5f34	str	x20, [x19, #0x18]
00000000001b5f38	b	0x1b5fc4
00000000001b5f3c	add	x0, x19, #0x28
00000000001b5f40	mov	x1, x20
00000000001b5f44	bl	__ZL18FindAtomMapElementRNSt3__16vectorI14AtomMapElementNS_9allocatorIS1_EEEEPK6CDAtom
00000000001b5f48	ldr	x2, [x19, #0x30]
00000000001b5f4c	cmp	x2, x0
00000000001b5f50	b.eq	0x1b5fcc
00000000001b5f54	mov	x3, x0
00000000001b5f58	ldr	x8, [x0, #0x18]
00000000001b5f5c	cmp	x8, #0x3
00000000001b5f60	b.lo	0x1b5f80
00000000001b5f64	add	x0, x3, #0x8
00000000001b5f68	mov	x1, x20
00000000001b5f6c	ldp	x29, x30, [sp, #0x30]
00000000001b5f70	ldp	x20, x19, [sp, #0x20]
00000000001b5f74	ldp	x22, x21, [sp, #0x10]
00000000001b5f78	add	sp, sp, #0x40
00000000001b5f7c	b	__ZN5CDSetI6CDAtom16CDInstanceIDLessIS0_EE6removeEPS0_
00000000001b5f80	add	x1, x3, #0x28
00000000001b5f84	add	x0, sp, #0x8
00000000001b5f88	bl	__ZNKSt3__111__move_loopINS_17_ClassicAlgPolicyEEclB8ue170006IP14AtomMapElementS5_S5_EENS_4pairIT_T1_EES7_T0_S8_
00000000001b5f8c	mov	x20, x1
00000000001b5f90	ldr	x8, [x19, #0x30]
00000000001b5f94	cmp	x8, x1
00000000001b5f98	b.eq	0x1b5fc0
00000000001b5f9c	sub	x21, x8, #0x28
00000000001b5fa0	mov	x22, x21
00000000001b5fa4	ldr	x8, [x22], #-0x28
00000000001b5fa8	ldr	x8, [x8]
00000000001b5fac	mov	x0, x21
00000000001b5fb0	blr	x8
00000000001b5fb4	cmp	x21, x20
00000000001b5fb8	mov	x21, x22
00000000001b5fbc	b.ne	0x1b5fa4
00000000001b5fc0	str	x20, [x19, #0x30]
00000000001b5fc4	mov	x0, x19
00000000001b5fc8	bl	__ZN14MappedAtomList15RenumberMappingEv
00000000001b5fcc	ldp	x29, x30, [sp, #0x30]
00000000001b5fd0	ldp	x20, x19, [sp, #0x20]
00000000001b5fd4	ldp	x22, x21, [sp, #0x10]
00000000001b5fd8	add	sp, sp, #0x40
00000000001b5fdc	ret
```

### `MappedAtomList::RenumberMapping()`

- **符号原名**：`__ZN14MappedAtomList15RenumberMappingEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：47 行

```asm
00000000001b5fe0	sub	sp, sp, #0x30
00000000001b5fe4	stp	x20, x19, [sp, #0x10]
00000000001b5fe8	stp	x29, x30, [sp, #0x20]
00000000001b5fec	add	x29, sp, #0x20
00000000001b5ff0	mov	x19, x0
00000000001b5ff4	ldp	x9, x10, [x0, #0x10]
00000000001b5ff8	cmp	x9, x10
00000000001b5ffc	b.eq	0x1b6020
00000000001b6000	mov	w11, #0x1
00000000001b6004	add	w8, w11, #0x1
00000000001b6008	str	w11, [x9, #0x20]
00000000001b600c	add	x9, x9, #0x28
00000000001b6010	mov	x11, x8
00000000001b6014	cmp	x9, x10
00000000001b6018	b.ne	0x1b6004
00000000001b601c	b	0x1b6024
00000000001b6020	mov	w8, #0x1
00000000001b6024	ldp	x9, x10, [x19, #0x28]
00000000001b6028	cmp	x9, x10
00000000001b602c	b.eq	0x1b6040
00000000001b6030	str	w8, [x9, #0x20]
00000000001b6034	add	w8, w8, #0x1
00000000001b6038	add	x9, x9, #0x28
00000000001b603c	b	0x1b6028
00000000001b6040	ldr	x0, [x19, #0x8]
00000000001b6044	bl	__ZNK4Page7GetPortEv
00000000001b6048	mov	x20, x0
00000000001b604c	ldr	x8, [x19, #0x8]
00000000001b6050	ldr	x0, [x8, #0x8]
00000000001b6054	ldr	x8, [x0]
00000000001b6058	ldr	x9, [x8, #0x70]
00000000001b605c	mov	x8, sp
00000000001b6060	blr	x9
00000000001b6064	ldr	x8, [x20]
00000000001b6068	ldr	x8, [x8, #0xb0]
00000000001b606c	mov	x1, sp
00000000001b6070	mov	x0, x20
00000000001b6074	blr	x8
00000000001b6078	ldr	x8, [x19, #0x8]
00000000001b607c	ldr	x0, [x8, #0x8]
00000000001b6080	ldr	x8, [x0]
00000000001b6084	ldr	x8, [x8, #0x120]
00000000001b6088	blr	x8
00000000001b608c	ldp	x29, x30, [sp, #0x20]
00000000001b6090	ldp	x20, x19, [sp, #0x10]
00000000001b6094	add	sp, sp, #0x30
00000000001b6098	ret
```

### `MappedAtomList::AllMappedAtoms(bool) const`

- **符号原名**：`__ZNK14MappedAtomList14AllMappedAtomsEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
00000000001b61a0	stp	x22, x21, [sp, #-0x30]!
00000000001b61a4	stp	x20, x19, [sp, #0x10]
00000000001b61a8	stp	x29, x30, [sp, #0x20]
00000000001b61ac	add	x29, sp, #0x20
00000000001b61b0	mov	x21, x1
00000000001b61b4	mov	x20, x0
00000000001b61b8	mov	x19, x8
00000000001b61bc	str	xzr, [x8, #0x10]
00000000001b61c0	str	xzr, [x8, #0x8]!
00000000001b61c4	str	x8, [x19]
00000000001b61c8	ldp	x22, x8, [x0, #0x10]
00000000001b61cc	cmp	x22, x8
00000000001b61d0	b.eq	0x1b61ec
00000000001b61d4	add	x1, x22, #0x8
00000000001b61d8	mov	x0, x19
00000000001b61dc	bl	__ZN5CDSetI6CDAtom16CDInstanceIDLessIS0_EE5UnionERKS3_
00000000001b61e0	add	x22, x22, #0x28
00000000001b61e4	ldr	x8, [x20, #0x18]
00000000001b61e8	b	0x1b61cc
00000000001b61ec	tbz	w21, #0x0, 0x1b6200
00000000001b61f0	ldp	x29, x30, [sp, #0x20]
00000000001b61f4	ldp	x20, x19, [sp, #0x10]
00000000001b61f8	ldp	x22, x21, [sp], #0x30
00000000001b61fc	ret
00000000001b6200	ldr	x21, [x20, #0x28]
00000000001b6204	ldr	x8, [x20, #0x30]
00000000001b6208	cmp	x21, x8
00000000001b620c	b.eq	0x1b61f0
00000000001b6210	add	x1, x21, #0x8
00000000001b6214	mov	x0, x19
00000000001b6218	bl	__ZN5CDSetI6CDAtom16CDInstanceIDLessIS0_EE5UnionERKS3_
00000000001b621c	add	x21, x21, #0x28
00000000001b6220	b	0x1b6204
00000000001b6224	b	0x1b6228
00000000001b6228	mov	x20, x0
00000000001b622c	ldr	x1, [x19, #0x8]
00000000001b6230	mov	x0, x19
00000000001b6234	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001b6238	mov	x0, x20
00000000001b623c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MappedAtomList::GetFirstMappedAtom(int) const`

- **符号原名**：`__ZNK14MappedAtomList18GetFirstMappedAtomEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：33 行

```asm
00000000001b6298	ldp	x8, x9, [x0, #0x10]
00000000001b629c	cmp	x8, x9
00000000001b62a0	b.eq	0x1b62c0
00000000001b62a4	ldr	w10, [x8, #0x20]
00000000001b62a8	cmp	w10, w1
00000000001b62ac	b.eq	0x1b62c0
00000000001b62b0	add	x8, x8, #0x28
00000000001b62b4	cmp	x8, x9
00000000001b62b8	b.ne	0x1b62a4
00000000001b62bc	b	0x1b62d0
00000000001b62c0	cmp	x8, x9
00000000001b62c4	b.eq	0x1b62d0
00000000001b62c8	ldr	x9, [x8, #0x18]
00000000001b62cc	cbnz	x9, 0x1b6308
00000000001b62d0	ldp	x8, x9, [x0, #0x28]
00000000001b62d4	cmp	x8, x9
00000000001b62d8	b.eq	0x1b62f8
00000000001b62dc	ldr	w10, [x8, #0x20]
00000000001b62e0	cmp	w10, w1
00000000001b62e4	b.eq	0x1b62f8
00000000001b62e8	add	x8, x8, #0x28
00000000001b62ec	cmp	x8, x9
00000000001b62f0	b.ne	0x1b62dc
00000000001b62f4	b	0x1b6314
00000000001b62f8	cmp	x8, x9
00000000001b62fc	b.eq	0x1b6314
00000000001b6300	ldr	x9, [x8, #0x18]
00000000001b6304	cbz	x9, 0x1b6314
00000000001b6308	ldr	x8, [x8, #0x8]
00000000001b630c	ldr	x0, [x8, #0x20]
00000000001b6310	ret
00000000001b6314	mov	x0, #0x0
00000000001b6318	ret
```

### `MappedAtomList::~MappedAtomList()`

- **符号原名**：`__ZN14MappedAtomListD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
00000000001b99b8	sub	sp, sp, #0x30
00000000001b99bc	stp	x20, x19, [sp, #0x10]
00000000001b99c0	stp	x29, x30, [sp, #0x20]
00000000001b99c4	add	x29, sp, #0x20
00000000001b99c8	mov	x19, x0
00000000001b99cc	adrp	x8, 1234 ; 0x68b000
00000000001b99d0	add	x8, x8, #0x698
00000000001b99d4	add	x8, x8, #0x10
00000000001b99d8	mov	x20, x0
00000000001b99dc	str	x8, [x20], #0x10
00000000001b99e0	add	x8, x0, #0x28
00000000001b99e4	str	x8, [sp, #0x8]
00000000001b99e8	add	x0, sp, #0x8
00000000001b99ec	bl	__ZNSt3__16vectorI14AtomMapElementNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000001b99f0	str	x20, [sp, #0x8]
00000000001b99f4	add	x0, sp, #0x8
00000000001b99f8	bl	__ZNSt3__16vectorI14AtomMapElementNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000001b99fc	mov	x0, x19
00000000001b9a00	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001b9a04	ldp	x29, x30, [sp, #0x20]
00000000001b9a08	ldp	x20, x19, [sp, #0x10]
00000000001b9a0c	add	sp, sp, #0x30
00000000001b9a10	ret
```

### `MappedAtomList::GetMappedAtoms(CDAtom const*) const`

- **符号原名**：`__ZNK14MappedAtomList14GetMappedAtomsEPK6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
00000000001b60d4	stp	x20, x19, [sp, #-0x20]!
00000000001b60d8	stp	x29, x30, [sp, #0x10]
00000000001b60dc	add	x29, sp, #0x10
00000000001b60e0	mov	x20, x1
00000000001b60e4	mov	x19, x0
00000000001b60e8	add	x0, x0, #0x10
00000000001b60ec	bl	__ZL18FindAtomMapElementRKNSt3__16vectorI14AtomMapElementNS_9allocatorIS1_EEEEPK6CDAtom
00000000001b60f0	ldr	x8, [x19, #0x18]
00000000001b60f4	cmp	x8, x0
00000000001b60f8	b.eq	0x1b6104
00000000001b60fc	add	x0, x0, #0x8
00000000001b6100	b	0x1b6120
00000000001b6104	add	x0, x19, #0x28
00000000001b6108	mov	x1, x20
00000000001b610c	bl	__ZL18FindAtomMapElementRKNSt3__16vectorI14AtomMapElementNS_9allocatorIS1_EEEEPK6CDAtom
00000000001b6110	ldr	x8, [x19, #0x30]
00000000001b6114	add	x9, x0, #0x8
00000000001b6118	cmp	x8, x0
00000000001b611c	csel	x0, xzr, x9, eq
00000000001b6120	ldp	x29, x30, [sp, #0x10]
00000000001b6124	ldp	x20, x19, [sp], #0x20
00000000001b6128	ret
```

### `MappedAtomList::MapNumber(CDAtom const*) const`

- **符号原名**：`__ZNK14MappedAtomList9MapNumberEPK6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
00000000001b6240	stp	x20, x19, [sp, #-0x20]!
00000000001b6244	stp	x29, x30, [sp, #0x10]
00000000001b6248	add	x29, sp, #0x10
00000000001b624c	mov	x20, x1
00000000001b6250	mov	x19, x0
00000000001b6254	add	x0, x0, #0x10
00000000001b6258	bl	__ZL18FindAtomMapElementRKNSt3__16vectorI14AtomMapElementNS_9allocatorIS1_EEEEPK6CDAtom
00000000001b625c	ldr	x8, [x19, #0x18]
00000000001b6260	cmp	x8, x0
00000000001b6264	b.ne	0x1b6280
00000000001b6268	add	x0, x19, #0x28
00000000001b626c	mov	x1, x20
00000000001b6270	bl	__ZL18FindAtomMapElementRKNSt3__16vectorI14AtomMapElementNS_9allocatorIS1_EEEEPK6CDAtom
00000000001b6274	ldr	x8, [x19, #0x30]
00000000001b6278	cmp	x8, x0
00000000001b627c	b.eq	0x1b6290
00000000001b6280	ldr	w0, [x0, #0x20]
00000000001b6284	ldp	x29, x30, [sp, #0x10]
00000000001b6288	ldp	x20, x19, [sp], #0x20
00000000001b628c	ret
00000000001b6290	mov	w0, #-0x1
00000000001b6294	b	0x1b6284
```

### `MappedAtomList::~MappedAtomList()`

- **符号原名**：`__ZN14MappedAtomListD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
00000000001b6d70	sub	sp, sp, #0x30
00000000001b6d74	stp	x20, x19, [sp, #0x10]
00000000001b6d78	stp	x29, x30, [sp, #0x20]
00000000001b6d7c	add	x29, sp, #0x20
00000000001b6d80	mov	x19, x0
00000000001b6d84	adrp	x8, 1237 ; 0x68b000
00000000001b6d88	add	x8, x8, #0x698
00000000001b6d8c	add	x8, x8, #0x10
00000000001b6d90	mov	x20, x0
00000000001b6d94	str	x8, [x20], #0x10
00000000001b6d98	add	x8, x0, #0x28
00000000001b6d9c	str	x8, [sp, #0x8]
00000000001b6da0	add	x0, sp, #0x8
00000000001b6da4	bl	__ZNSt3__16vectorI14AtomMapElementNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000001b6da8	str	x20, [sp, #0x8]
00000000001b6dac	add	x0, sp, #0x8
00000000001b6db0	bl	__ZNSt3__16vectorI14AtomMapElementNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000001b6db4	mov	x0, x19
00000000001b6db8	ldp	x29, x30, [sp, #0x20]
00000000001b6dbc	ldp	x20, x19, [sp, #0x10]
00000000001b6dc0	add	sp, sp, #0x30
00000000001b6dc4	ret
```


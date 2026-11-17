# 类反汇编规范：`IdentityScreenHasher`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase/CoreChemistry`
- **方法总数**：14

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `IdentityScreenHasher::~IdentityScreenHasher()` | 19 | Medium |
| `IdentityScreenHasher::IdentityScreenHasher(ccMoleculeOrReaction const&)` | 2 | Trivial/Inline |
| `IdentityScreenHasher::IdentityScreenHasher(ccMoleculeOrReaction const&, unsigned int)` | 88 | Complex |
| `IdentityScreenHasher::IdentityScreenHasher(ccMoleculeOrReaction const&)` | 2 | Trivial/Inline |
| `IdentityScreenHasher::IdentityScreenHasher(ccMoleculeOrReaction const&, unsigned int)` | 1 | Trivial/Inline |
| `IdentityScreenHasher::GenerateHashes(ccMoleculeOrReaction const&)` | 41 | Complex |
| `IdentityScreenHasher::SummarizeComponents()` | 139 | Complex |
| `IdentityScreenHasher::Reset()` | 44 | Complex |
| `IdentityScreenHasher::GetIdentityKey() const` | 2 | Trivial/Inline |
| `IdentityScreenHasher::GetFullComponentKeys() const` | 2 | Trivial/Inline |
| `IdentityScreenHasher::GenerateHashesForReaction(ccReaction const&)` | 17 | Medium |
| `IdentityScreenHasher::GenerateHashesForMolecule(ccMolecule const&)` | 218 | Complex |
| `IdentityScreenHasher::MakeNormalScreen(ccMolecule const&) const` | 46 | Complex |
| `IdentityScreenHasher::ProduceAllHashData(ccMolecule const&)` | 136 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `IdentityScreenHasher::GenerateHashesForMolecule(ccMolecule const&)`

- **符号原名**：`__ZN20IdentityScreenHasher25GenerateHashesForMoleculeERK10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：218 行

```asm
00000000006c9ab0	sub	sp, sp, #0x110
00000000006c9ab4	stp	x24, x23, [sp, #0xd0]
00000000006c9ab8	stp	x22, x21, [sp, #0xe0]
00000000006c9abc	stp	x20, x19, [sp, #0xf0]
00000000006c9ac0	stp	x29, x30, [sp, #0x100]
00000000006c9ac4	add	x29, sp, #0x100
00000000006c9ac8	mov	x20, x1
00000000006c9acc	mov	x19, x0
00000000006c9ad0	add	x0, sp, #0x8
00000000006c9ad4	bl	__ZN16ccFragEnumeratorC2ERK20ccMoleculeOrReaction
00000000006c9ad8	add	x0, sp, #0x8
00000000006c9adc	bl	__ZN16ccFragEnumerator12NumFragmentsEv
00000000006c9ae0	cmp	w0, #0x1
00000000006c9ae4	b.ne	0x6c9b00
00000000006c9ae8	mov	x0, x20
00000000006c9aec	bl	__ZN12_GLOBAL__N_121RequiresNormalizationERK10ccMolecule
00000000006c9af0	tbnz	w0, #0x0, 0x6c9b00
00000000006c9af4	mov	x0, x20
00000000006c9af8	bl	__ZN12_GLOBAL__N_115RequiresRemovalERK10ccMolecule
00000000006c9afc	tbz	w0, #0x0, 0x6c9d50
00000000006c9b00	mov	w21, #0x0
00000000006c9b04	add	x0, sp, #0x8
00000000006c9b08	bl	__ZN16ccFragEnumerator12NumFragmentsEv
00000000006c9b0c	cmp	w21, w0
00000000006c9b10	b.hs	0x6c9d5c
00000000006c9b14	add	x0, sp, #0x8
00000000006c9b18	mov	x1, x21
00000000006c9b1c	bl	__ZN16ccFragEnumerator11GetFragmentEj
00000000006c9b20	mov	x20, x0
00000000006c9b24	bl	__ZN12_GLOBAL__N_121RequiresNormalizationERK10ccMolecule
00000000006c9b28	tbnz	w0, #0x0, 0x6c9b38
00000000006c9b2c	mov	x0, x20
00000000006c9b30	bl	__ZN12_GLOBAL__N_115RequiresRemovalERK10ccMolecule
00000000006c9b34	cbz	w0, 0x6c9d2c
00000000006c9b38	ldr	x8, [x20]
00000000006c9b3c	ldr	x8, [x8, #0x130]
00000000006c9b40	mov	x0, x20
00000000006c9b44	blr	x8
00000000006c9b48	mov	x1, x0
00000000006c9b4c	add	x0, sp, #0x78
00000000006c9b50	bl	__ZN5ccSetC1Ei
00000000006c9b54	mov	w22, #0x0
00000000006c9b58	ldr	x8, [x20]
00000000006c9b5c	ldr	x8, [x8, #0x130]
00000000006c9b60	mov	x0, x20
00000000006c9b64	blr	x8
00000000006c9b68	cmp	w22, w0
00000000006c9b6c	b.ge	0x6c9ba8
00000000006c9b70	ldr	x8, [x20]
00000000006c9b74	ldr	x8, [x8, #0x190]
00000000006c9b78	mov	x0, x20
00000000006c9b7c	mov	x1, x22
00000000006c9b80	blr	x8
00000000006c9b84	ldr	w8, [x0, #0x14]
00000000006c9b88	cmp	w8, #0xe6
00000000006c9b8c	b.ne	0x6c9ba0
00000000006c9b90	add	x0, sp, #0x78
00000000006c9b94	mov	x1, x22
00000000006c9b98	mov	w2, #0x1
00000000006c9b9c	bl	__ZN5ccSet6SetMemEib
00000000006c9ba0	add	w22, w22, #0x1
00000000006c9ba4	b	0x6c9b58
00000000006c9ba8	ldr	w8, [sp, #0xc8]
00000000006c9bac	cmn	w8, #0x1
00000000006c9bb0	b.eq	0x6c9bd8
00000000006c9bb4	bl	__ZN5ccSet11GetKNullSetEv
00000000006c9bb8	mov	x2, x0
00000000006c9bbc	add	x1, sp, #0x78
00000000006c9bc0	mov	x0, x20
00000000006c9bc4	mov	w3, #0x1
00000000006c9bc8	mov	w4, #0x1
00000000006c9bcc	mov	x5, #0x0
00000000006c9bd0	mov	x6, #0x0
00000000006c9bd4	bl	__ZN10ccMolecule8DeleteABERK5ccSetS2_N20ccMoleculeOrReaction22AdjacentBondsDirectiveENS3_20CompressionDirectiveEPNSt3__16vectorIiNS6_9allocatorIiEEEESB_
00000000006c9bd8	mov	w22, #0x0
00000000006c9bdc	ldr	x8, [x20]
00000000006c9be0	ldr	x8, [x8, #0x130]
00000000006c9be4	mov	x0, x20
00000000006c9be8	blr	x8
00000000006c9bec	cmp	w22, w0
00000000006c9bf0	b.ge	0x6c9c1c
00000000006c9bf4	ldr	x8, [x20]
00000000006c9bf8	ldr	x8, [x8, #0x190]
00000000006c9bfc	mov	x0, x20
00000000006c9c00	mov	x1, x22
00000000006c9c04	blr	x8
00000000006c9c08	ldr	w8, [x0, #0x30]
00000000006c9c0c	add	w22, w22, #0x1
00000000006c9c10	cbz	w8, 0x6c9bdc
00000000006c9c14	mov	x0, x20
00000000006c9c18	bl	__Z12ccNeutralizeR20ccMoleculeOrReaction
00000000006c9c1c	mov	w23, #0x0
00000000006c9c20	mov	w22, #0x0
00000000006c9c24	ldr	x8, [x20]
00000000006c9c28	ldr	x8, [x8, #0x130]
00000000006c9c2c	mov	x0, x20
00000000006c9c30	blr	x8
00000000006c9c34	cmp	w22, w0
00000000006c9c38	b.ge	0x6c9d10
00000000006c9c3c	ldr	x8, [x20]
00000000006c9c40	ldr	x8, [x8, #0x190]
00000000006c9c44	mov	x0, x20
00000000006c9c48	mov	x1, x22
00000000006c9c4c	blr	x8
00000000006c9c50	ldr	w8, [x0, #0x30]
00000000006c9c54	cbnz	w8, 0x6c9c80
00000000006c9c58	ldrh	w8, [x0, #0x38]
00000000006c9c5c	ldr	w9, [x0, #0x34]
00000000006c9c60	orr	w8, w8, w9
00000000006c9c64	cbnz	w8, 0x6c9c80
00000000006c9c68	ldr	w8, [x0, #0x14]
00000000006c9c6c	cmp	w8, #0xe6
00000000006c9c70	b.eq	0x6c9d08
00000000006c9c74	sub	w8, w8, #0x77
00000000006c9c78	cmn	w8, #0x77
00000000006c9c7c	b.hi	0x6c9d08
00000000006c9c80	ldr	x8, [x20]
00000000006c9c84	ldr	x8, [x8, #0x190]
00000000006c9c88	mov	x0, x20
00000000006c9c8c	mov	x1, x22
00000000006c9c90	blr	x8
00000000006c9c94	ldr	w8, [x0, #0x30]
00000000006c9c98	cbz	w8, 0x6c9ca0
00000000006c9c9c	str	wzr, [x0, #0x30]
00000000006c9ca0	ldrh	w8, [x0, #0x38]
00000000006c9ca4	cbz	w8, 0x6c9cac
00000000006c9ca8	str	wzr, [x0, #0x38]
00000000006c9cac	ldr	w8, [x0, #0x34]
00000000006c9cb0	cbz	w8, 0x6c9cb8
00000000006c9cb4	str	wzr, [x0, #0x34]
00000000006c9cb8	ldr	w8, [x0, #0x14]
00000000006c9cbc	sub	w8, w8, #0x1
00000000006c9cc0	cmp	w8, #0x76
00000000006c9cc4	b.hs	0x6c9cd0
00000000006c9cc8	mov	w23, #0x1
00000000006c9ccc	b	0x6c9d08
00000000006c9cd0	ldr	x8, [x0]
00000000006c9cd4	ldr	x8, [x8, #0x28]
00000000006c9cd8	blr	x8
00000000006c9cdc	cbz	w0, 0x6c9cec
00000000006c9ce0	mov	x0, x20
00000000006c9ce4	mov	x1, x22
00000000006c9ce8	bl	__ZN10ccMolecule21ConvertToNonQueryAtomEi
00000000006c9cec	ldr	x8, [x20]
00000000006c9cf0	ldr	x8, [x8, #0x190]
00000000006c9cf4	mov	x0, x20
00000000006c9cf8	mov	x1, x22
00000000006c9cfc	blr	x8
00000000006c9d00	mov	w23, #0x1
00000000006c9d04	str	w23, [x0, #0x14]
00000000006c9d08	add	w22, w22, #0x1
00000000006c9d0c	b	0x6c9c24
00000000006c9d10	tbz	w23, #0x0, 0x6c9d24
00000000006c9d14	ldr	x8, [x20]
00000000006c9d18	ldr	x8, [x8, #0x28]
00000000006c9d1c	mov	x0, x20
00000000006c9d20	blr	x8
00000000006c9d24	add	x0, sp, #0x78
00000000006c9d28	bl	__ZN5ccSetD1Ev
00000000006c9d2c	mov	x0, x19
00000000006c9d30	mov	x1, x20
00000000006c9d34	bl	__ZN20IdentityScreenHasher25GenerateHashesForMoleculeERK10ccMolecule
00000000006c9d38	ldr	x8, [x20]
00000000006c9d3c	ldr	x8, [x8, #0x8]
00000000006c9d40	mov	x0, x20
00000000006c9d44	blr	x8
00000000006c9d48	add	w21, w21, #0x1
00000000006c9d4c	b	0x6c9b04
00000000006c9d50	mov	x0, x19
00000000006c9d54	mov	x1, x20
00000000006c9d58	bl	__ZN20IdentityScreenHasher18ProduceAllHashDataERK10ccMolecule
00000000006c9d5c	adrp	x8, 757 ; 0x9be000
00000000006c9d60	add	x8, x8, #0xed0
00000000006c9d64	add	x8, x8, #0x10
00000000006c9d68	str	x8, [sp, #0x8]
00000000006c9d6c	add	x8, sp, #0x8
00000000006c9d70	add	x0, x8, #0x38
00000000006c9d74	bl	__ZN10ccSetArrayD1Ev
00000000006c9d78	ldr	x0, [sp, #0x28]
00000000006c9d7c	cbz	x0, 0x6c9d88
00000000006c9d80	str	x0, [sp, #0x30]
00000000006c9d84	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006c9d88	add	x0, sp, #0x8
00000000006c9d8c	bl	__ZN8ccObjectD2Ev
00000000006c9d90	ldp	x29, x30, [sp, #0x100]
00000000006c9d94	ldp	x20, x19, [sp, #0xf0]
00000000006c9d98	ldp	x22, x21, [sp, #0xe0]
00000000006c9d9c	ldp	x24, x23, [sp, #0xd0]
00000000006c9da0	add	sp, sp, #0x110
00000000006c9da4	ret
00000000006c9da8	b	0x6c9dbc
00000000006c9dac	b	0x6c9dec
00000000006c9db0	b	0x6c9dec
00000000006c9db4	b	0x6c9dec
00000000006c9db8	b	0x6c9dbc
00000000006c9dbc	mov	x19, x0
00000000006c9dc0	b	0x6c9e08
00000000006c9dc4	mov	x19, x0
00000000006c9dc8	b	0x6c9df8
00000000006c9dcc	mov	x19, x0
00000000006c9dd0	cbnz	x20, 0x6c9df8
00000000006c9dd4	b	0x6c9e08
00000000006c9dd8	b	0x6c9dec
00000000006c9ddc	b	0x6c9dec
00000000006c9de0	b	0x6c9dec
00000000006c9de4	b	0x6c9dec
00000000006c9de8	b	0x6c9dec
00000000006c9dec	mov	x19, x0
00000000006c9df0	add	x0, sp, #0x78
00000000006c9df4	bl	__ZN5ccSetD1Ev
00000000006c9df8	ldr	x8, [x20]
00000000006c9dfc	ldr	x8, [x8, #0x8]
00000000006c9e00	mov	x0, x20
00000000006c9e04	blr	x8
00000000006c9e08	add	x0, sp, #0x8
00000000006c9e0c	bl	__ZN16ccFragEnumeratorD1Ev
00000000006c9e10	mov	x0, x19
00000000006c9e14	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `IdentityScreenHasher::SummarizeComponents()`

- **符号原名**：`__ZN20IdentityScreenHasher19SummarizeComponentsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：139 行

```asm
00000000006c95e0	sub	sp, sp, #0x50
00000000006c95e4	stp	x22, x21, [sp, #0x20]
00000000006c95e8	stp	x20, x19, [sp, #0x30]
00000000006c95ec	stp	x29, x30, [sp, #0x40]
00000000006c95f0	add	x29, sp, #0x40
00000000006c95f4	mov	x19, x0
00000000006c95f8	ldr	x0, [x0]
00000000006c95fc	ldr	x1, [x19, #0x8]
00000000006c9600	add	x2, sp, #0x8
00000000006c9604	bl	0x8890f4 ; symbol stub for: __ZNSt3__16__sortIRNS_6__lessIyyEEPyEEvT0_S5_T_
00000000006c9608	ldp	x21, x22, [x19]
00000000006c960c	cmp	x21, x22
00000000006c9610	b.eq	0x6c9654
00000000006c9614	add	x20, x19, #0x30
00000000006c9618	ldr	x0, [x21]
00000000006c961c	add	x8, sp, #0x8
00000000006c9620	mov	w1, #0x46
00000000006c9624	bl	__ZN12_GLOBAL__N_123ToBase64WithReplacementEyc
00000000006c9628	add	x1, sp, #0x8
00000000006c962c	add	x2, sp, #0x8
00000000006c9630	mov	x0, x20
00000000006c9634	bl	__ZNSt3__16__treeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEE25__emplace_unique_key_argsIS6_JS6_EEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
00000000006c9638	ldrsb	w8, [sp, #0x1f]
00000000006c963c	tbz	w8, #0x1f, 0x6c9648
00000000006c9640	ldr	x0, [sp, #0x8]
00000000006c9644	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006c9648	add	x21, x21, #0x8
00000000006c964c	cmp	x21, x22
00000000006c9650	b.ne	0x6c9618
00000000006c9654	ldrb	w8, [x19, #0x48]
00000000006c9658	cbz	w8, 0x6c96c4
00000000006c965c	mov	x20, #0x2325
00000000006c9660	movk	x20, #0x8422, lsl #16
00000000006c9664	movk	x20, #0x9ce4, lsl #32
00000000006c9668	movk	x20, #0xcbf2, lsl #48
00000000006c966c	str	x20, [sp]
00000000006c9670	adrp	x1, 627 ; 0x93c000
00000000006c9674	add	x1, x1, #0xd50 ; literal pool for: "Reaction"
00000000006c9678	add	x21, sp, #0x8
00000000006c967c	add	x0, sp, #0x8
00000000006c9680	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006c9684	ldrb	w10, [sp, #0x1f]
00000000006c9688	sxtb	w8, w10
00000000006c968c	ldp	x0, x11, [sp, #0x8]
00000000006c9690	cmp	w8, #0x0
00000000006c9694	csel	x9, x0, x21, lt
00000000006c9698	csel	x10, x11, x10, lt
00000000006c969c	cbz	x10, 0x6c975c
00000000006c96a0	mov	x11, #0x1b3
00000000006c96a4	movk	x11, #0x100, lsl #32
00000000006c96a8	ldrb	w12, [x9], #0x1
00000000006c96ac	eor	x12, x20, x12
00000000006c96b0	mul	x20, x12, x11
00000000006c96b4	str	x20, [sp]
00000000006c96b8	subs	x10, x10, #0x1
00000000006c96bc	b.ne	0x6c96a8
00000000006c96c0	b	0x6c975c
00000000006c96c4	ldp	x9, x8, [x19]
00000000006c96c8	sub	x8, x8, x9
00000000006c96cc	cmp	x8, #0x8
00000000006c96d0	b.ne	0x6c96f8
00000000006c96d4	ldr	x8, [x19, #0x30]
00000000006c96d8	add	x1, x8, #0x20
00000000006c96dc	add	x20, x19, #0x18
00000000006c96e0	mov	x0, x20
00000000006c96e4	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000006c96e8	ldrsb	w8, [x19, #0x2f]
00000000006c96ec	tbnz	w8, #0x1f, 0x6c97dc
00000000006c96f0	and	x8, x8, #0xff
00000000006c96f4	b	0x6c97e0
00000000006c96f8	mov	x20, #0x2325
00000000006c96fc	movk	x20, #0x8422, lsl #16
00000000006c9700	movk	x20, #0x9ce4, lsl #32
00000000006c9704	movk	x20, #0xcbf2, lsl #48
00000000006c9708	str	x20, [sp]
00000000006c970c	adrp	x1, 607 ; 0x928000
00000000006c9710	add	x1, x1, #0x92d ; literal pool for: "Molecule"
00000000006c9714	add	x21, sp, #0x8
00000000006c9718	add	x0, sp, #0x8
00000000006c971c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006c9720	ldrb	w10, [sp, #0x1f]
00000000006c9724	sxtb	w8, w10
00000000006c9728	ldp	x0, x11, [sp, #0x8]
00000000006c972c	cmp	w8, #0x0
00000000006c9730	csel	x9, x0, x21, lt
00000000006c9734	csel	x10, x11, x10, lt
00000000006c9738	cbz	x10, 0x6c975c
00000000006c973c	mov	x11, #0x1b3
00000000006c9740	movk	x11, #0x100, lsl #32
00000000006c9744	ldrb	w12, [x9], #0x1
00000000006c9748	eor	x12, x20, x12
00000000006c974c	mul	x20, x12, x11
00000000006c9750	str	x20, [sp]
00000000006c9754	subs	x10, x10, #0x1
00000000006c9758	b.ne	0x6c9744
00000000006c975c	tbz	w8, #0x1f, 0x6c9764
00000000006c9760	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006c9764	ldp	x9, x8, [x19]
00000000006c9768	sub	x8, x8, x9
00000000006c976c	asr	x1, x8, #3
00000000006c9770	mov	x0, sp
00000000006c9774	bl	__ZN6csHashlsEy
00000000006c9778	ldp	x20, x21, [x19]
00000000006c977c	cmp	x20, x21
00000000006c9780	b.eq	0x6c9794
00000000006c9784	ldr	x1, [x20], #0x8
00000000006c9788	mov	x0, sp
00000000006c978c	bl	__ZN6csHashlsEy
00000000006c9790	b	0x6c977c
00000000006c9794	ldr	x0, [sp]
00000000006c9798	add	x8, sp, #0x8
00000000006c979c	mov	w1, #0x49
00000000006c97a0	bl	__ZN12_GLOBAL__N_123ToBase64WithReplacementEyc
00000000006c97a4	add	x20, x19, #0x18
00000000006c97a8	ldrsb	w8, [x19, #0x2f]
00000000006c97ac	tbz	w8, #0x1f, 0x6c97b8
00000000006c97b0	ldr	x0, [x20]
00000000006c97b4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006c97b8	ldur	q0, [sp, #0x8]
00000000006c97bc	str	q0, [x20]
00000000006c97c0	ldr	x8, [sp, #0x18]
00000000006c97c4	str	x8, [x20, #0x10]
00000000006c97c8	ldp	x29, x30, [sp, #0x40]
00000000006c97cc	ldp	x20, x19, [sp, #0x30]
00000000006c97d0	ldp	x22, x21, [sp, #0x20]
00000000006c97d4	add	sp, sp, #0x50
00000000006c97d8	ret
00000000006c97dc	ldp	x20, x8, [x19, #0x18]
00000000006c97e0	add	x8, x20, x8
00000000006c97e4	mov	w9, #0x49
00000000006c97e8	sturb	w9, [x8, #-0x1]
00000000006c97ec	b	0x6c97c8
00000000006c97f0	mov	x19, x0
00000000006c97f4	ldrsb	w8, [sp, #0x1f]
00000000006c97f8	tbz	w8, #0x1f, 0x6c9804
00000000006c97fc	ldr	x0, [sp, #0x8]
00000000006c9800	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006c9804	mov	x0, x19
00000000006c9808	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `IdentityScreenHasher::ProduceAllHashData(ccMolecule const&)`

- **符号原名**：`__ZN20IdentityScreenHasher18ProduceAllHashDataERK10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：136 行

```asm
00000000006c9ff8	sub	sp, sp, #0x130
00000000006c9ffc	stp	x24, x23, [sp, #0xf0]
00000000006ca000	stp	x22, x21, [sp, #0x100]
00000000006ca004	stp	x20, x19, [sp, #0x110]
00000000006ca008	stp	x29, x30, [sp, #0x120]
00000000006ca00c	add	x29, sp, #0x120
00000000006ca010	mov	x20, x1
00000000006ca014	mov	x19, x0
00000000006ca018	mov	x0, sp
00000000006ca01c	mov	x2, #0x0
00000000006ca020	bl	__ZN9ccFormulaC1ERK10ccMoleculePK5ccSet
00000000006ca024	mov	x0, sp
00000000006ca028	mov	w1, #0x1
00000000006ca02c	mov	x2, #0x0
00000000006ca030	bl	__ZNK9ccFormula10GetFormulaEbPNSt3__16vectorIhNS0_9allocatorIhEEEE
00000000006ca034	mov	x22, #0x2325
00000000006ca038	movk	x22, #0x8422, lsl #16
00000000006ca03c	movk	x22, #0x9ce4, lsl #32
00000000006ca040	movk	x22, #0xcbf2, lsl #48
00000000006ca044	mov	x23, #0x1b3
00000000006ca048	movk	x23, #0x100, lsl #32
00000000006ca04c	ldrb	w9, [x0, #0x17]
00000000006ca050	sxtb	w8, w9
00000000006ca054	ldp	x10, x11, [x0]
00000000006ca058	cmp	w8, #0x0
00000000006ca05c	csel	x8, x10, x0, lt
00000000006ca060	csel	x9, x11, x9, lt
00000000006ca064	cbz	x9, 0x6ca07c
00000000006ca068	ldrb	w10, [x8], #0x1
00000000006ca06c	eor	x10, x22, x10
00000000006ca070	mul	x22, x10, x23
00000000006ca074	subs	x9, x9, #0x1
00000000006ca078	b.ne	0x6ca068
00000000006ca07c	mov	x1, x20
00000000006ca080	bl	__ZNK20IdentityScreenHasher16MakeNormalScreenERK10ccMolecule
00000000006ca084	mov	x20, x0
00000000006ca088	bl	__ZNK8ccScreen9GetBitsetEv
00000000006ca08c	mov	x21, x0
00000000006ca090	mov	x0, x20
00000000006ca094	bl	__ZNK8ccScreen9GetBitsetEv
00000000006ca098	mov	x0, x21
00000000006ca09c	mov	w1, #-0x1
00000000006ca0a0	bl	__ZNK5ccSet7NextMemEi
00000000006ca0a4	mov	x21, x0
00000000006ca0a8	cmn	w21, #0x1
00000000006ca0ac	b.eq	0x6ca0f8
00000000006ca0b0	mov	x0, x20
00000000006ca0b4	bl	__ZNK8ccScreen9GetBitsetEv
00000000006ca0b8	lsr	w8, w21, #24
00000000006ca0bc	eor	x8, x22, x8
00000000006ca0c0	mul	x8, x8, x23
00000000006ca0c4	ubfx	w9, w21, #16, #8
00000000006ca0c8	eor	x8, x8, x9
00000000006ca0cc	mul	x8, x8, x23
00000000006ca0d0	ubfx	w9, w21, #8, #8
00000000006ca0d4	eor	x8, x8, x9
00000000006ca0d8	mul	x8, x8, x23
00000000006ca0dc	and	w9, w21, #0xff
00000000006ca0e0	eor	x8, x8, x9
00000000006ca0e4	mul	x22, x8, x23
00000000006ca0e8	mov	x1, x21
00000000006ca0ec	bl	__ZNK5ccSet7NextMemEi
00000000006ca0f0	mov	x21, x0
00000000006ca0f4	b	0x6ca0a8
00000000006ca0f8	mov	x8, x19
00000000006ca0fc	ldr	x10, [x8, #0x10]!
00000000006ca100	ldur	x9, [x8, #-0x8]
00000000006ca104	cmp	x9, x10
00000000006ca108	b.hs	0x6ca118
00000000006ca10c	str	x22, [x9], #0x8
00000000006ca110	str	x9, [x19, #0x8]
00000000006ca114	b	0x6ca1a0
00000000006ca118	ldr	x0, [x19]
00000000006ca11c	sub	x11, x9, x0
00000000006ca120	asr	x21, x11, #3
00000000006ca124	add	x11, x21, #0x1
00000000006ca128	lsr	x12, x11, #61
00000000006ca12c	cbnz	x12, 0x6ca1d4
00000000006ca130	mov	x12, #0x7ffffffffffffff8
00000000006ca134	sub	x10, x10, x0
00000000006ca138	asr	x13, x10, #2
00000000006ca13c	cmp	x13, x11
00000000006ca140	csel	x11, x13, x11, hi
00000000006ca144	cmp	x10, x12
00000000006ca148	mov	x10, #0x1fffffffffffffff
00000000006ca14c	csel	x1, x11, x10, lo
00000000006ca150	cbz	x1, 0x6ca168
00000000006ca154	mov	x0, x8
00000000006ca158	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIyEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000006ca15c	mov	x8, x0
00000000006ca160	ldp	x0, x9, [x19]
00000000006ca164	b	0x6ca16c
00000000006ca168	mov	x8, #0x0
00000000006ca16c	add	x10, x8, x21, lsl #3
00000000006ca170	add	x8, x8, x1, lsl #3
00000000006ca174	mov	x11, x10
00000000006ca178	str	x22, [x11], #0x8
00000000006ca17c	cmp	x9, x0
00000000006ca180	b.eq	0x6ca190
00000000006ca184	ldr	x12, [x9, #-0x8]!
00000000006ca188	str	x12, [x10, #-0x8]!
00000000006ca18c	b	0x6ca17c
00000000006ca190	stp	x10, x11, [x19]
00000000006ca194	str	x8, [x19, #0x10]
00000000006ca198	cbz	x0, 0x6ca1a0
00000000006ca19c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006ca1a0	bl	__ZN18ThreadLocalTimeout21ThrowIfTimerIsExpiredEv
00000000006ca1a4	ldr	x8, [x20]
00000000006ca1a8	ldr	x8, [x8, #0x8]
00000000006ca1ac	mov	x0, x20
00000000006ca1b0	blr	x8
00000000006ca1b4	mov	x0, sp
00000000006ca1b8	bl	__ZN9ccFormulaD1Ev
00000000006ca1bc	ldp	x29, x30, [sp, #0x120]
00000000006ca1c0	ldp	x20, x19, [sp, #0x110]
00000000006ca1c4	ldp	x22, x21, [sp, #0x100]
00000000006ca1c8	ldp	x24, x23, [sp, #0xf0]
00000000006ca1cc	add	sp, sp, #0x130
00000000006ca1d0	ret
00000000006ca1d4	mov	x0, x19
00000000006ca1d8	bl	__ZNKSt3__16vectorIyNS_9allocatorIyEEE20__throw_length_errorB8ue170006Ev
00000000006ca1dc	brk	#0x1
00000000006ca1e0	b	0x6ca1f4
00000000006ca1e4	b	0x6ca1e8
00000000006ca1e8	mov	x19, x0
00000000006ca1ec	b	0x6ca208
00000000006ca1f0	b	0x6ca1f4
00000000006ca1f4	mov	x19, x0
00000000006ca1f8	ldr	x8, [x20]
00000000006ca1fc	ldr	x8, [x8, #0x8]
00000000006ca200	mov	x0, x20
00000000006ca204	blr	x8
00000000006ca208	mov	x0, sp
00000000006ca20c	bl	__ZN9ccFormulaD1Ev
00000000006ca210	mov	x0, x19
00000000006ca214	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `IdentityScreenHasher::IdentityScreenHasher(ccMoleculeOrReaction const&, unsigned int)`

- **符号原名**：`__ZN20IdentityScreenHasherC2ERK20ccMoleculeOrReactionj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：88 行

```asm
00000000006c93d0	sub	sp, sp, #0x40
00000000006c93d4	stp	x22, x21, [sp, #0x10]
00000000006c93d8	stp	x20, x19, [sp, #0x20]
00000000006c93dc	stp	x29, x30, [sp, #0x30]
00000000006c93e0	add	x29, sp, #0x30
00000000006c93e4	mov	x21, x1
00000000006c93e8	mov	x19, x0
00000000006c93ec	mov	x8, x0
00000000006c93f0	str	xzr, [x8, #0x38]!
00000000006c93f4	mov	x20, x0
00000000006c93f8	str	x8, [x20, #0x30]!
00000000006c93fc	str	xzr, [x0, #0x40]
00000000006c9400	movi.2d	v0, #0000000000000000
00000000006c9404	stp	q0, q0, [x0]
00000000006c9408	str	q0, [x0, #0x20]
00000000006c940c	strb	wzr, [x0, #0x48]
00000000006c9410	mov	w1, w2
00000000006c9414	add	x0, sp, #0x8
00000000006c9418	bl	__ZN18ThreadLocalTimeoutC1ENSt3__16chrono8durationIxNS0_5ratioILl1ELl1000EEEEE
00000000006c941c	mov	x0, x19
00000000006c9420	mov	x1, x21
00000000006c9424	bl	__ZN20IdentityScreenHasher14GenerateHashesERK20ccMoleculeOrReaction
00000000006c9428	mov	x0, x19
00000000006c942c	bl	__ZN20IdentityScreenHasher19SummarizeComponentsEv
00000000006c9430	add	x0, sp, #0x8
00000000006c9434	bl	__ZN18ThreadLocalTimeoutD1Ev
00000000006c9438	mov	x0, x19
00000000006c943c	ldp	x29, x30, [sp, #0x30]
00000000006c9440	ldp	x20, x19, [sp, #0x20]
00000000006c9444	ldp	x22, x21, [sp, #0x10]
00000000006c9448	add	sp, sp, #0x40
00000000006c944c	ret
00000000006c9450	mov	x22, x1
00000000006c9454	mov	x21, x0
00000000006c9458	b	0x6c946c
00000000006c945c	mov	x22, x1
00000000006c9460	mov	x21, x0
00000000006c9464	add	x0, sp, #0x8
00000000006c9468	bl	__ZN18ThreadLocalTimeoutD1Ev
00000000006c946c	cmp	w22, #0x3
00000000006c9470	b.ne	0x6c948c
00000000006c9474	mov	x0, x21
00000000006c9478	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
00000000006c947c	mov	x0, x19
00000000006c9480	bl	__ZN20IdentityScreenHasher5ResetEv
00000000006c9484	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
00000000006c9488	b	0x6c9438
00000000006c948c	cmp	w22, #0x2
00000000006c9490	b.ne	0x6c94ac
00000000006c9494	mov	x0, x21
00000000006c9498	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
00000000006c949c	mov	x0, x19
00000000006c94a0	bl	__ZN20IdentityScreenHasher5ResetEv
00000000006c94a4	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
00000000006c94a8	b	0x6c9438
00000000006c94ac	cmp	w22, #0x1
00000000006c94b0	b.ne	0x6c94f8
00000000006c94b4	mov	x0, x21
00000000006c94b8	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
00000000006c94bc	mov	x0, x19
00000000006c94c0	bl	__ZN20IdentityScreenHasher5ResetEv
00000000006c94c4	bl	0x889328 ; symbol stub for: ___cxa_rethrow
00000000006c94c8	brk	#0x1
00000000006c94cc	mov	x21, x0
00000000006c94d0	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
00000000006c94d4	b	0x6c94f8
00000000006c94d8	b	0x6c94e8
00000000006c94dc	mov	x21, x0
00000000006c94e0	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
00000000006c94e4	b	0x6c94f8
00000000006c94e8	mov	x21, x0
00000000006c94ec	b	0x6c94f8
00000000006c94f0	mov	x21, x0
00000000006c94f4	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
00000000006c94f8	ldr	x1, [x19, #0x38]
00000000006c94fc	mov	x0, x20
00000000006c9500	bl	__ZNSt3__16__treeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000006c9504	ldrsb	w8, [x19, #0x2f]
00000000006c9508	tbz	w8, #0x1f, 0x6c9514
00000000006c950c	ldr	x0, [x19, #0x18]
00000000006c9510	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006c9514	ldr	x0, [x19]
00000000006c9518	cbz	x0, 0x6c9524
00000000006c951c	str	x0, [x19, #0x8]
00000000006c9520	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006c9524	mov	x0, x21
00000000006c9528	bl	0x888b00 ; symbol stub for: __Unwind_Resume
00000000006c952c	bl	___clang_call_terminate
```

### `IdentityScreenHasher::MakeNormalScreen(ccMolecule const&) const`

- **符号原名**：`__ZNK20IdentityScreenHasher16MakeNormalScreenERK10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：46 行

```asm
00000000006c9e18	sub	sp, sp, #0x90
00000000006c9e1c	stp	x20, x19, [sp, #0x70]
00000000006c9e20	stp	x29, x30, [sp, #0x80]
00000000006c9e24	add	x29, sp, #0x80
00000000006c9e28	mov	x19, x1
00000000006c9e2c	sub	x0, x29, #0x30
00000000006c9e30	mov	w1, #0x1
00000000006c9e34	bl	__ZN15ccSearchOptionsC2Eb
00000000006c9e38	ldur	w8, [x29, #-0x30]
00000000006c9e3c	and	w8, w8, #0xfffff0ff
00000000006c9e40	stur	w8, [x29, #-0x30]
00000000006c9e44	bl	__Z27GetKCCMstVersionLatestMajorv
00000000006c9e48	mov	x2, x0
00000000006c9e4c	mov	x0, sp
00000000006c9e50	mov	w1, #0x2
00000000006c9e54	mov	w3, #0x0
00000000006c9e58	mov	w4, #-0x1
00000000006c9e5c	mov	w5, #0x0
00000000006c9e60	bl	__ZN16ScreenParametersC1E11mstFileTypetiij
00000000006c9e64	mov	w0, #0x20
00000000006c9e68	bl	0x889298 ; symbol stub for: __Znwm
00000000006c9e6c	mov	x20, x0
00000000006c9e70	mov	x3, sp
00000000006c9e74	sub	x4, x29, #0x30
00000000006c9e78	mov	x1, x19
00000000006c9e7c	mov	w2, #0x0
00000000006c9e80	mov	w5, #0x0
00000000006c9e84	mov	x6, #0x0
00000000006c9e88	mov	x7, #0x0
00000000006c9e8c	bl	__ZN8ccScreenC1ERK20ccMoleculeOrReactionNS_9QueryFlagERK16ScreenParametersRK15ccSearchOptionsNS_11ScreenFlagsEP10ScreenStatP9csTimeout
00000000006c9e90	mov	x0, sp
00000000006c9e94	bl	__ZN16ScreenParametersD1Ev
00000000006c9e98	mov	x0, x20
00000000006c9e9c	ldp	x29, x30, [sp, #0x80]
00000000006c9ea0	ldp	x20, x19, [sp, #0x70]
00000000006c9ea4	add	sp, sp, #0x90
00000000006c9ea8	ret
00000000006c9eac	mov	x19, x0
00000000006c9eb0	mov	x0, x20
00000000006c9eb4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006c9eb8	b	0x6c9ec0
00000000006c9ebc	mov	x19, x0
00000000006c9ec0	mov	x0, sp
00000000006c9ec4	bl	__ZN16ScreenParametersD1Ev
00000000006c9ec8	mov	x0, x19
00000000006c9ecc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `IdentityScreenHasher::Reset()`

- **符号原名**：`__ZN20IdentityScreenHasher5ResetEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
00000000006c980c	sub	sp, sp, #0x50
00000000006c9810	stp	x22, x21, [sp, #0x20]
00000000006c9814	stp	x20, x19, [sp, #0x30]
00000000006c9818	stp	x29, x30, [sp, #0x40]
00000000006c981c	add	x29, sp, #0x40
00000000006c9820	mov	x19, x0
00000000006c9824	ldr	x8, [x0]
00000000006c9828	str	x8, [x0, #0x8]
00000000006c982c	add	x20, x0, #0x30
00000000006c9830	mov	x21, x0
00000000006c9834	ldr	x1, [x21, #0x38]!
00000000006c9838	mov	x0, x20
00000000006c983c	bl	__ZNSt3__16__treeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000006c9840	str	x21, [x19, #0x30]
00000000006c9844	str	xzr, [x19, #0x40]
00000000006c9848	add	x0, x19, #0x18
00000000006c984c	str	xzr, [x21]
00000000006c9850	adrp	x19, 591 ; 0x918000
00000000006c9854	add	x19, x19, #0xe79 ; literal pool for: "?"
00000000006c9858	mov	x1, x19
00000000006c985c	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000006c9860	add	x0, sp, #0x8
00000000006c9864	mov	x1, x19
00000000006c9868	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006c986c	add	x1, sp, #0x8
00000000006c9870	add	x2, sp, #0x8
00000000006c9874	mov	x0, x20
00000000006c9878	bl	__ZNSt3__16__treeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEE25__emplace_unique_key_argsIS6_JS6_EEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
00000000006c987c	ldrsb	w8, [sp, #0x1f]
00000000006c9880	tbz	w8, #0x1f, 0x6c988c
00000000006c9884	ldr	x0, [sp, #0x8]
00000000006c9888	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006c988c	ldp	x29, x30, [sp, #0x40]
00000000006c9890	ldp	x20, x19, [sp, #0x30]
00000000006c9894	ldp	x22, x21, [sp, #0x20]
00000000006c9898	add	sp, sp, #0x50
00000000006c989c	ret
00000000006c98a0	mov	x19, x0
00000000006c98a4	ldrsb	w8, [sp, #0x1f]
00000000006c98a8	tbz	w8, #0x1f, 0x6c98b4
00000000006c98ac	ldr	x0, [sp, #0x8]
00000000006c98b0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006c98b4	mov	x0, x19
00000000006c98b8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `IdentityScreenHasher::GenerateHashes(ccMoleculeOrReaction const&)`

- **符号原名**：`__ZN20IdentityScreenHasher14GenerateHashesERK20ccMoleculeOrReaction`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：41 行

```asm
00000000006c953c	stp	x22, x21, [sp, #-0x30]!
00000000006c9540	stp	x20, x19, [sp, #0x10]
00000000006c9544	stp	x29, x30, [sp, #0x20]
00000000006c9548	add	x29, sp, #0x20
00000000006c954c	mov	x20, x1
00000000006c9550	mov	x19, x0
00000000006c9554	adrp	x1, 761 ; 0x9c2000
00000000006c9558	add	x1, x1, #0x98
00000000006c955c	adrp	x2, 763 ; 0x9c4000
00000000006c9560	add	x2, x2, #0x78
00000000006c9564	mov	x0, x20
00000000006c9568	mov	x3, #0x0
00000000006c956c	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000006c9570	cbz	x0, 0x6c9598
00000000006c9574	mov	w8, #0x1
00000000006c9578	strb	w8, [x19, #0x48]
00000000006c957c	ldp	x20, x21, [x0, #0xb8]
00000000006c9580	cmp	x20, x21
00000000006c9584	b.eq	0x6c95d0
00000000006c9588	ldr	x1, [x20], #0x8
00000000006c958c	mov	x0, x19
00000000006c9590	bl	__ZN20IdentityScreenHasher25GenerateHashesForMoleculeERK10ccMolecule
00000000006c9594	b	0x6c9580
00000000006c9598	adrp	x1, 761 ; 0x9c2000
00000000006c959c	add	x1, x1, #0x98
00000000006c95a0	adrp	x2, 780 ; 0x9d5000
00000000006c95a4	add	x2, x2, #0xc68
00000000006c95a8	mov	x0, x20
00000000006c95ac	mov	x3, #0x0
00000000006c95b0	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000006c95b4	cbz	x0, 0x6c95d0
00000000006c95b8	mov	x1, x0
00000000006c95bc	mov	x0, x19
00000000006c95c0	ldp	x29, x30, [sp, #0x20]
00000000006c95c4	ldp	x20, x19, [sp, #0x10]
00000000006c95c8	ldp	x22, x21, [sp], #0x30
00000000006c95cc	b	__ZN20IdentityScreenHasher25GenerateHashesForMoleculeERK10ccMolecule
00000000006c95d0	ldp	x29, x30, [sp, #0x20]
00000000006c95d4	ldp	x20, x19, [sp, #0x10]
00000000006c95d8	ldp	x22, x21, [sp], #0x30
00000000006c95dc	ret
```

### `IdentityScreenHasher::~IdentityScreenHasher()`

- **符号原名**：`__ZN20IdentityScreenHasherD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
000000000006a328	stp	x20, x19, [sp, #-0x20]!
000000000006a32c	stp	x29, x30, [sp, #0x10]
000000000006a330	add	x29, sp, #0x10
000000000006a334	mov	x19, x0
000000000006a338	add	x0, x0, #0x30
000000000006a33c	ldr	x1, [x19, #0x38]
000000000006a340	bl	__ZNSt3__16__treeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
000000000006a344	ldrsb	w8, [x19, #0x2f]
000000000006a348	tbz	w8, #0x1f, 0x6a354
000000000006a34c	ldr	x0, [x19, #0x18]
000000000006a350	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000006a354	ldr	x0, [x19]
000000000006a358	cbz	x0, 0x6a364
000000000006a35c	str	x0, [x19, #0x8]
000000000006a360	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000006a364	mov	x0, x19
000000000006a368	ldp	x29, x30, [sp, #0x10]
000000000006a36c	ldp	x20, x19, [sp], #0x20
000000000006a370	ret
```

### `IdentityScreenHasher::GenerateHashesForReaction(ccReaction const&)`

- **符号原名**：`__ZN20IdentityScreenHasher25GenerateHashesForReactionERK10ccReaction`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
00000000006c9a6c	stp	x22, x21, [sp, #-0x30]!
00000000006c9a70	stp	x20, x19, [sp, #0x10]
00000000006c9a74	stp	x29, x30, [sp, #0x20]
00000000006c9a78	add	x29, sp, #0x20
00000000006c9a7c	ldp	x20, x21, [x1, #0xb8]
00000000006c9a80	cmp	x20, x21
00000000006c9a84	b.eq	0x6c9aa0
00000000006c9a88	mov	x19, x0
00000000006c9a8c	ldr	x1, [x20], #0x8
00000000006c9a90	mov	x0, x19
00000000006c9a94	bl	__ZN20IdentityScreenHasher25GenerateHashesForMoleculeERK10ccMolecule
00000000006c9a98	cmp	x20, x21
00000000006c9a9c	b.ne	0x6c9a8c
00000000006c9aa0	ldp	x29, x30, [sp, #0x20]
00000000006c9aa4	ldp	x20, x19, [sp, #0x10]
00000000006c9aa8	ldp	x22, x21, [sp], #0x30
00000000006c9aac	ret
```


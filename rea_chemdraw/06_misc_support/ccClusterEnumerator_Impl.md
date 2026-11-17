# 类反汇编规范：`ccClusterEnumerator_Impl`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：17

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccClusterEnumerator_Impl::ccClusterEnumerator_Impl(ccMolecule const&)` | 1 | Trivial/Inline |
| `ccClusterEnumerator_Impl::~ccClusterEnumerator_Impl()` | 1 | Trivial/Inline |
| `ccClusterEnumerator_Impl::Begin(int, ccClusterEnumerator::Mode, bool)` | 298 | Complex |
| `ccClusterEnumerator_Impl::Next(ccSet&, ccCanonicalCode**)` | 321 | Complex |
| `ccClusterEnumerator_Impl::ccClusterEnumerator_Impl(ccMolecule const&)` | 123 | Complex |
| `ccClusterEnumerator_Impl::~ccClusterEnumerator_Impl()` | 26 | Medium |
| `ccClusterEnumerator_Impl::ClearStoredStates()` | 27 | Medium |
| `ccClusterEnumerator_Impl::CalculateAllMovable(ccClusterEnumerator_Impl::Config&)` | 117 | Complex |
| `ccClusterEnumerator_Impl::CreateCanonicalCode(ccClusterEnumerator_Impl::Config const&)` | 162 | Complex |
| `ccClusterEnumerator_Impl::ProcessMove(ccClusterEnumerator_Impl::Config const&, ccSet const&, int, int)` | 183 | Complex |
| `ccClusterEnumerator_Impl::ReassessMovable(ccClusterEnumerator_Impl::Config&, int, int)` | 133 | Complex |
| `ccClusterEnumerator_Impl::Config::Config(int)` | 42 | Complex |
| `ccClusterEnumerator_Impl::EncounteredPair::EncounteredPair(ccSet const&, ccSet const&)` | 35 | Complex |
| `ccClusterEnumerator_Impl::Config::~Config()` | 20 | Medium |
| `ccClusterEnumerator_Impl::Config::Config(ccClusterEnumerator_Impl::Config const&)` | 44 | Complex |
| `ccClusterEnumerator_Impl::EncounteredPair::operator<(ccClusterEnumerator_Impl::EncounteredPair const&) const` | 14 | Medium |
| `ccClusterEnumerator_Impl::EncounteredPair::EncounteredPair(ccClusterEnumerator_Impl::EncounteredPair const&)` | 18 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccClusterEnumerator_Impl::Next(ccSet&, ccCanonicalCode**)`

- **符号原名**：`__ZN24ccClusterEnumerator_Impl4NextER5ccSetPP15ccCanonicalCode`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：321 行

```asm
00000000000b3f24	stp	x28, x27, [sp, #-0x60]!
00000000000b3f28	stp	x26, x25, [sp, #0x10]
00000000000b3f2c	stp	x24, x23, [sp, #0x20]
00000000000b3f30	stp	x22, x21, [sp, #0x30]
00000000000b3f34	stp	x20, x19, [sp, #0x40]
00000000000b3f38	stp	x29, x30, [sp, #0x50]
00000000000b3f3c	add	x29, sp, #0x50
00000000000b3f40	sub	sp, sp, #0x1a0
00000000000b3f44	ldr	w8, [x0, #0x60]
00000000000b3f48	and	w8, w8, #0xfffffffe
00000000000b3f4c	cmp	w8, #0x2
00000000000b3f50	csel	x24, x2, xzr, eq
00000000000b3f54	ldrb	w8, [x0]
00000000000b3f58	cbz	w8, 0xb4300
00000000000b3f5c	mov	x19, x1
00000000000b3f60	mov	x20, x0
00000000000b3f64	ldr	x1, [x0, #0xe8]
00000000000b3f68	stp	xzr, xzr, [x29, #-0x70]
00000000000b3f6c	sturb	wzr, [x29, #-0x60]
00000000000b3f70	sub	x0, x29, #0x70
00000000000b3f74	mov	w2, #-0x1
00000000000b3f78	mov	w3, #0x0
00000000000b3f7c	bl	__ZN20ccMoleculeOrReaction14InstallTimeout7InstallERKS_ib
00000000000b3f80	ldr	x8, [x20, #0x90]
00000000000b3f84	cbz	x8, 0xb42f0
00000000000b3f88	str	xzr, [sp, #0x18]
00000000000b3f8c	add	x8, x20, #0x68
00000000000b3f90	stp	x19, x8, [sp, #0x8]
00000000000b3f94	mov	w27, #0x178
00000000000b3f98	adrp	x22, 2370 ; 0x9f5000
00000000000b3f9c	add	x22, x22, #0xca0
00000000000b3fa0	str	x24, [sp]
00000000000b3fa4	ldr	x8, [x20, #0xe8]
00000000000b3fa8	ldr	x0, [x8, #0x48]
00000000000b3fac	mov	w1, #0x0
00000000000b3fb0	bl	__ZN14csTimeout_Base9KeepGoingEb
00000000000b3fb4	cbz	w0, 0xb42f0
00000000000b3fb8	ldr	x8, [x20, #0x90]
00000000000b3fbc	mov	w9, #0x2710
00000000000b3fc0	cmp	x8, x9
00000000000b3fc4	b.hi	0xb3fd8
00000000000b3fc8	ldr	x9, [sp, #0x18]
00000000000b3fcc	sub	x9, x8, w9, sxtw
00000000000b3fd0	cmp	x9, #0x3e9
00000000000b3fd4	b.lo	0xb3ff8
00000000000b3fd8	adrp	x9, 2370 ; 0x9f5000
00000000000b3fdc	add	x9, x9, #0xbf0
00000000000b3fe0	ldr	x9, [x9]
00000000000b3fe4	cbz	x9, 0xb3ff4
00000000000b3fe8	blr	x9
00000000000b3fec	tbnz	w0, #0x0, 0xb42f0
00000000000b3ff0	ldr	x8, [x20, #0x90]
00000000000b3ff4	str	x8, [sp, #0x18]
00000000000b3ff8	ldr	x8, [x20, #0x70]
00000000000b3ffc	ldr	x9, [x20, #0x88]
00000000000b4000	lsr	x10, x9, #1
00000000000b4004	and	x10, x10, #0x7ffffffffffffff8
00000000000b4008	ldr	x21, [x8, x10]
00000000000b400c	and	x19, x9, #0xf
00000000000b4010	smaddl	x23, w19, w27, x21
00000000000b4014	ldr	x0, [x20, #0xf8]
00000000000b4018	add	x8, sp, #0xd0
00000000000b401c	mov	x1, x23
00000000000b4020	bl	__ZNK5ccAlf8Alpha_AAERK5ccSet
00000000000b4024	smaddl	x8, w19, w27, x21
00000000000b4028	add	x1, x8, #0x58
00000000000b402c	add	x8, sp, #0x78
00000000000b4030	mov	x0, x23
00000000000b4034	bl	__ZNK5ccSetorERKS_
00000000000b4038	sub	x8, x29, #0xc8
00000000000b403c	add	x0, sp, #0xd0
00000000000b4040	add	x1, sp, #0x78
00000000000b4044	bl	__ZNK5ccSetmiERKS_
00000000000b4048	add	x0, sp, #0x78
00000000000b404c	bl	__ZN5ccSetD1Ev
00000000000b4050	add	x0, sp, #0xd0
00000000000b4054	bl	__ZN5ccSetD1Ev
00000000000b4058	smaddl	x8, w19, w27, x21
00000000000b405c	add	x24, x8, #0xb0
00000000000b4060	mov	x0, x24
00000000000b4064	mov	w1, #-0x1
00000000000b4068	bl	__ZNK5ccSet7NextMemEi
00000000000b406c	mov	x25, x0
00000000000b4070	smaddl	x8, w19, w27, x21
00000000000b4074	add	x28, x8, #0x110
00000000000b4078	add	x26, x8, #0x118
00000000000b407c	cmn	w25, #0x1
00000000000b4080	b.eq	0xb41ac
00000000000b4084	ldr	x8, [x20, #0xf8]
00000000000b4088	add	x0, x8, #0x38
00000000000b408c	mov	x1, x25
00000000000b4090	bl	__ZNK10ccSetArrayixEi
00000000000b4094	mov	x1, x0
00000000000b4098	add	x8, sp, #0xd0
00000000000b409c	sub	x0, x29, #0xc8
00000000000b40a0	bl	__ZNK5ccSetmiERKS_
00000000000b40a4	ldr	x8, [x20, #0xf8]
00000000000b40a8	add	x0, x8, #0x38
00000000000b40ac	mov	x1, x25
00000000000b40b0	bl	__ZNK10ccSetArrayixEi
00000000000b40b4	mov	x1, x0
00000000000b40b8	add	x8, sp, #0x78
00000000000b40bc	sub	x0, x29, #0xc8
00000000000b40c0	bl	__ZNK5ccSetanERKS_
00000000000b40c4	add	x0, sp, #0x78
00000000000b40c8	mov	w1, #-0x1
00000000000b40cc	bl	__ZNK5ccSet7NextMemEi
00000000000b40d0	mov	x27, x0
00000000000b40d4	cmn	w27, #0x1
00000000000b40d8	b.eq	0xb412c
00000000000b40dc	ldr	x8, [x20, #0xf8]
00000000000b40e0	add	x0, x8, #0x38
00000000000b40e4	mov	x1, x27
00000000000b40e8	bl	__ZNK10ccSetArrayixEi
00000000000b40ec	mov	x1, x23
00000000000b40f0	bl	__ZNK5ccSet16IntersectionSizeERKS_
00000000000b40f4	cmp	w0, #0x1
00000000000b40f8	b.gt	0xb4108
00000000000b40fc	ldr	w8, [x20, #0x4]
00000000000b4100	cmp	w8, #0x1
00000000000b4104	b.ne	0xb4118
00000000000b4108	add	x0, sp, #0xd0
00000000000b410c	mov	x1, x27
00000000000b4110	mov	w2, #0x1
00000000000b4114	bl	__ZN5ccSet6SetMemEib
00000000000b4118	add	x0, sp, #0x78
00000000000b411c	mov	x1, x27
00000000000b4120	bl	__ZNK5ccSet7NextMemEi
00000000000b4124	mov	x27, x0
00000000000b4128	b	0xb40d4
00000000000b412c	ldr	w8, [x28]
00000000000b4130	cmp	w25, w8
00000000000b4134	b.ne	0xb4144
00000000000b4138	add	x0, sp, #0xd0
00000000000b413c	mov	x1, x26
00000000000b4140	bl	__ZN5ccSetmIERKS_
00000000000b4144	add	x0, sp, #0xd0
00000000000b4148	mov	w1, #-0x1
00000000000b414c	bl	__ZNK5ccSet7NextMemEi
00000000000b4150	mov	x27, x0
00000000000b4154	cmn	w27, #0x1
00000000000b4158	b.eq	0xb4188
00000000000b415c	add	x2, sp, #0xd0
00000000000b4160	mov	x0, x20
00000000000b4164	mov	x1, x23
00000000000b4168	mov	x3, x25
00000000000b416c	mov	x4, x27
00000000000b4170	bl	__ZN24ccClusterEnumerator_Impl11ProcessMoveERKNS_6ConfigERK5ccSetii
00000000000b4174	add	x0, sp, #0xd0
00000000000b4178	mov	x1, x27
00000000000b417c	bl	__ZNK5ccSet7NextMemEi
00000000000b4180	mov	x27, x0
00000000000b4184	b	0xb4154
00000000000b4188	add	x0, sp, #0x78
00000000000b418c	bl	__ZN5ccSetD1Ev
00000000000b4190	add	x0, sp, #0xd0
00000000000b4194	bl	__ZN5ccSetD1Ev
00000000000b4198	mov	x0, x24
00000000000b419c	mov	x1, x25
00000000000b41a0	bl	__ZNK5ccSet7NextMemEi
00000000000b41a4	mov	x25, x0
00000000000b41a8	b	0xb407c
00000000000b41ac	ldrb	w8, [x20, #0x9d]
00000000000b41b0	mov	w27, #0x178
00000000000b41b4	cbz	w8, 0xb42cc
00000000000b41b8	ldr	x25, [x20, #0x100]
00000000000b41bc	add	x8, sp, #0x78
00000000000b41c0	mov	x0, x23
00000000000b41c4	mov	x1, x24
00000000000b41c8	bl	__ZNK5ccSetmiERKS_
00000000000b41cc	add	x0, x25, #0x468
00000000000b41d0	add	x8, sp, #0xd0
00000000000b41d4	add	x1, sp, #0x78
00000000000b41d8	bl	__ZNK5ccSetanERKS_
00000000000b41dc	add	x0, sp, #0x78
00000000000b41e0	bl	__ZN5ccSetD1Ev
00000000000b41e4	ldr	x8, [x20, #0x100]
00000000000b41e8	add	x0, x8, #0x5f8
00000000000b41ec	mov	w1, #-0x1
00000000000b41f0	bl	__ZNK5ccSet7NextMemEi
00000000000b41f4	mov	x24, x0
00000000000b41f8	cmn	w24, #0x1
00000000000b41fc	b.eq	0xb42c4
00000000000b4200	ldr	x8, [x20, #0x100]
00000000000b4204	ldr	x8, [x8, #0x420]
00000000000b4208	ldr	x25, [x8, w24, sxtw #3]
00000000000b420c	add	x8, sp, #0x78
00000000000b4210	mov	x0, x25
00000000000b4214	mov	x1, x23
00000000000b4218	bl	__ZNK5ccSetanERKS_
00000000000b421c	add	x8, sp, #0x20
00000000000b4220	mov	x0, x25
00000000000b4224	mov	x1, x23
00000000000b4228	bl	__ZNK5ccSetmiERKS_
00000000000b422c	ldr	w0, [sp, #0x74]
00000000000b4230	tbz	w0, #0x1f, 0xb4240
00000000000b4234	add	x0, sp, #0x20
00000000000b4238	bl	__ZNK5ccSet14CountTotalBitsEv
00000000000b423c	str	w0, [sp, #0x74]
00000000000b4240	cmp	w0, #0x1
00000000000b4244	b.ne	0xb429c
00000000000b4248	add	x0, sp, #0x20
00000000000b424c	mov	w1, #-0x1
00000000000b4250	bl	__ZNK5ccSet7NextMemEi
00000000000b4254	mov	x25, x0
00000000000b4258	add	x0, sp, #0x78
00000000000b425c	mov	w1, #-0x1
00000000000b4260	bl	__ZNK5ccSet7NextMemEi
00000000000b4264	mov	x26, x0
00000000000b4268	cmn	w26, #0x1
00000000000b426c	b.eq	0xb429c
00000000000b4270	mov	x0, x20
00000000000b4274	mov	x1, x23
00000000000b4278	mov	x2, x22
00000000000b427c	mov	x3, x26
00000000000b4280	mov	x4, x25
00000000000b4284	bl	__ZN24ccClusterEnumerator_Impl11ProcessMoveERKNS_6ConfigERK5ccSetii
00000000000b4288	add	x0, sp, #0x78
00000000000b428c	mov	x1, x26
00000000000b4290	bl	__ZNK5ccSet7NextMemEi
00000000000b4294	mov	x26, x0
00000000000b4298	b	0xb4268
00000000000b429c	add	x0, sp, #0x20
00000000000b42a0	bl	__ZN5ccSetD1Ev
00000000000b42a4	add	x0, sp, #0x78
00000000000b42a8	bl	__ZN5ccSetD1Ev
00000000000b42ac	ldr	x8, [x20, #0x100]
00000000000b42b0	add	x0, x8, #0x5f8
00000000000b42b4	mov	x1, x24
00000000000b42b8	bl	__ZNK5ccSet7NextMemEi
00000000000b42bc	mov	x24, x0
00000000000b42c0	b	0xb41f8
00000000000b42c4	add	x0, sp, #0xd0
00000000000b42c8	bl	__ZN5ccSetD1Ev
00000000000b42cc	smaddl	x8, w19, w27, x21
00000000000b42d0	ldrb	w8, [x8, #0x108]
00000000000b42d4	cbz	w8, 0xb4328
00000000000b42d8	ldr	x0, [sp, #0x10]
00000000000b42dc	bl	__ZNSt3__15dequeIN24ccClusterEnumerator_Impl6ConfigENS_9allocatorIS2_EEE9pop_frontEv
00000000000b42e0	sub	x0, x29, #0xc8
00000000000b42e4	bl	__ZN5ccSetD1Ev
00000000000b42e8	ldr	x8, [x20, #0x90]
00000000000b42ec	cbnz	x8, 0xb3fa4
00000000000b42f0	mov	w19, #0x0
00000000000b42f4	sub	x0, x29, #0x70
00000000000b42f8	bl	__ZN20ccMoleculeOrReaction14InstallTimeout20RestorePreviousStateEv
00000000000b42fc	b	0xb4304
00000000000b4300	mov	w19, #0x0
00000000000b4304	mov	x0, x19
00000000000b4308	add	sp, sp, #0x1a0
; ... (truncated 71 instructions)
```

### `ccClusterEnumerator_Impl::Begin(int, ccClusterEnumerator::Mode, bool)`

- **符号原名**：`__ZN24ccClusterEnumerator_Impl5BeginEiN19ccClusterEnumerator4ModeEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：298 行

```asm
00000000000b3a74	stp	x28, x27, [sp, #-0x60]!
00000000000b3a78	stp	x26, x25, [sp, #0x10]
00000000000b3a7c	stp	x24, x23, [sp, #0x20]
00000000000b3a80	stp	x22, x21, [sp, #0x30]
00000000000b3a84	stp	x20, x19, [sp, #0x40]
00000000000b3a88	stp	x29, x30, [sp, #0x50]
00000000000b3a8c	add	x29, sp, #0x50
00000000000b3a90	sub	sp, sp, #0x3a0
00000000000b3a94	mov	x19, x3
00000000000b3a98	mov	x22, x2
00000000000b3a9c	mov	x23, x1
00000000000b3aa0	mov	x20, x0
00000000000b3aa4	add	x21, x0, #0x68
00000000000b3aa8	ldr	x8, [x0, #0x90]
00000000000b3aac	cbz	x8, 0xb3ac0
00000000000b3ab0	mov	x0, x21
00000000000b3ab4	bl	__ZNSt3__15dequeIN24ccClusterEnumerator_Impl6ConfigENS_9allocatorIS2_EEE9pop_frontEv
00000000000b3ab8	ldr	x8, [x20, #0x90]
00000000000b3abc	cbnz	x8, 0xb3ab0
00000000000b3ac0	str	w23, [x20, #0x4]
00000000000b3ac4	cbz	w23, 0xb3e54
00000000000b3ac8	ldrb	w8, [x20]
00000000000b3acc	cbz	w8, 0xb3e54
00000000000b3ad0	str	w22, [x20, #0x60]
00000000000b3ad4	ldr	x22, [x20, #0x100]
00000000000b3ad8	ldr	w0, [x22, #0x64c]
00000000000b3adc	tbz	w0, #0x1f, 0xb3aec
00000000000b3ae0	add	x0, x22, #0x5f8
00000000000b3ae4	bl	__ZNK5ccSet14CountTotalBitsEv
00000000000b3ae8	str	w0, [x22, #0x64c]
00000000000b3aec	cmp	w0, #0x1
00000000000b3af0	b.lt	0xb3b08
00000000000b3af4	ldr	w8, [x20, #0x4]
00000000000b3af8	ldr	w9, [x20, #0x98]
00000000000b3afc	cmp	w8, w9
00000000000b3b00	cset	w8, ge
00000000000b3b04	b	0xb3b0c
00000000000b3b08	mov	w8, #0x0
00000000000b3b0c	strb	w8, [x20, #0x9c]
00000000000b3b10	ldr	x22, [x20, #0x100]
00000000000b3b14	ldr	w0, [x22, #0x64c]
00000000000b3b18	tbz	w0, #0x1f, 0xb3b28
00000000000b3b1c	add	x0, x22, #0x5f8
00000000000b3b20	bl	__ZNK5ccSet14CountTotalBitsEv
00000000000b3b24	str	w0, [x22, #0x64c]
00000000000b3b28	cmp	w0, #0x1
00000000000b3b2c	b.lt	0xb3b48
00000000000b3b30	ldr	w8, [x20, #0x4]
00000000000b3b34	ldr	w9, [x20, #0x98]
00000000000b3b38	sub	w9, w9, #0x1
00000000000b3b3c	cmp	w8, w9
00000000000b3b40	cset	w8, ge
00000000000b3b44	b	0xb3b4c
00000000000b3b48	mov	w8, #0x0
00000000000b3b4c	strb	w8, [x20, #0x9d]
00000000000b3b50	mov	x0, x20
00000000000b3b54	bl	__ZN24ccClusterEnumerator_Impl17ClearStoredStatesEv
00000000000b3b58	ldr	x0, [x20, #0xf0]
00000000000b3b5c	bl	__ZNK5ccAdj11GetFragInfoEv
00000000000b3b60	ldr	w8, [x0, #0x48]
00000000000b3b64	cmp	w8, #0x1
00000000000b3b68	b.lt	0xb3e54
00000000000b3b6c	mov	w22, #0x0
00000000000b3b70	add	x8, sp, #0x220
00000000000b3b74	add	x23, x8, #0x58
00000000000b3b78	add	x8, x20, #0xb8
00000000000b3b7c	str	x8, [sp, #0x8]
00000000000b3b80	add	x26, x20, #0xa0
00000000000b3b84	add	x27, x20, #0xd0
00000000000b3b88	add	x8, sp, #0x10
00000000000b3b8c	add	x25, x8, #0x58
00000000000b3b90	ldr	w1, [x20, #0x108]
00000000000b3b94	add	x0, sp, #0x220
00000000000b3b98	bl	__ZN24ccClusterEnumerator_Impl6ConfigC2Ei
00000000000b3b9c	ldr	x0, [x20, #0xf0]
00000000000b3ba0	bl	__ZNK5ccAdj11GetFragInfoEv
00000000000b3ba4	add	x0, x0, #0x18
00000000000b3ba8	mov	x1, x22
00000000000b3bac	bl	__ZNK10ccSetArrayixEi
00000000000b3bb0	mov	x1, x0
00000000000b3bb4	add	x0, sp, #0x1c8
00000000000b3bb8	bl	__ZN5ccSetC1ERKS_
00000000000b3bbc	cbz	w19, 0xb3be4
00000000000b3bc0	ldr	x0, [x20, #0xe8]
00000000000b3bc4	bl	__ZNK10ccMolecule14GetValenceInfoEv
00000000000b3bc8	bl	__ZNK5ccVal13HydrogenAtomsEv
00000000000b3bcc	mov	x1, x0
00000000000b3bd0	mov	x0, x23
00000000000b3bd4	bl	__ZN5ccSetaSERKS_
00000000000b3bd8	add	x0, sp, #0x1c8
00000000000b3bdc	mov	x1, x23
00000000000b3be0	bl	__ZN5ccSetmIERKS_
00000000000b3be4	ldr	w24, [x20, #0x4]
00000000000b3be8	ldr	w0, [sp, #0x21c]
00000000000b3bec	tbz	w0, #0x1f, 0xb3bfc
00000000000b3bf0	add	x0, sp, #0x1c8
00000000000b3bf4	bl	__ZNK5ccSet14CountTotalBitsEv
00000000000b3bf8	str	w0, [sp, #0x21c]
00000000000b3bfc	cmp	w24, w0
00000000000b3c00	b.gt	0xb3e10
00000000000b3c04	add	x0, sp, #0x1c8
00000000000b3c08	mov	w1, #-0x1
00000000000b3c0c	bl	__ZNK5ccSet7NextMemEi
00000000000b3c10	mov	x1, x0
00000000000b3c14	add	x0, sp, #0x220
00000000000b3c18	mov	w2, #0x1
00000000000b3c1c	bl	__ZN5ccSet6SetMemEib
00000000000b3c20	add	x0, sp, #0x170
00000000000b3c24	add	x1, sp, #0x220
00000000000b3c28	bl	__ZN5ccSetC1ERKS_
00000000000b3c2c	ldr	w0, [sp, #0x274]
00000000000b3c30	tbz	w0, #0x1f, 0xb3c40
00000000000b3c34	add	x0, sp, #0x220
00000000000b3c38	bl	__ZNK5ccSet14CountTotalBitsEv
00000000000b3c3c	str	w0, [sp, #0x274]
00000000000b3c40	ldr	w8, [x20, #0x4]
00000000000b3c44	cmp	w0, w8
00000000000b3c48	b.ge	0xb3d2c
00000000000b3c4c	ldr	w8, [sp, #0x1c0]
00000000000b3c50	cmn	w8, #0x1
00000000000b3c54	b.eq	0xb3e3c
00000000000b3c58	ldr	x0, [x20, #0xf8]
00000000000b3c5c	add	x8, sp, #0xc0
00000000000b3c60	add	x1, sp, #0x170
00000000000b3c64	bl	__ZNK5ccAlf8Alpha_AAERK5ccSet
00000000000b3c68	add	x8, sp, #0x118
00000000000b3c6c	add	x0, sp, #0xc0
00000000000b3c70	add	x1, sp, #0x1c8
00000000000b3c74	bl	__ZNK5ccSetanERKS_
00000000000b3c78	add	x8, sp, #0x10
00000000000b3c7c	add	x0, sp, #0x118
00000000000b3c80	add	x1, sp, #0x220
00000000000b3c84	bl	__ZNK5ccSetmiERKS_
00000000000b3c88	add	x0, sp, #0x118
00000000000b3c8c	bl	__ZN5ccSetD1Ev
00000000000b3c90	add	x0, sp, #0xc0
00000000000b3c94	bl	__ZN5ccSetD1Ev
00000000000b3c98	ldr	w28, [sp, #0x274]
00000000000b3c9c	tbz	w28, #0x1f, 0xb3cb0
00000000000b3ca0	add	x0, sp, #0x220
00000000000b3ca4	bl	__ZNK5ccSet14CountTotalBitsEv
00000000000b3ca8	mov	x28, x0
00000000000b3cac	str	w0, [sp, #0x274]
00000000000b3cb0	ldr	w0, [sp, #0x64]
00000000000b3cb4	tbz	w0, #0x1f, 0xb3cc4
00000000000b3cb8	add	x0, sp, #0x10
00000000000b3cbc	bl	__ZNK5ccSet14CountTotalBitsEv
00000000000b3cc0	str	w0, [sp, #0x64]
00000000000b3cc4	ldr	w24, [x20, #0x4]
00000000000b3cc8	add	w8, w0, w28
00000000000b3ccc	cmp	w8, w24
00000000000b3cd0	b.le	0xb3d08
00000000000b3cd4	ldr	w0, [sp, #0x274]
00000000000b3cd8	tbz	w0, #0x1f, 0xb3ce8
00000000000b3cdc	add	x0, sp, #0x220
00000000000b3ce0	bl	__ZNK5ccSet14CountTotalBitsEv
00000000000b3ce4	str	w0, [sp, #0x274]
00000000000b3ce8	sub	w1, w24, w0
00000000000b3cec	add	x0, sp, #0x10
00000000000b3cf0	bl	__ZNK5ccSet13FindNthSetBitEi
00000000000b3cf4	add	w1, w0, #0x1
00000000000b3cf8	add	x0, sp, #0x10
00000000000b3cfc	mov	w2, #0x1
00000000000b3d00	bl	__ZN5ccSet11ClearBeyondEib
00000000000b3d04	b	0xb3d14
00000000000b3d08	add	x0, sp, #0x170
00000000000b3d0c	add	x1, sp, #0x10
00000000000b3d10	bl	__ZN5ccSetaSERKS_
00000000000b3d14	add	x0, sp, #0x220
00000000000b3d18	add	x1, sp, #0x10
00000000000b3d1c	bl	__ZN5ccSetpLERKS_
00000000000b3d20	add	x0, sp, #0x10
00000000000b3d24	bl	__ZN5ccSetD1Ev
00000000000b3d28	b	0xb3c2c
00000000000b3d2c	add	x1, sp, #0x220
00000000000b3d30	mov	x0, x20
00000000000b3d34	bl	__ZN24ccClusterEnumerator_Impl19CalculateAllMovableERNS_6ConfigE
00000000000b3d38	add	x1, sp, #0x220
00000000000b3d3c	mov	x0, x21
00000000000b3d40	bl	__ZNSt3__15dequeIN24ccClusterEnumerator_Impl6ConfigENS_9allocatorIS2_EEE9push_backERKS2_
00000000000b3d44	ldr	w8, [x20, #0x60]
00000000000b3d48	cmp	w8, #0x1
00000000000b3d4c	b.hi	0xb3d60
00000000000b3d50	add	x1, sp, #0x220
00000000000b3d54	mov	x0, x26
00000000000b3d58	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
00000000000b3d5c	b	0xb3dd8
00000000000b3d60	add	x1, sp, #0x220
00000000000b3d64	mov	x0, x20
00000000000b3d68	bl	__ZN24ccClusterEnumerator_Impl19CreateCanonicalCodeERKNS_6ConfigE
00000000000b3d6c	mov	x28, x0
00000000000b3d70	bl	__ZNK10ccSerCtOut21TextualRepresentationEv
00000000000b3d74	mov	x1, x0
00000000000b3d78	ldr	x0, [sp, #0x8]
00000000000b3d7c	mov	x2, x1
00000000000b3d80	bl	__ZNSt3__16__treeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEE25__emplace_unique_key_argsIS6_JRKS6_EEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
00000000000b3d84	ldr	w8, [x20, #0x60]
00000000000b3d88	and	w8, w8, #0xfffffffe
00000000000b3d8c	cmp	w8, #0x2
00000000000b3d90	b.ne	0xb3dc4
00000000000b3d94	ldp	x9, x8, [x20, #0x88]
00000000000b3d98	add	x8, x8, x9
00000000000b3d9c	sub	x8, x8, #0x1
00000000000b3da0	ldr	x9, [x20, #0x70]
00000000000b3da4	lsr	x10, x8, #1
00000000000b3da8	and	x10, x10, #0x7ffffffffffffff8
00000000000b3dac	ldr	x9, [x9, x10]
00000000000b3db0	and	x8, x8, #0xf
00000000000b3db4	mov	w10, #0x178
00000000000b3db8	smaddl	x8, w8, w10, x9
00000000000b3dbc	str	x28, [x8, #0x170]
00000000000b3dc0	b	0xb3dd8
00000000000b3dc4	cbz	x28, 0xb3dd8
00000000000b3dc8	ldr	x8, [x28]
00000000000b3dcc	ldr	x8, [x8, #0x8]
00000000000b3dd0	mov	x0, x28
00000000000b3dd4	blr	x8
00000000000b3dd8	add	x0, sp, #0x10
00000000000b3ddc	add	x1, sp, #0x220
00000000000b3de0	mov	x2, x23
00000000000b3de4	bl	__ZN24ccClusterEnumerator_Impl15EncounteredPairC2ERK5ccSetS3_
00000000000b3de8	add	x1, sp, #0x10
00000000000b3dec	add	x2, sp, #0x10
00000000000b3df0	mov	x0, x27
00000000000b3df4	bl	__ZNSt3__16__treeIN24ccClusterEnumerator_Impl15EncounteredPairENS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000b3df8	mov	x0, x25
00000000000b3dfc	bl	__ZN5ccSetD1Ev
00000000000b3e00	add	x0, sp, #0x10
00000000000b3e04	bl	__ZN5ccSetD1Ev
00000000000b3e08	add	x0, sp, #0x170
00000000000b3e0c	bl	__ZN5ccSetD1Ev
00000000000b3e10	add	x0, sp, #0x1c8
00000000000b3e14	bl	__ZN5ccSetD1Ev
00000000000b3e18	add	x0, sp, #0x220
00000000000b3e1c	bl	__ZN24ccClusterEnumerator_Impl6ConfigD2Ev
00000000000b3e20	add	w22, w22, #0x1
00000000000b3e24	ldr	x0, [x20, #0xf0]
00000000000b3e28	bl	__ZNK5ccAdj11GetFragInfoEv
00000000000b3e2c	ldr	w8, [x0, #0x48]
00000000000b3e30	cmp	w22, w8
00000000000b3e34	b.lt	0xb3b90
00000000000b3e38	b	0xb3e54
00000000000b3e3c	add	x0, sp, #0x170
00000000000b3e40	bl	__ZN5ccSetD1Ev
00000000000b3e44	add	x0, sp, #0x1c8
00000000000b3e48	bl	__ZN5ccSetD1Ev
00000000000b3e4c	add	x0, sp, #0x220
00000000000b3e50	bl	__ZN24ccClusterEnumerator_Impl6ConfigD2Ev
00000000000b3e54	add	sp, sp, #0x3a0
00000000000b3e58	ldp	x29, x30, [sp, #0x50]
; ... (truncated 48 instructions)
```

### `ccClusterEnumerator_Impl::ProcessMove(ccClusterEnumerator_Impl::Config const&, ccSet const&, int, int)`

- **符号原名**：`__ZN24ccClusterEnumerator_Impl11ProcessMoveERKNS_6ConfigERK5ccSetii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：183 行

```asm
00000000000b4bc0	stp	x28, x27, [sp, #-0x50]!
00000000000b4bc4	stp	x24, x23, [sp, #0x10]
00000000000b4bc8	stp	x22, x21, [sp, #0x20]
00000000000b4bcc	stp	x20, x19, [sp, #0x30]
00000000000b4bd0	stp	x29, x30, [sp, #0x40]
00000000000b4bd4	add	x29, sp, #0x40
00000000000b4bd8	sub	sp, sp, #0x230
00000000000b4bdc	mov	x20, x4
00000000000b4be0	mov	x21, x3
00000000000b4be4	mov	x22, x2
00000000000b4be8	mov	x19, x0
00000000000b4bec	add	x0, sp, #0xb8
00000000000b4bf0	bl	__ZN24ccClusterEnumerator_Impl6ConfigC2ERKS0_
00000000000b4bf4	str	xzr, [sp, #0x228]
00000000000b4bf8	ldr	x8, [x19, #0x100]
00000000000b4bfc	add	x0, x8, #0x468
00000000000b4c00	mov	x1, x21
00000000000b4c04	bl	__ZNK5ccSet5IsMemEi
00000000000b4c08	tbnz	w0, #0x0, 0xb4c20
00000000000b4c0c	add	x8, sp, #0xb8
00000000000b4c10	add	x0, x8, #0x58
00000000000b4c14	mov	x1, x21
00000000000b4c18	mov	w2, #0x1
00000000000b4c1c	bl	__ZN5ccSet6SetMemEib
00000000000b4c20	add	x0, sp, #0xb8
00000000000b4c24	mov	x1, x20
00000000000b4c28	mov	w2, #0x1
00000000000b4c2c	bl	__ZN5ccSet6SetMemEib
00000000000b4c30	add	x0, sp, #0xb8
00000000000b4c34	mov	x1, x21
00000000000b4c38	mov	w2, #0x0
00000000000b4c3c	bl	__ZN5ccSet6SetMemEib
00000000000b4c40	ldr	w24, [x22, #0x50]
00000000000b4c44	cmn	w24, #0x1
00000000000b4c48	b.ne	0xb4c5c
00000000000b4c4c	ldr	x0, [x19, #0xf0]
00000000000b4c50	add	x1, sp, #0xb8
00000000000b4c54	bl	__ZNK5ccAdj17AtomsAreConnectedERK5ccSet
00000000000b4c58	tbz	w0, #0x0, 0xb4e14
00000000000b4c5c	add	x8, sp, #0xb8
00000000000b4c60	add	x2, x8, #0x58
00000000000b4c64	add	x0, sp, #0x8
00000000000b4c68	add	x1, sp, #0xb8
00000000000b4c6c	bl	__ZN24ccClusterEnumerator_Impl15EncounteredPairC2ERK5ccSetS3_
00000000000b4c70	add	x23, x19, #0xd0
00000000000b4c74	add	x1, sp, #0x8
00000000000b4c78	mov	x0, x23
00000000000b4c7c	bl	__ZNSt3__16__treeIN24ccClusterEnumerator_Impl15EncounteredPairENS_4lessIS2_EENS_9allocatorIS2_EEE4findIS2_EENS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000000b4c80	add	x8, x19, #0xd8
00000000000b4c84	cmp	x8, x0
00000000000b4c88	b.ne	0xb4e00
00000000000b4c8c	add	x1, sp, #0x8
00000000000b4c90	add	x2, sp, #0x8
00000000000b4c94	mov	x0, x23
00000000000b4c98	bl	__ZNSt3__16__treeIN24ccClusterEnumerator_Impl15EncounteredPairENS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000b4c9c	str	w20, [sp, #0x1c8]
00000000000b4ca0	add	x8, sp, #0xb8
00000000000b4ca4	add	x23, x8, #0x118
00000000000b4ca8	mov	x0, x23
00000000000b4cac	mov	x1, x22
00000000000b4cb0	bl	__ZN5ccSetaSERKS_
00000000000b4cb4	mov	x0, x23
00000000000b4cb8	mov	x1, x21
00000000000b4cbc	mov	w2, #0x1
00000000000b4cc0	bl	__ZN5ccSet6SetMemEib
00000000000b4cc4	mov	x0, x23
00000000000b4cc8	mov	x1, x20
00000000000b4ccc	mov	w2, #0x0
00000000000b4cd0	bl	__ZN5ccSet6SetMemEib
00000000000b4cd4	cmn	w24, #0x1
00000000000b4cd8	b.eq	0xb4cf4
00000000000b4cdc	add	x1, sp, #0xb8
00000000000b4ce0	mov	x0, x19
00000000000b4ce4	mov	x2, x21
00000000000b4ce8	mov	x3, x20
00000000000b4cec	bl	__ZN24ccClusterEnumerator_Impl15ReassessMovableERNS_6ConfigEii
00000000000b4cf0	b	0xb4d00
00000000000b4cf4	add	x1, sp, #0xb8
00000000000b4cf8	mov	x0, x19
00000000000b4cfc	bl	__ZN24ccClusterEnumerator_Impl19CalculateAllMovableERNS_6ConfigE
00000000000b4d00	ldr	w8, [x19, #0x60]
00000000000b4d04	cmp	w8, #0x1
00000000000b4d08	b.hi	0xb4d48
00000000000b4d0c	mov	x20, x19
00000000000b4d10	ldp	x21, x22, [x20, #0xa0]!
00000000000b4d14	cmp	x21, x22
00000000000b4d18	b.eq	0xb4d88
00000000000b4d1c	add	x1, sp, #0xb8
00000000000b4d20	mov	x0, x21
00000000000b4d24	bl	__ZNK5ccSeteqERKS_
00000000000b4d28	tbnz	w0, #0x0, 0xb4d3c
00000000000b4d2c	add	x21, x21, #0x58
00000000000b4d30	cmp	x21, x22
00000000000b4d34	b.ne	0xb4d1c
00000000000b4d38	mov	x21, x22
00000000000b4d3c	mov	x8, x21
00000000000b4d40	ldr	x21, [x19, #0xa8]
00000000000b4d44	b	0xb4d8c
00000000000b4d48	strb	wzr, [sp, #0x1c0]
00000000000b4d4c	add	x1, sp, #0xb8
00000000000b4d50	mov	x0, x19
00000000000b4d54	bl	__ZN24ccClusterEnumerator_Impl19CreateCanonicalCodeERKNS_6ConfigE
00000000000b4d58	mov	x20, x0
00000000000b4d5c	bl	__ZNK10ccSerCtOut21TextualRepresentationEv
00000000000b4d60	mov	x1, x0
00000000000b4d64	add	x21, x19, #0xb8
00000000000b4d68	mov	x0, x21
00000000000b4d6c	bl	__ZNSt3__16__treeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEE4findIS6_EENS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEERKT_
00000000000b4d70	add	x8, x19, #0xc0
00000000000b4d74	cmp	x8, x0
00000000000b4d78	b.eq	0xb4dac
00000000000b4d7c	mov	w8, #0x1
00000000000b4d80	strb	w8, [sp, #0x1c0]
00000000000b4d84	b	0xb4ddc
00000000000b4d88	mov	x8, x21
00000000000b4d8c	cmp	x8, x21
00000000000b4d90	cset	w8, ne
00000000000b4d94	strb	w8, [sp, #0x1c0]
00000000000b4d98	b.ne	0xb4df0
00000000000b4d9c	add	x1, sp, #0xb8
00000000000b4da0	mov	x0, x20
00000000000b4da4	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
00000000000b4da8	b	0xb4df0
00000000000b4dac	mov	x0, x20
00000000000b4db0	bl	__ZNK10ccSerCtOut21TextualRepresentationEv
00000000000b4db4	mov	x1, x0
00000000000b4db8	mov	x0, x21
00000000000b4dbc	mov	x2, x1
00000000000b4dc0	bl	__ZNSt3__16__treeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEE25__emplace_unique_key_argsIS6_JRKS6_EEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
00000000000b4dc4	ldr	w8, [x19, #0x60]
00000000000b4dc8	and	w8, w8, #0xfffffffe
00000000000b4dcc	cmp	w8, #0x2
00000000000b4dd0	b.ne	0xb4ddc
00000000000b4dd4	str	x20, [sp, #0x228]
00000000000b4dd8	b	0xb4df0
00000000000b4ddc	cbz	x20, 0xb4df0
00000000000b4de0	ldr	x8, [x20]
00000000000b4de4	ldr	x8, [x8, #0x8]
00000000000b4de8	mov	x0, x20
00000000000b4dec	blr	x8
00000000000b4df0	add	x0, x19, #0x68
00000000000b4df4	add	x1, sp, #0xb8
00000000000b4df8	bl	__ZNSt3__15dequeIN24ccClusterEnumerator_Impl6ConfigENS_9allocatorIS2_EEE9push_backERKS2_
00000000000b4dfc	str	xzr, [sp, #0x228]
00000000000b4e00	add	x8, sp, #0x8
00000000000b4e04	add	x0, x8, #0x58
00000000000b4e08	bl	__ZN5ccSetD1Ev
00000000000b4e0c	add	x0, sp, #0x8
00000000000b4e10	bl	__ZN5ccSetD1Ev
00000000000b4e14	add	x0, sp, #0xb8
00000000000b4e18	bl	__ZN24ccClusterEnumerator_Impl6ConfigD2Ev
00000000000b4e1c	add	sp, sp, #0x230
00000000000b4e20	ldp	x29, x30, [sp, #0x40]
00000000000b4e24	ldp	x20, x19, [sp, #0x30]
00000000000b4e28	ldp	x22, x21, [sp, #0x20]
00000000000b4e2c	ldp	x24, x23, [sp, #0x10]
00000000000b4e30	ldp	x28, x27, [sp], #0x50
00000000000b4e34	ret
00000000000b4e38	b	0xb4e40
00000000000b4e3c	b	0xb4e6c
00000000000b4e40	mov	x19, x0
00000000000b4e44	cbz	x20, 0xb4e70
00000000000b4e48	ldr	x8, [x20]
00000000000b4e4c	ldr	x8, [x8, #0x8]
00000000000b4e50	mov	x0, x20
00000000000b4e54	blr	x8
00000000000b4e58	b	0xb4e70
00000000000b4e5c	b	0xb4e88
00000000000b4e60	b	0xb4e6c
00000000000b4e64	b	0xb4e88
00000000000b4e68	b	0xb4e6c
00000000000b4e6c	mov	x19, x0
00000000000b4e70	add	x8, sp, #0x8
00000000000b4e74	add	x0, x8, #0x58
00000000000b4e78	bl	__ZN5ccSetD1Ev
00000000000b4e7c	add	x0, sp, #0x8
00000000000b4e80	bl	__ZN5ccSetD1Ev
00000000000b4e84	b	0xb4e8c
00000000000b4e88	mov	x19, x0
00000000000b4e8c	add	x0, sp, #0xb8
00000000000b4e90	bl	__ZN24ccClusterEnumerator_Impl6ConfigD2Ev
00000000000b4e94	mov	x0, x19
00000000000b4e98	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccClusterEnumerator_Impl::CreateCanonicalCode(ccClusterEnumerator_Impl::Config const&)`

- **符号原名**：`__ZN24ccClusterEnumerator_Impl19CreateCanonicalCodeERKNS_6ConfigE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：162 行

```asm
00000000000b4938	sub	sp, sp, #0xc0
00000000000b493c	stp	x24, x23, [sp, #0x80]
00000000000b4940	stp	x22, x21, [sp, #0x90]
00000000000b4944	stp	x20, x19, [sp, #0xa0]
00000000000b4948	stp	x29, x30, [sp, #0xb0]
00000000000b494c	add	x29, sp, #0xb0
00000000000b4950	mov	x21, x1
00000000000b4954	mov	x20, x0
00000000000b4958	ldr	w8, [x0, #0x60]
00000000000b495c	cmp	w8, #0x3
00000000000b4960	b.eq	0xb49d8
00000000000b4964	cmp	w8, #0x2
00000000000b4968	b.ne	0xb4aa8
00000000000b496c	ldr	x0, [x20, #0xe8]
00000000000b4970	ldr	x8, [x0]
00000000000b4974	ldr	x8, [x8, #0x130]
00000000000b4978	blr	x8
00000000000b497c	mov	x2, x0
00000000000b4980	add	x0, sp, #0x10
00000000000b4984	mov	w1, #0x1
00000000000b4988	bl	__ZN10ccSetArrayC1Eii
00000000000b498c	add	x0, sp, #0x10
00000000000b4990	mov	w1, #0x0
00000000000b4994	bl	__ZN10ccSetArrayixEi
00000000000b4998	mov	x1, x21
00000000000b499c	bl	__ZN5ccSetaSERKS_
00000000000b49a0	mov	w0, #0x20
00000000000b49a4	bl	0x889298 ; symbol stub for: __Znwm
00000000000b49a8	mov	x21, x0
00000000000b49ac	ldr	x1, [x20, #0xe8]
00000000000b49b0	add	x6, sp, #0x10
00000000000b49b4	mov	w2, #0x0
00000000000b49b8	mov	x3, #0x0
00000000000b49bc	mov	x4, #0x0
00000000000b49c0	mov	w5, #0x0
00000000000b49c4	mov	w7, #0x1
00000000000b49c8	bl	__ZN15ccCanonicalCodeC1ERK10ccMoleculejPK5ccSetS5_tPK10ccSetArrayb
00000000000b49cc	add	x0, sp, #0x10
00000000000b49d0	bl	__ZN10ccSetArrayD1Ev
00000000000b49d4	b	0xb4b18
00000000000b49d8	stp	xzr, xzr, [x29, #-0x48]
00000000000b49dc	stur	xzr, [x29, #-0x38]
00000000000b49e0	mov	w0, #0x118
00000000000b49e4	bl	0x889298 ; symbol stub for: __Znwm
00000000000b49e8	mov	x19, x0
00000000000b49ec	ldr	x1, [x20, #0xe8]
00000000000b49f0	strb	wzr, [sp]
00000000000b49f4	sub	x5, x29, #0x48
00000000000b49f8	mov	x2, x21
00000000000b49fc	mov	x3, #0x0
00000000000b4a00	mov	x4, #0x0
00000000000b4a04	mov	x6, #0x0
00000000000b4a08	mov	x7, #0x0
00000000000b4a0c	bl	__ZN10ccMoleculeC1ERKS_RK5ccSetPS3_PNSt3__16vectorIiNS6_9allocatorIiEEEESB_SB_SB_b
00000000000b4a10	mov	x0, x19
00000000000b4a14	mov	w1, #0x1
00000000000b4a18	bl	__ZNK10ccMolecule29GetCyclicallyAlternatingBondsEb
00000000000b4a1c	mov	x1, x0
00000000000b4a20	add	x0, sp, #0x10
00000000000b4a24	bl	__ZN5ccSetC1ERKS_
00000000000b4a28	mov	x21, #0x0
00000000000b4a2c	mov	w23, #0x6
00000000000b4a30	ldr	x0, [x20, #0xe8]
00000000000b4a34	ldr	x8, [x0]
00000000000b4a38	ldr	x8, [x8, #0x138]
00000000000b4a3c	blr	x8
00000000000b4a40	cmp	x21, w0, sxtw
00000000000b4a44	b.ge	0xb4ab0
00000000000b4a48	ldr	x0, [x20, #0xe8]
00000000000b4a4c	mov	x1, x21
00000000000b4a50	bl	__ZNK10ccMolecule27IsBondCyclicallyAlternatingEi
00000000000b4a54	cbz	w0, 0xb4aa0
00000000000b4a58	ldur	x8, [x29, #-0x48]
00000000000b4a5c	ldr	w22, [x8, x21, lsl #2]
00000000000b4a60	cmn	w22, #0x1
00000000000b4a64	b.eq	0xb4aa0
00000000000b4a68	add	x0, sp, #0x10
00000000000b4a6c	mov	x1, x22
00000000000b4a70	bl	__ZNK5ccSet5IsMemEi
00000000000b4a74	tbnz	w0, #0x0, 0xb4aa0
00000000000b4a78	ldr	x8, [x19]
00000000000b4a7c	ldr	x8, [x8, #0x1a0]
00000000000b4a80	mov	x0, x19
00000000000b4a84	mov	x1, x22
00000000000b4a88	blr	x8
00000000000b4a8c	str	w23, [x0, #0x1c]
00000000000b4a90	ldr	x8, [x19]
00000000000b4a94	ldr	x8, [x8, #0x28]
00000000000b4a98	mov	x0, x19
00000000000b4a9c	blr	x8
00000000000b4aa0	add	x21, x21, #0x1
00000000000b4aa4	b	0xb4a30
00000000000b4aa8	mov	x21, #0x0
00000000000b4aac	b	0xb4b18
00000000000b4ab0	ldr	x8, [x19]
00000000000b4ab4	ldr	x8, [x8, #0x98]
00000000000b4ab8	mov	x0, x19
00000000000b4abc	mov	w1, #0x1
00000000000b4ac0	blr	x8
00000000000b4ac4	mov	w0, #0x20
00000000000b4ac8	bl	0x889298 ; symbol stub for: __Znwm
00000000000b4acc	mov	x21, x0
00000000000b4ad0	mov	x1, x19
00000000000b4ad4	mov	w2, #0x0
00000000000b4ad8	mov	x3, #0x0
00000000000b4adc	mov	x4, #0x0
00000000000b4ae0	mov	w5, #0x0
00000000000b4ae4	mov	x6, #0x0
00000000000b4ae8	mov	w7, #0x1
00000000000b4aec	bl	__ZN15ccCanonicalCodeC1ERK10ccMoleculejPK5ccSetS5_tPK10ccSetArrayb
00000000000b4af0	add	x0, sp, #0x10
00000000000b4af4	bl	__ZN5ccSetD1Ev
00000000000b4af8	ldr	x8, [x19]
00000000000b4afc	ldr	x8, [x8, #0x8]
00000000000b4b00	mov	x0, x19
00000000000b4b04	blr	x8
00000000000b4b08	ldur	x0, [x29, #-0x48]
00000000000b4b0c	cbz	x0, 0xb4b18
00000000000b4b10	stur	x0, [x29, #-0x40]
00000000000b4b14	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000b4b18	mov	x0, x21
00000000000b4b1c	ldp	x29, x30, [sp, #0xb0]
00000000000b4b20	ldp	x20, x19, [sp, #0xa0]
00000000000b4b24	ldp	x22, x21, [sp, #0x90]
00000000000b4b28	ldp	x24, x23, [sp, #0x80]
00000000000b4b2c	add	sp, sp, #0xc0
00000000000b4b30	ret
00000000000b4b34	mov	x20, x0
00000000000b4b38	mov	x0, x21
00000000000b4b3c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000b4b40	b	0xb4b90
00000000000b4b44	mov	x20, x0
00000000000b4b48	mov	x0, x19
00000000000b4b4c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000b4b50	b	0xb4ba8
00000000000b4b54	mov	x20, x0
00000000000b4b58	b	0xb4ba8
00000000000b4b5c	mov	x20, x0
00000000000b4b60	mov	x0, x21
00000000000b4b64	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000b4b68	b	0xb4b7c
00000000000b4b6c	b	0xb4b8c
00000000000b4b70	mov	x20, x0
00000000000b4b74	b	0xb4b98
00000000000b4b78	mov	x20, x0
00000000000b4b7c	add	x0, sp, #0x10
00000000000b4b80	bl	__ZN10ccSetArrayD1Ev
00000000000b4b84	b	0xb4bb8
00000000000b4b88	b	0xb4b8c
00000000000b4b8c	mov	x20, x0
00000000000b4b90	add	x0, sp, #0x10
00000000000b4b94	bl	__ZN5ccSetD1Ev
00000000000b4b98	ldr	x8, [x19]
00000000000b4b9c	ldr	x8, [x8, #0x8]
00000000000b4ba0	mov	x0, x19
00000000000b4ba4	blr	x8
00000000000b4ba8	ldur	x0, [x29, #-0x48]
00000000000b4bac	cbz	x0, 0xb4bb8
00000000000b4bb0	stur	x0, [x29, #-0x40]
00000000000b4bb4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000b4bb8	mov	x0, x20
00000000000b4bbc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccClusterEnumerator_Impl::ReassessMovable(ccClusterEnumerator_Impl::Config&, int, int)`

- **符号原名**：`__ZN24ccClusterEnumerator_Impl15ReassessMovableERNS_6ConfigEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：133 行

```asm
00000000000b4e9c	sub	sp, sp, #0x1a0
00000000000b4ea0	stp	x24, x23, [sp, #0x160]
00000000000b4ea4	stp	x22, x21, [sp, #0x170]
00000000000b4ea8	stp	x20, x19, [sp, #0x180]
00000000000b4eac	stp	x29, x30, [sp, #0x190]
00000000000b4eb0	add	x29, sp, #0x190
00000000000b4eb4	mov	x22, x3
00000000000b4eb8	mov	x23, x2
00000000000b4ebc	mov	x19, x1
00000000000b4ec0	mov	x20, x0
00000000000b4ec4	ldrb	w8, [x0, #0x9c]
00000000000b4ec8	cbz	w8, 0xb4f2c
00000000000b4ecc	ldr	x8, [x20, #0x100]
00000000000b4ed0	add	x0, x8, #0x468
00000000000b4ed4	mov	x1, x23
00000000000b4ed8	bl	__ZNK5ccSet5IsMemEi
00000000000b4edc	tbnz	w0, #0x0, 0xb4ef4
00000000000b4ee0	ldr	x8, [x20, #0x100]
00000000000b4ee4	add	x0, x8, #0x468
00000000000b4ee8	mov	x1, x22
00000000000b4eec	bl	__ZNK5ccSet5IsMemEi
00000000000b4ef0	cbz	w0, 0xb4f2c
00000000000b4ef4	ldr	x8, [x20, #0x100]
00000000000b4ef8	add	x0, x8, #0x468
00000000000b4efc	add	x1, x19, #0xb0
00000000000b4f00	bl	__ZNK5ccSet16IntersectionSizeERKS_
00000000000b4f04	cmp	w0, #0x3
00000000000b4f08	b.lt	0xb4f2c
00000000000b4f0c	mov	x0, x20
00000000000b4f10	mov	x1, x19
00000000000b4f14	ldp	x29, x30, [sp, #0x190]
00000000000b4f18	ldp	x20, x19, [sp, #0x180]
00000000000b4f1c	ldp	x22, x21, [sp, #0x170]
00000000000b4f20	ldp	x24, x23, [sp, #0x160]
00000000000b4f24	add	sp, sp, #0x1a0
00000000000b4f28	b	__ZN24ccClusterEnumerator_Impl19CalculateAllMovableERNS_6ConfigE
00000000000b4f2c	add	x21, x19, #0xb0
00000000000b4f30	mov	x0, x21
00000000000b4f34	mov	x1, x23
00000000000b4f38	mov	w2, #0x0
00000000000b4f3c	bl	__ZN5ccSet6SetMemEib
00000000000b4f40	mov	x0, x21
00000000000b4f44	mov	x1, x22
00000000000b4f48	mov	w2, #0x1
00000000000b4f4c	bl	__ZN5ccSet6SetMemEib
00000000000b4f50	ldr	x8, [x20, #0xf8]
00000000000b4f54	add	x0, x8, #0x38
00000000000b4f58	mov	x1, x23
00000000000b4f5c	bl	__ZNK10ccSetArrayixEi
00000000000b4f60	add	x8, sp, #0x58
00000000000b4f64	mov	x1, x21
00000000000b4f68	bl	__ZNK5ccSetmiERKS_
00000000000b4f6c	ldr	x8, [x20, #0xf8]
00000000000b4f70	add	x0, x8, #0x38
00000000000b4f74	mov	x1, x22
00000000000b4f78	bl	__ZNK10ccSetArrayixEi
00000000000b4f7c	mov	x8, sp
00000000000b4f80	mov	x1, x21
00000000000b4f84	bl	__ZNK5ccSetanERKS_
00000000000b4f88	add	x8, sp, #0xb0
00000000000b4f8c	add	x0, sp, #0x58
00000000000b4f90	mov	x1, sp
00000000000b4f94	bl	__ZNK5ccSetorERKS_
00000000000b4f98	sub	x8, x29, #0x88
00000000000b4f9c	add	x1, sp, #0xb0
00000000000b4fa0	mov	x0, x19
00000000000b4fa4	bl	__ZNK5ccSetanERKS_
00000000000b4fa8	add	x0, sp, #0xb0
00000000000b4fac	bl	__ZN5ccSetD1Ev
00000000000b4fb0	mov	x0, sp
00000000000b4fb4	bl	__ZN5ccSetD1Ev
00000000000b4fb8	add	x0, sp, #0x58
00000000000b4fbc	bl	__ZN5ccSetD1Ev
00000000000b4fc0	sub	x0, x29, #0x88
00000000000b4fc4	mov	w1, #-0x1
00000000000b4fc8	bl	__ZNK5ccSet7NextMemEi
00000000000b4fcc	mov	x22, x0
00000000000b4fd0	cmn	w22, #0x1
00000000000b4fd4	b.eq	0xb5038
00000000000b4fd8	ldr	x8, [x20, #0xf8]
00000000000b4fdc	add	x0, x8, #0x38
00000000000b4fe0	mov	x1, x22
00000000000b4fe4	bl	__ZNK10ccSetArrayixEi
00000000000b4fe8	add	x8, sp, #0xb0
00000000000b4fec	mov	x1, x19
00000000000b4ff0	bl	__ZNK5ccSetanERKS_
00000000000b4ff4	ldr	w0, [sp, #0x104]
00000000000b4ff8	tbz	w0, #0x1f, 0xb5008
00000000000b4ffc	add	x0, sp, #0xb0
00000000000b5000	bl	__ZNK5ccSet14CountTotalBitsEv
00000000000b5004	str	w0, [sp, #0x104]
00000000000b5008	cmp	w0, #0x2
00000000000b500c	cset	w2, lt
00000000000b5010	mov	x0, x21
00000000000b5014	mov	x1, x22
00000000000b5018	bl	__ZN5ccSet6SetMemEib
00000000000b501c	add	x0, sp, #0xb0
00000000000b5020	bl	__ZN5ccSetD1Ev
00000000000b5024	sub	x0, x29, #0x88
00000000000b5028	mov	x1, x22
00000000000b502c	bl	__ZNK5ccSet7NextMemEi
00000000000b5030	mov	x22, x0
00000000000b5034	b	0xb4fd0
00000000000b5038	sub	x0, x29, #0x88
00000000000b503c	bl	__ZN5ccSetD1Ev
00000000000b5040	ldp	x29, x30, [sp, #0x190]
00000000000b5044	ldp	x20, x19, [sp, #0x180]
00000000000b5048	ldp	x22, x21, [sp, #0x170]
00000000000b504c	ldp	x24, x23, [sp, #0x160]
00000000000b5050	add	sp, sp, #0x1a0
00000000000b5054	ret
00000000000b5058	b	0xb509c
00000000000b505c	mov	x19, x0
00000000000b5060	add	x0, sp, #0xb0
00000000000b5064	bl	__ZN5ccSetD1Ev
00000000000b5068	b	0xb5070
00000000000b506c	mov	x19, x0
00000000000b5070	mov	x0, sp
00000000000b5074	bl	__ZN5ccSetD1Ev
00000000000b5078	b	0xb5080
00000000000b507c	mov	x19, x0
00000000000b5080	add	x0, sp, #0x58
00000000000b5084	b	0xb50a4
00000000000b5088	b	0xb509c
00000000000b508c	mov	x19, x0
00000000000b5090	add	x0, sp, #0xb0
00000000000b5094	bl	__ZN5ccSetD1Ev
00000000000b5098	b	0xb50a0
00000000000b509c	mov	x19, x0
00000000000b50a0	sub	x0, x29, #0x88
00000000000b50a4	bl	__ZN5ccSetD1Ev
00000000000b50a8	mov	x0, x19
00000000000b50ac	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccClusterEnumerator_Impl::ccClusterEnumerator_Impl(ccMolecule const&)`

- **符号原名**：`__ZN24ccClusterEnumerator_ImplC2ERK10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：123 行

```asm
00000000000b4434	sub	sp, sp, #0x110
00000000000b4438	stp	x28, x27, [sp, #0xb0]
00000000000b443c	stp	x26, x25, [sp, #0xc0]
00000000000b4440	stp	x24, x23, [sp, #0xd0]
00000000000b4444	stp	x22, x21, [sp, #0xe0]
00000000000b4448	stp	x20, x19, [sp, #0xf0]
00000000000b444c	stp	x29, x30, [sp, #0x100]
00000000000b4450	add	x29, sp, #0x100
00000000000b4454	mov	x24, x1
00000000000b4458	mov	x23, x0
00000000000b445c	str	wzr, [x0, #0x4]
00000000000b4460	add	x19, x0, #0x8
00000000000b4464	mov	x0, x19
00000000000b4468	mov	w1, #-0x1
00000000000b446c	bl	__ZN5ccSetC1Ei
00000000000b4470	mov	x26, x23
00000000000b4474	str	xzr, [x26, #0xd8]!
00000000000b4478	mov	x21, x23
00000000000b447c	str	x26, [x21, #0xd0]!
00000000000b4480	movi.2d	v0, #0000000000000000
00000000000b4484	mov	x20, x21
00000000000b4488	str	q0, [x20, #-0x68]!
00000000000b448c	stur	wzr, [x21, #-0x70]
00000000000b4490	stur	q0, [x21, #-0x58]
00000000000b4494	stur	q0, [x21, #-0x48]
00000000000b4498	mov	x25, x21
00000000000b449c	str	xzr, [x25, #-0x30]!
00000000000b44a0	sturh	wzr, [x21, #-0x34]
00000000000b44a4	stp	xzr, xzr, [x21, #-0x28]
00000000000b44a8	mov	x27, x21
00000000000b44ac	str	xzr, [x27, #-0x10]!
00000000000b44b0	mov	x22, x21
00000000000b44b4	str	x27, [x22, #-0x18]!
00000000000b44b8	stur	xzr, [x21, #-0x8]
00000000000b44bc	stp	xzr, x24, [x21, #0x10]
00000000000b44c0	mov	x0, x24
00000000000b44c4	mov	w1, #0x20
00000000000b44c8	mov	w2, #0x10
00000000000b44cc	mov	w3, #0x0
00000000000b44d0	mov	x4, #0x0
00000000000b44d4	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000000b44d8	str	x0, [x23, #0xf0]
00000000000b44dc	mov	x0, x24
00000000000b44e0	bl	__ZNK10ccMolecule12GetAlphaSetsEv
00000000000b44e4	str	x0, [x23, #0xf8]
00000000000b44e8	mov	x0, x24
00000000000b44ec	mov	w1, #0x0
00000000000b44f0	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000000b44f4	str	x0, [x23, #0x100]
00000000000b44f8	ldr	x8, [x24]
00000000000b44fc	ldr	x8, [x8, #0x130]
00000000000b4500	mov	x0, x24
00000000000b4504	blr	x8
00000000000b4508	str	w0, [x23, #0x108]
00000000000b450c	mov	x8, sp
00000000000b4510	mov	w0, #0xe6
00000000000b4514	mov	w1, #0xe9
00000000000b4518	bl	__Z9ccMakeSetii
00000000000b451c	add	x8, sp, #0x58
00000000000b4520	mov	x1, sp
00000000000b4524	mov	x0, x24
00000000000b4528	mov	w2, #0x0
00000000000b452c	bl	__ZNK10ccMolecule14GetAtomsOfTypeERK5ccSetb
00000000000b4530	ldr	w8, [sp, #0xa8]
00000000000b4534	cmn	w8, #0x1
00000000000b4538	cset	w8, eq
00000000000b453c	strb	w8, [x23]
00000000000b4540	add	x0, sp, #0x58
00000000000b4544	bl	__ZN5ccSetD1Ev
00000000000b4548	mov	x0, sp
00000000000b454c	bl	__ZN5ccSetD1Ev
00000000000b4550	ldr	x24, [x23, #0x100]
00000000000b4554	ldr	w0, [x24, #0x64c]
00000000000b4558	tbz	w0, #0x1f, 0xb4568
00000000000b455c	add	x0, x24, #0x5f8
00000000000b4560	bl	__ZNK5ccSet14CountTotalBitsEv
00000000000b4564	str	w0, [x24, #0x64c]
00000000000b4568	cmp	w0, #0x1
00000000000b456c	b.lt	0xb45a0
00000000000b4570	ldr	x24, [x23, #0x100]
00000000000b4574	add	x0, x24, #0x548
00000000000b4578	mov	w1, #-0x1
00000000000b457c	bl	__ZNK5ccSet7NextMemEi
00000000000b4580	ldr	x8, [x24, #0x420]
00000000000b4584	ldr	x24, [x8, w0, sxtw #3]
00000000000b4588	ldr	w0, [x24, #0x54]
00000000000b458c	tbz	w0, #0x1f, 0xb45a4
00000000000b4590	mov	x0, x24
00000000000b4594	bl	__ZNK5ccSet14CountTotalBitsEv
00000000000b4598	str	w0, [x24, #0x54]
00000000000b459c	b	0xb45a4
00000000000b45a0	mov	w0, #-0x1
00000000000b45a4	str	w0, [x23, #0x98]
00000000000b45a8	mov	x0, x23
00000000000b45ac	ldp	x29, x30, [sp, #0x100]
00000000000b45b0	ldp	x20, x19, [sp, #0xf0]
00000000000b45b4	ldp	x22, x21, [sp, #0xe0]
00000000000b45b8	ldp	x24, x23, [sp, #0xd0]
00000000000b45bc	ldp	x26, x25, [sp, #0xc0]
00000000000b45c0	ldp	x28, x27, [sp, #0xb0]
00000000000b45c4	add	sp, sp, #0x110
00000000000b45c8	ret
00000000000b45cc	mov	x23, x0
00000000000b45d0	mov	x0, sp
00000000000b45d4	bl	__ZN5ccSetD1Ev
00000000000b45d8	b	0xb45e4
00000000000b45dc	b	0xb45e0
00000000000b45e0	mov	x23, x0
00000000000b45e4	ldr	x1, [x26]
00000000000b45e8	mov	x0, x21
00000000000b45ec	bl	__ZNSt3__16__treeIN24ccClusterEnumerator_Impl15EncounteredPairENS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000b45f0	ldr	x1, [x27]
00000000000b45f4	mov	x0, x22
00000000000b45f8	bl	__ZNSt3__16__treeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000000b45fc	str	x25, [sp, #0x58]
00000000000b4600	add	x0, sp, #0x58
00000000000b4604	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000b4608	mov	x0, x20
00000000000b460c	bl	__ZNSt3__15dequeIN24ccClusterEnumerator_Impl6ConfigENS_9allocatorIS2_EEED2B8ue170006Ev
00000000000b4610	mov	x0, x19
00000000000b4614	bl	__ZN5ccSetD1Ev
00000000000b4618	mov	x0, x23
00000000000b461c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccClusterEnumerator_Impl::CalculateAllMovable(ccClusterEnumerator_Impl::Config&)`

- **符号原名**：`__ZN24ccClusterEnumerator_Impl19CalculateAllMovableERNS_6ConfigE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：117 行

```asm
00000000000b4764	sub	sp, sp, #0xf0
00000000000b4768	stp	x24, x23, [sp, #0xb0]
00000000000b476c	stp	x22, x21, [sp, #0xc0]
00000000000b4770	stp	x20, x19, [sp, #0xd0]
00000000000b4774	stp	x29, x30, [sp, #0xe0]
00000000000b4778	add	x29, sp, #0xe0
00000000000b477c	mov	x19, x1
00000000000b4780	mov	x20, x0
00000000000b4784	add	x21, x1, #0xb0
00000000000b4788	mov	x0, x21
00000000000b478c	bl	__ZN5ccSet5clearEv
00000000000b4790	ldr	w1, [x20, #0x108]
00000000000b4794	add	x0, sp, #0x58
00000000000b4798	bl	__ZN5ccSetC1Ei
00000000000b479c	ldrb	w8, [x20, #0x9c]
00000000000b47a0	cbz	w8, 0xb4808
00000000000b47a4	ldr	x8, [x20, #0x100]
00000000000b47a8	add	x0, x8, #0x548
00000000000b47ac	mov	w1, #-0x1
00000000000b47b0	bl	__ZNK5ccSet7NextMemEi
00000000000b47b4	mov	x22, x0
00000000000b47b8	cmn	w22, #0x1
00000000000b47bc	b.eq	0xb4808
00000000000b47c0	ldr	x8, [x20, #0x100]
00000000000b47c4	ldr	x8, [x8, #0x420]
00000000000b47c8	ldr	x1, [x8, w22, sxtw #3]
00000000000b47cc	mov	x0, x19
00000000000b47d0	bl	__ZNK5ccSet8ContainsERKS_
00000000000b47d4	cbz	w0, 0xb47f0
00000000000b47d8	sxtw	x8, w22
00000000000b47dc	ldr	x9, [x20, #0x100]
00000000000b47e0	ldr	x9, [x9, #0x420]
00000000000b47e4	ldr	x1, [x9, x8, lsl #3]
00000000000b47e8	add	x0, sp, #0x58
00000000000b47ec	bl	__ZN5ccSetpLERKS_
00000000000b47f0	ldr	x8, [x20, #0x100]
00000000000b47f4	add	x0, x8, #0x548
00000000000b47f8	mov	x1, x22
00000000000b47fc	bl	__ZNK5ccSet7NextMemEi
00000000000b4800	mov	x22, x0
00000000000b4804	b	0xb47b8
00000000000b4808	mov	x0, x19
00000000000b480c	mov	w1, #-0x1
00000000000b4810	bl	__ZNK5ccSet7NextMemEi
00000000000b4814	mov	x22, x0
00000000000b4818	cmn	w22, #0x1
00000000000b481c	b.eq	0xb48dc
00000000000b4820	ldr	x8, [x20, #0xf8]
00000000000b4824	add	x0, x8, #0x38
00000000000b4828	mov	x1, x22
00000000000b482c	bl	__ZNK10ccSetArrayixEi
00000000000b4830	mov	x8, sp
00000000000b4834	mov	x1, x19
00000000000b4838	bl	__ZNK5ccSetanERKS_
00000000000b483c	ldr	w0, [sp, #0x54]
00000000000b4840	tbz	w0, #0x1f, 0xb4850
00000000000b4844	mov	x0, sp
00000000000b4848	bl	__ZNK5ccSet14CountTotalBitsEv
00000000000b484c	str	w0, [sp, #0x54]
00000000000b4850	cmp	w0, #0x1
00000000000b4854	b.gt	0xb486c
00000000000b4858	mov	x0, x21
00000000000b485c	mov	x1, x22
00000000000b4860	mov	w2, #0x1
00000000000b4864	bl	__ZN5ccSet6SetMemEib
00000000000b4868	b	0xb48c0
00000000000b486c	ldrb	w8, [x20, #0x9c]
00000000000b4870	cbz	w8, 0xb48c0
00000000000b4874	mov	x0, sp
00000000000b4878	mov	w1, #-0x1
00000000000b487c	bl	__ZNK5ccSet7NextMemEi
00000000000b4880	mov	x23, x0
00000000000b4884	cmn	w23, #0x1
00000000000b4888	b.eq	0xb48b0
00000000000b488c	add	x0, sp, #0x58
00000000000b4890	mov	x1, x23
00000000000b4894	bl	__ZNK5ccSet5IsMemEi
00000000000b4898	tbz	w0, #0x0, 0xb48c0
00000000000b489c	mov	x0, sp
00000000000b48a0	mov	x1, x23
00000000000b48a4	bl	__ZNK5ccSet7NextMemEi
00000000000b48a8	mov	x23, x0
00000000000b48ac	b	0xb4884
00000000000b48b0	mov	x0, x21
00000000000b48b4	mov	x1, x22
00000000000b48b8	mov	w2, #0x1
00000000000b48bc	bl	__ZN5ccSet6SetMemEib
00000000000b48c0	mov	x0, sp
00000000000b48c4	bl	__ZN5ccSetD1Ev
00000000000b48c8	mov	x0, x19
00000000000b48cc	mov	x1, x22
00000000000b48d0	bl	__ZNK5ccSet7NextMemEi
00000000000b48d4	mov	x22, x0
00000000000b48d8	b	0xb4818
00000000000b48dc	add	x0, sp, #0x58
00000000000b48e0	bl	__ZN5ccSetD1Ev
00000000000b48e4	ldp	x29, x30, [sp, #0xe0]
00000000000b48e8	ldp	x20, x19, [sp, #0xd0]
00000000000b48ec	ldp	x22, x21, [sp, #0xc0]
00000000000b48f0	ldp	x24, x23, [sp, #0xb0]
00000000000b48f4	add	sp, sp, #0xf0
00000000000b48f8	ret
00000000000b48fc	b	0xb4914
00000000000b4900	b	0xb4914
00000000000b4904	b	0xb491c
00000000000b4908	b	0xb491c
00000000000b490c	b	0xb4914
00000000000b4910	b	0xb4914
00000000000b4914	mov	x19, x0
00000000000b4918	b	0xb4928
00000000000b491c	mov	x19, x0
00000000000b4920	mov	x0, sp
00000000000b4924	bl	__ZN5ccSetD1Ev
00000000000b4928	add	x0, sp, #0x58
00000000000b492c	bl	__ZN5ccSetD1Ev
00000000000b4930	mov	x0, x19
00000000000b4934	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccClusterEnumerator_Impl::Config::Config(ccClusterEnumerator_Impl::Config const&)`

- **符号原名**：`__ZN24ccClusterEnumerator_Impl6ConfigC2ERKS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
00000000000b53a4	stp	x22, x21, [sp, #-0x30]!
00000000000b53a8	stp	x20, x19, [sp, #0x10]
00000000000b53ac	stp	x29, x30, [sp, #0x20]
00000000000b53b0	add	x29, sp, #0x20
00000000000b53b4	mov	x21, x1
00000000000b53b8	mov	x19, x0
00000000000b53bc	bl	__ZN5ccSetC1ERKS_
00000000000b53c0	add	x20, x0, #0x58
00000000000b53c4	add	x1, x21, #0x58
00000000000b53c8	mov	x0, x20
00000000000b53cc	bl	__ZN5ccSetC1ERKS_
00000000000b53d0	add	x22, x19, #0xb0
00000000000b53d4	add	x1, x21, #0xb0
00000000000b53d8	mov	x0, x22
00000000000b53dc	bl	__ZN5ccSetC1ERKS_
00000000000b53e0	ldrb	w8, [x21, #0x108]
00000000000b53e4	strb	w8, [x19, #0x108]
00000000000b53e8	add	x8, x19, #0x10c
00000000000b53ec	add	x9, x21, #0x10c
00000000000b53f0	ldr	d0, [x9]
00000000000b53f4	str	d0, [x8]
00000000000b53f8	add	x0, x19, #0x118
00000000000b53fc	add	x1, x21, #0x118
00000000000b5400	bl	__ZN5ccSetC1ERKS_
00000000000b5404	ldr	x8, [x21, #0x170]
00000000000b5408	str	x8, [x19, #0x170]
00000000000b540c	mov	x0, x19
00000000000b5410	ldp	x29, x30, [sp, #0x20]
00000000000b5414	ldp	x20, x19, [sp, #0x10]
00000000000b5418	ldp	x22, x21, [sp], #0x30
00000000000b541c	ret
00000000000b5420	mov	x21, x0
00000000000b5424	mov	x0, x22
00000000000b5428	bl	__ZN5ccSetD1Ev
00000000000b542c	b	0xb5434
00000000000b5430	mov	x21, x0
00000000000b5434	mov	x0, x20
00000000000b5438	bl	__ZN5ccSetD1Ev
00000000000b543c	b	0xb5444
00000000000b5440	mov	x21, x0
00000000000b5444	mov	x0, x19
00000000000b5448	bl	__ZN5ccSetD1Ev
00000000000b544c	mov	x0, x21
00000000000b5450	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccClusterEnumerator_Impl::Config::Config(int)`

- **符号原名**：`__ZN24ccClusterEnumerator_Impl6ConfigC2Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
00000000000b5220	stp	x22, x21, [sp, #-0x30]!
00000000000b5224	stp	x20, x19, [sp, #0x10]
00000000000b5228	stp	x29, x30, [sp, #0x20]
00000000000b522c	add	x29, sp, #0x20
00000000000b5230	mov	x21, x1
00000000000b5234	mov	x19, x0
00000000000b5238	bl	__ZN5ccSetC1Ei
00000000000b523c	add	x20, x0, #0x58
00000000000b5240	mov	x0, x20
00000000000b5244	mov	x1, x21
00000000000b5248	bl	__ZN5ccSetC1Ei
00000000000b524c	add	x22, x19, #0xb0
00000000000b5250	mov	x0, x22
00000000000b5254	mov	x1, x21
00000000000b5258	bl	__ZN5ccSetC1Ei
00000000000b525c	strb	wzr, [x19, #0x108]
00000000000b5260	add	x8, x19, #0x10c
00000000000b5264	adrp	x9, 2212 ; 0x959000
00000000000b5268	ldr	d0, [x9, #0x6e8]
00000000000b526c	str	d0, [x8]
00000000000b5270	add	x0, x19, #0x118
00000000000b5274	mov	x1, x21
00000000000b5278	bl	__ZN5ccSetC1Ei
00000000000b527c	str	xzr, [x19, #0x170]
00000000000b5280	mov	x0, x19
00000000000b5284	ldp	x29, x30, [sp, #0x20]
00000000000b5288	ldp	x20, x19, [sp, #0x10]
00000000000b528c	ldp	x22, x21, [sp], #0x30
00000000000b5290	ret
00000000000b5294	mov	x21, x0
00000000000b5298	mov	x0, x22
00000000000b529c	bl	__ZN5ccSetD1Ev
00000000000b52a0	b	0xb52a8
00000000000b52a4	mov	x21, x0
00000000000b52a8	mov	x0, x20
00000000000b52ac	bl	__ZN5ccSetD1Ev
00000000000b52b0	b	0xb52b8
00000000000b52b4	mov	x21, x0
00000000000b52b8	mov	x0, x19
00000000000b52bc	bl	__ZN5ccSetD1Ev
00000000000b52c0	mov	x0, x21
00000000000b52c4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccClusterEnumerator_Impl::EncounteredPair::EncounteredPair(ccSet const&, ccSet const&)`

- **符号原名**：`__ZN24ccClusterEnumerator_Impl15EncounteredPairC2ERK5ccSetS3_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
00000000000b52c8	stp	x22, x21, [sp, #-0x30]!
00000000000b52cc	stp	x20, x19, [sp, #0x10]
00000000000b52d0	stp	x29, x30, [sp, #0x20]
00000000000b52d4	add	x29, sp, #0x20
00000000000b52d8	mov	x21, x2
00000000000b52dc	mov	x19, x0
00000000000b52e0	bl	__ZN5ccSetC1ERKS_
00000000000b52e4	add	x20, x0, #0x58
00000000000b52e8	mov	x0, x20
00000000000b52ec	mov	x1, x21
00000000000b52f0	bl	__ZN5ccSetC1ERKS_
00000000000b52f4	ldr	w8, [x19, #0x54]
00000000000b52f8	tbz	w8, #0x1f, 0xb5308
00000000000b52fc	mov	x0, x19
00000000000b5300	bl	__ZNK5ccSet14CountTotalBitsEv
00000000000b5304	str	w0, [x19, #0x54]
00000000000b5308	ldr	w8, [x19, #0xac]
00000000000b530c	tbz	w8, #0x1f, 0xb531c
00000000000b5310	mov	x0, x20
00000000000b5314	bl	__ZNK5ccSet14CountTotalBitsEv
00000000000b5318	str	w0, [x19, #0xac]
00000000000b531c	mov	x0, x19
00000000000b5320	ldp	x29, x30, [sp, #0x20]
00000000000b5324	ldp	x20, x19, [sp, #0x10]
00000000000b5328	ldp	x22, x21, [sp], #0x30
00000000000b532c	ret
00000000000b5330	mov	x21, x0
00000000000b5334	mov	x0, x20
00000000000b5338	bl	__ZN5ccSetD1Ev
00000000000b533c	b	0xb5344
00000000000b5340	mov	x21, x0
00000000000b5344	mov	x0, x19
00000000000b5348	bl	__ZN5ccSetD1Ev
00000000000b534c	mov	x0, x21
00000000000b5350	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccClusterEnumerator_Impl::ClearStoredStates()`

- **符号原名**：`__ZN24ccClusterEnumerator_Impl17ClearStoredStatesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
00000000000b46f8	stp	x20, x19, [sp, #-0x20]!
00000000000b46fc	stp	x29, x30, [sp, #0x10]
00000000000b4700	add	x29, sp, #0x10
00000000000b4704	mov	x19, x0
00000000000b4708	add	x0, x0, #0xd0
00000000000b470c	mov	x20, x19
00000000000b4710	ldr	x1, [x20, #0xd8]!
00000000000b4714	bl	__ZNSt3__16__treeIN24ccClusterEnumerator_Impl15EncounteredPairENS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000b4718	str	x20, [x19, #0xd0]
00000000000b471c	str	xzr, [x20]
00000000000b4720	mov	x20, x19
00000000000b4724	ldr	x1, [x20, #0xc0]!
00000000000b4728	str	xzr, [x20, #0x20]
00000000000b472c	sub	x0, x20, #0x8
00000000000b4730	bl	__ZNSt3__16__treeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000000b4734	stp	x20, xzr, [x20, #-0x8]
00000000000b4738	str	xzr, [x20, #0x8]
00000000000b473c	ldur	x8, [x20, #-0x30]
00000000000b4740	cbz	x8, 0xb4758
00000000000b4744	add	x20, x19, #0x68
00000000000b4748	mov	x0, x20
00000000000b474c	bl	__ZNSt3__15dequeIN24ccClusterEnumerator_Impl6ConfigENS_9allocatorIS2_EEE9pop_frontEv
00000000000b4750	ldr	x8, [x19, #0x90]
00000000000b4754	cbnz	x8, 0xb4748
00000000000b4758	ldp	x29, x30, [sp, #0x10]
00000000000b475c	ldp	x20, x19, [sp], #0x20
00000000000b4760	ret
```

### `ccClusterEnumerator_Impl::~ccClusterEnumerator_Impl()`

- **符号原名**：`__ZN24ccClusterEnumerator_ImplD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：26 行

```asm
00000000000b4690	sub	sp, sp, #0x30
00000000000b4694	stp	x20, x19, [sp, #0x10]
00000000000b4698	stp	x29, x30, [sp, #0x20]
00000000000b469c	add	x29, sp, #0x20
00000000000b46a0	mov	x19, x0
00000000000b46a4	bl	__ZN24ccClusterEnumerator_Impl17ClearStoredStatesEv
00000000000b46a8	add	x0, x19, #0xd0
00000000000b46ac	ldr	x1, [x19, #0xd8]
00000000000b46b0	bl	__ZNSt3__16__treeIN24ccClusterEnumerator_Impl15EncounteredPairENS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000b46b4	add	x0, x19, #0xb8
00000000000b46b8	ldr	x1, [x19, #0xc0]
00000000000b46bc	bl	__ZNSt3__16__treeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000000b46c0	add	x8, x19, #0xa0
00000000000b46c4	str	x8, [sp, #0x8]
00000000000b46c8	add	x0, sp, #0x8
00000000000b46cc	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000b46d0	add	x0, x19, #0x68
00000000000b46d4	bl	__ZNSt3__15dequeIN24ccClusterEnumerator_Impl6ConfigENS_9allocatorIS2_EEED2B8ue170006Ev
00000000000b46d8	add	x0, x19, #0x8
00000000000b46dc	bl	__ZN5ccSetD1Ev
00000000000b46e0	mov	x0, x19
00000000000b46e4	ldp	x29, x30, [sp, #0x20]
00000000000b46e8	ldp	x20, x19, [sp, #0x10]
00000000000b46ec	add	sp, sp, #0x30
00000000000b46f0	ret
00000000000b46f4	bl	___clang_call_terminate
```

### `ccClusterEnumerator_Impl::Config::~Config()`

- **符号原名**：`__ZN24ccClusterEnumerator_Impl6ConfigD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
00000000000b5354	stp	x20, x19, [sp, #-0x20]!
00000000000b5358	stp	x29, x30, [sp, #0x10]
00000000000b535c	add	x29, sp, #0x10
00000000000b5360	mov	x19, x0
00000000000b5364	ldr	x0, [x0, #0x170]
00000000000b5368	cbz	x0, 0xb5378
00000000000b536c	ldr	x8, [x0]
00000000000b5370	ldr	x8, [x8, #0x8]
00000000000b5374	blr	x8
00000000000b5378	str	xzr, [x19, #0x170]
00000000000b537c	add	x0, x19, #0x118
00000000000b5380	bl	__ZN5ccSetD1Ev
00000000000b5384	add	x0, x19, #0xb0
00000000000b5388	bl	__ZN5ccSetD1Ev
00000000000b538c	add	x0, x19, #0x58
00000000000b5390	bl	__ZN5ccSetD1Ev
00000000000b5394	mov	x0, x19
00000000000b5398	ldp	x29, x30, [sp, #0x10]
00000000000b539c	ldp	x20, x19, [sp], #0x20
00000000000b53a0	b	__ZN5ccSetD1Ev
```

### `ccClusterEnumerator_Impl::EncounteredPair::EncounteredPair(ccClusterEnumerator_Impl::EncounteredPair const&)`

- **符号原名**：`__ZN24ccClusterEnumerator_Impl15EncounteredPairC2ERKS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
00000000000b6150	stp	x20, x19, [sp, #-0x20]!
00000000000b6154	stp	x29, x30, [sp, #0x10]
00000000000b6158	add	x29, sp, #0x10
00000000000b615c	mov	x20, x1
00000000000b6160	mov	x19, x0
00000000000b6164	bl	__ZN5ccSetC1ERKS_
00000000000b6168	add	x0, x0, #0x58
00000000000b616c	add	x1, x20, #0x58
00000000000b6170	bl	__ZN5ccSetC1ERKS_
00000000000b6174	mov	x0, x19
00000000000b6178	ldp	x29, x30, [sp, #0x10]
00000000000b617c	ldp	x20, x19, [sp], #0x20
00000000000b6180	ret
00000000000b6184	mov	x20, x0
00000000000b6188	mov	x0, x19
00000000000b618c	bl	__ZN5ccSetD1Ev
00000000000b6190	mov	x0, x20
00000000000b6194	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccClusterEnumerator_Impl::EncounteredPair::operator<(ccClusterEnumerator_Impl::EncounteredPair const&) const`

- **符号原名**：`__ZNK24ccClusterEnumerator_Impl15EncounteredPairltERKS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
00000000000b6118	stp	x20, x19, [sp, #-0x20]!
00000000000b611c	stp	x29, x30, [sp, #0x10]
00000000000b6120	add	x29, sp, #0x10
00000000000b6124	mov	x19, x1
00000000000b6128	mov	x20, x0
00000000000b612c	bl	__ZN5ccSet11CompareFastERKS_S1_
00000000000b6130	cbnz	w0, 0xb6140
00000000000b6134	add	x0, x20, #0x58
00000000000b6138	add	x1, x19, #0x58
00000000000b613c	bl	__ZN5ccSet11CompareFastERKS_S1_
00000000000b6140	lsr	w0, w0, #31
00000000000b6144	ldp	x29, x30, [sp, #0x10]
00000000000b6148	ldp	x20, x19, [sp], #0x20
00000000000b614c	ret
```


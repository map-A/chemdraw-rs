# 类反汇编规范：`ccStereo_Tet_HinderedBiaryl`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccStereo_Tet_HinderedBiaryl::ccStereo_Tet_HinderedBiaryl(ccMolecule const&, int, int, ccStereoCode, ccGraphicalStereo const&, ccRingInfo const*)` | 1 | Trivial/Inline |
| `ccStereo_Tet_HinderedBiaryl::ccStereo_Tet_HinderedBiaryl(ccMolecule const&, int, int, ccGraphicalStereo const&, ccRingInfo const*)` | 61 | Complex |
| `ccStereo_Tet_HinderedBiaryl::InitHinderedBiaryl(ccMolecule const&, ccGraphicalStereo const&)` | 139 | Complex |
| `ccStereo_Tet_HinderedBiaryl::ccStereo_Tet_HinderedBiaryl(ccMolecule const&, int, int, ccGraphicalStereo const&, ccRingInfo const*)` | 1 | Trivial/Inline |
| `ccStereo_Tet_HinderedBiaryl::ccStereo_Tet_HinderedBiaryl(ccMolecule const&, int, int, ccStereoCode, ccGraphicalStereo const&, ccRingInfo const*)` | 36 | Complex |
| `ccStereo_Tet_HinderedBiaryl::~ccStereo_Tet_HinderedBiaryl()` | 1 | Trivial/Inline |
| `ccStereo_Tet_HinderedBiaryl::~ccStereo_Tet_HinderedBiaryl()` | 5 | Medium |
| `ccStereo_Tet_HinderedBiaryl::LookForOrthoStereobonds() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccStereo_Tet_HinderedBiaryl::InitHinderedBiaryl(ccMolecule const&, ccGraphicalStereo const&)`

- **符号原名**：`__ZN27ccStereo_Tet_HinderedBiaryl18InitHinderedBiarylERK10ccMoleculeRK17ccGraphicalStereo`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：139 行

```asm
000000000013d170	sub	sp, sp, #0x70
000000000013d174	stp	x28, x27, [sp, #0x10]
000000000013d178	stp	x26, x25, [sp, #0x20]
000000000013d17c	stp	x24, x23, [sp, #0x30]
000000000013d180	stp	x22, x21, [sp, #0x40]
000000000013d184	stp	x20, x19, [sp, #0x50]
000000000013d188	stp	x29, x30, [sp, #0x60]
000000000013d18c	add	x29, sp, #0x60
000000000013d190	mov	x22, x2
000000000013d194	mov	x20, x1
000000000013d198	mov	x19, x0
000000000013d19c	mov	x0, x1
000000000013d1a0	mov	w1, #0x20
000000000013d1a4	mov	w2, #0x10
000000000013d1a8	mov	w3, #0x0
000000000013d1ac	mov	x4, #0x0
000000000013d1b0	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000013d1b4	mov	x21, x0
000000000013d1b8	mov	x0, x20
000000000013d1bc	bl	__ZNK10ccMolecule12GetAlphaSetsEv
000000000013d1c0	add	x8, x22, #0x8c0
000000000013d1c4	ldr	x10, [x22, #0x8c0]
000000000013d1c8	cbz	x10, 0x13d204
000000000013d1cc	ldr	w9, [x19, #0x7c]
000000000013d1d0	mov	x22, x8
000000000013d1d4	ldr	w11, [x10, #0x20]
000000000013d1d8	add	x12, x10, #0x8
000000000013d1dc	cmp	w11, w9
000000000013d1e0	csel	x11, x12, x10, lt
000000000013d1e4	csel	x22, x22, x10, lt
000000000013d1e8	ldr	x10, [x11]
000000000013d1ec	cbnz	x10, 0x13d1d4
000000000013d1f0	cmp	x22, x8
000000000013d1f4	b.eq	0x13d204
000000000013d1f8	ldr	w10, [x22, #0x20]
000000000013d1fc	cmp	w10, w9
000000000013d200	b.le	0x13d208
000000000013d204	mov	x22, x8
000000000013d208	mov	x23, #0x0
000000000013d20c	mov	w8, #0x1
000000000013d210	str	w8, [sp, #0xc]
000000000013d214	ldr	w1, [x19, #0x7c]
000000000013d218	ldr	x8, [x20]
000000000013d21c	ldr	x8, [x8, #0x1a8]
000000000013d220	mov	x0, x20
000000000013d224	blr	x8
000000000013d228	add	x8, x22, #0x28
000000000013d22c	add	x25, x8, x23, lsl #2
000000000013d230	add	x9, x25, #0xc
000000000013d234	add	x10, x19, x23, lsl #3
000000000013d238	ld1r.2s	{ v0 }, [x9]
000000000013d23c	str	d0, [x10, #0x58]
000000000013d240	add	x26, x8, x23, lsl #3
000000000013d244	lsl	x27, x23, #3
000000000013d248	ldr	w8, [x26, #0x14]
000000000013d24c	add	x28, x19, #0x8
000000000013d250	str	w8, [x28, x27]
000000000013d254	ldr	w1, [x25, #0xc]
000000000013d258	ldr	w2, [x26, #0x14]
000000000013d25c	mov	x0, x21
000000000013d260	bl	__ZNK5ccAdj8FindBondEii
000000000013d264	mov	x24, x19
000000000013d268	add	x19, x19, #0x48
000000000013d26c	str	w0, [x19, x27]
000000000013d270	ldr	w8, [x26, #0x18]
000000000013d274	mov	w27, #0x4
000000000013d278	bfi	x27, x23, #3, #61
000000000013d27c	str	w8, [x28, x27]
000000000013d280	ldr	w1, [x25, #0xc]
000000000013d284	ldr	w2, [x26, #0x18]
000000000013d288	mov	x0, x21
000000000013d28c	bl	__ZNK5ccAdj8FindBondEii
000000000013d290	mov	w8, #0x0
000000000013d294	str	w0, [x19, x27]
000000000013d298	mov	x19, x24
000000000013d29c	mov	w23, #0x1
000000000013d2a0	ldr	w9, [sp, #0xc]
000000000013d2a4	tbnz	w9, #0x0, 0x13d210
000000000013d2a8	mov	x0, x19
000000000013d2ac	mov	x1, x20
000000000013d2b0	bl	__ZN17ccStereoModel_Tet14CheckBondTypesERK10ccMolecule
000000000013d2b4	ldrb	w8, [x19, #0x70]
000000000013d2b8	cbnz	w8, 0x13d374
000000000013d2bc	mov	x25, #0x0
000000000013d2c0	mov	w23, #0x1
000000000013d2c4	mov	w24, #0x309
000000000013d2c8	mov	w8, #0x1
000000000013d2cc	mov	x26, x8
000000000013d2d0	ldr	w1, [x19, #0x7c]
000000000013d2d4	ldr	x8, [x20]
000000000013d2d8	ldr	x8, [x8, #0x1a8]
000000000013d2dc	mov	x0, x20
000000000013d2e0	blr	x8
000000000013d2e4	mov	x8, #0x0
000000000013d2e8	add	x9, x22, x25, lsl #2
000000000013d2ec	add	x9, x9, #0x34
000000000013d2f0	add	x10, x19, x25, lsl #3
000000000013d2f4	ld1r.2s	{ v0 }, [x9]
000000000013d2f8	str	d0, [x10, #0x58]
000000000013d2fc	mov	w9, #0x1
000000000013d300	mov	x27, x9
000000000013d304	add	x9, x22, x25, lsl #3
000000000013d308	add	x8, x9, x8, lsl #2
000000000013d30c	ldr	w2, [x8, #0x4c]
000000000013d310	cmn	w2, #0x1
000000000013d314	b.eq	0x13d350
000000000013d318	ldr	w1, [x8, #0x3c]
000000000013d31c	mov	x0, x21
000000000013d320	bl	__ZNK5ccAdj8FindBondEii
000000000013d324	mov	x1, x0
000000000013d328	ldr	x8, [x20]
000000000013d32c	ldr	x8, [x8, #0x1a8]
000000000013d330	mov	x0, x20
000000000013d334	blr	x8
000000000013d338	ldr	w8, [x0, #0x20]
000000000013d33c	cmp	w8, #0x9
000000000013d340	lsl	w8, w23, w8
000000000013d344	and	w8, w8, w24
000000000013d348	ccmp	w8, #0x0, #0x4, ls
000000000013d34c	b.eq	0x13d360
000000000013d350	mov	w9, #0x0
000000000013d354	mov	w8, #0x1
000000000013d358	tbnz	w27, #0x0, 0x13d300
000000000013d35c	b	0x13d368
000000000013d360	strb	w23, [x19, #0x70]
000000000013d364	b	0x13d350
000000000013d368	mov	w8, #0x0
000000000013d36c	mov	w25, #0x1
000000000013d370	tbnz	w26, #0x0, 0x13d2cc
000000000013d374	mov	w8, #0x3
000000000013d378	str	w8, [x19, #0x20]
000000000013d37c	ldp	x29, x30, [sp, #0x60]
000000000013d380	ldp	x20, x19, [sp, #0x50]
000000000013d384	ldp	x22, x21, [sp, #0x40]
000000000013d388	ldp	x24, x23, [sp, #0x30]
000000000013d38c	ldp	x26, x25, [sp, #0x20]
000000000013d390	ldp	x28, x27, [sp, #0x10]
000000000013d394	add	sp, sp, #0x70
000000000013d398	ret
```

### `ccStereo_Tet_HinderedBiaryl::ccStereo_Tet_HinderedBiaryl(ccMolecule const&, int, int, ccGraphicalStereo const&, ccRingInfo const*)`

- **符号原名**：`__ZN27ccStereo_Tet_HinderedBiarylC2ERK10ccMoleculeiiRK17ccGraphicalStereoPK10ccRingInfo`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：61 行

```asm
000000000013d07c	stp	x22, x21, [sp, #-0x30]!
000000000013d080	stp	x20, x19, [sp, #0x10]
000000000013d084	stp	x29, x30, [sp, #0x20]
000000000013d088	add	x29, sp, #0x20
000000000013d08c	mov	x21, x5
000000000013d090	mov	x20, x1
000000000013d094	mov	x19, x0
000000000013d098	mov	w8, #0x3
000000000013d09c	stp	w8, w2, [x0, #0x18]
000000000013d0a0	str	x1, [x0, #0x28]
000000000013d0a4	str	x5, [x0, #0x38]
000000000013d0a8	strh	wzr, [x0, #0x30]
000000000013d0ac	mov	x22, x0
000000000013d0b0	str	wzr, [x22, #0x20]!
000000000013d0b4	mov	x8, #-0x1
000000000013d0b8	str	x8, [x0, #0x10]
000000000013d0bc	str	wzr, [x0, #0x74]
000000000013d0c0	strb	wzr, [x0, #0x78]
000000000013d0c4	movi.2d	v0, #0000000000000000
000000000013d0c8	stp	q0, q0, [x0, #0x40]
000000000013d0cc	str	q0, [x0, #0x60]
000000000013d0d0	strb	wzr, [x0, #0x70]
000000000013d0d4	adrp	x9, 2180 ; 0x9c1000
000000000013d0d8	add	x9, x9, #0x4f8
000000000013d0dc	add	x9, x9, #0x10
000000000013d0e0	stp	x9, x8, [x0]
000000000013d0e4	str	w3, [x0, #0x7c]
000000000013d0e8	mov	x2, x4
000000000013d0ec	bl	__ZN27ccStereo_Tet_HinderedBiaryl18InitHinderedBiarylERK10ccMoleculeRK17ccGraphicalStereo
000000000013d0f0	ldr	w8, [x22]
000000000013d0f4	cmp	w8, #0x3
000000000013d0f8	b.ne	0x13d148
000000000013d0fc	add	x3, x19, #0x31
000000000013d100	ldr	x8, [x19]
000000000013d104	ldr	x8, [x8, #0x48]
000000000013d108	mov	x0, x19
000000000013d10c	mov	x1, x21
000000000013d110	mov	x2, x22
000000000013d114	mov	w4, #0x1
000000000013d118	mov	w5, #-0x1
000000000013d11c	mov	w6, #0x0
000000000013d120	blr	x8
000000000013d124	mov	x0, x20
000000000013d128	bl	__ZNK20ccMoleculeOrReaction15HasZCoordinatesEv
000000000013d12c	cbz	w0, 0x13d148
000000000013d130	ldr	w1, [x19, #0x20]
000000000013d134	ldr	x8, [x19]
000000000013d138	ldr	x8, [x8, #0x50]
000000000013d13c	mov	x0, x19
000000000013d140	blr	x8
000000000013d144	strb	w0, [x19, #0x78]
000000000013d148	mov	x0, x19
000000000013d14c	ldp	x29, x30, [sp, #0x20]
000000000013d150	ldp	x20, x19, [sp, #0x10]
000000000013d154	ldp	x22, x21, [sp], #0x30
000000000013d158	ret
000000000013d15c	mov	x20, x0
000000000013d160	mov	x0, x19
000000000013d164	bl	__ZN17ccStereoModel_TetD2Ev
000000000013d168	mov	x0, x20
000000000013d16c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccStereo_Tet_HinderedBiaryl::ccStereo_Tet_HinderedBiaryl(ccMolecule const&, int, int, ccStereoCode, ccGraphicalStereo const&, ccRingInfo const*)`

- **符号原名**：`__ZN27ccStereo_Tet_HinderedBiarylC2ERK10ccMoleculeii12ccStereoCodeRK17ccGraphicalStereoPK10ccRingInfo`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
000000000013e370	stp	x20, x19, [sp, #-0x20]!
000000000013e374	stp	x29, x30, [sp, #0x10]
000000000013e378	add	x29, sp, #0x10
000000000013e37c	mov	x20, x4
000000000013e380	mov	x19, x0
000000000013e384	mov	w8, #0x3
000000000013e388	stp	w8, w2, [x0, #0x18]
000000000013e38c	str	x1, [x0, #0x28]
000000000013e390	str	x6, [x0, #0x38]
000000000013e394	strh	wzr, [x0, #0x30]
000000000013e398	str	wzr, [x0, #0x20]
000000000013e39c	mov	x8, #-0x1
000000000013e3a0	str	x8, [x0, #0x10]
000000000013e3a4	str	wzr, [x0, #0x74]
000000000013e3a8	strb	wzr, [x0, #0x78]
000000000013e3ac	movi.2d	v0, #0000000000000000
000000000013e3b0	stp	q0, q0, [x0, #0x40]
000000000013e3b4	str	q0, [x0, #0x60]
000000000013e3b8	strb	wzr, [x0, #0x70]
000000000013e3bc	adrp	x9, 2179 ; 0x9c1000
000000000013e3c0	add	x9, x9, #0x4f8
000000000013e3c4	add	x9, x9, #0x10
000000000013e3c8	stp	x9, x8, [x0]
000000000013e3cc	str	w3, [x0, #0x7c]
000000000013e3d0	mov	x2, x5
000000000013e3d4	bl	__ZN27ccStereo_Tet_HinderedBiaryl18InitHinderedBiarylERK10ccMoleculeRK17ccGraphicalStereo
000000000013e3d8	str	w20, [x19, #0x20]
000000000013e3dc	mov	x0, x19
000000000013e3e0	ldp	x29, x30, [sp, #0x10]
000000000013e3e4	ldp	x20, x19, [sp], #0x20
000000000013e3e8	ret
000000000013e3ec	mov	x20, x0
000000000013e3f0	mov	x0, x19
000000000013e3f4	bl	__ZN17ccStereoModel_TetD2Ev
000000000013e3f8	mov	x0, x20
000000000013e3fc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccStereo_Tet_HinderedBiaryl::~ccStereo_Tet_HinderedBiaryl()`

- **符号原名**：`__ZN27ccStereo_Tet_HinderedBiarylD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000001471dc	stp	x29, x30, [sp, #-0x10]!
00000000001471e0	mov	x29, sp
00000000001471e4	bl	__ZN17ccStereoModel_TetD2Ev
00000000001471e8	ldp	x29, x30, [sp], #0x10
00000000001471ec	b	0x889280 ; symbol stub for: __ZdlPv
```


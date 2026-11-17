# 类反汇编规范：`ccMolecule_HydrogenSuppressed`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccMolecule_HydrogenSuppressed::~ccMolecule_HydrogenSuppressed()` | 20 | Medium |
| `ccMolecule_HydrogenSuppressed::ccMolecule_HydrogenSuppressed(ccMolecule const&, unsigned int)` | 130 | Complex |
| `ccMolecule_HydrogenSuppressed::ccMolecule_HydrogenSuppressed(ccMolecule const&, unsigned int)` | 1 | Trivial/Inline |
| `ccMolecule_HydrogenSuppressed::AAMap_H_to_NonH() const` | 3 | Trivial/Inline |
| `ccMolecule_HydrogenSuppressed::AAMap_NonH_to_H() const` | 10 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccMolecule_HydrogenSuppressed::ccMolecule_HydrogenSuppressed(ccMolecule const&, unsigned int)`

- **符号原名**：`__ZN29ccMolecule_HydrogenSuppressedC2ERK10ccMoleculej`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：130 行

```asm
000000000022f2bc	sub	sp, sp, #0xe0
000000000022f2c0	stp	x26, x25, [sp, #0x90]
000000000022f2c4	stp	x24, x23, [sp, #0xa0]
000000000022f2c8	stp	x22, x21, [sp, #0xb0]
000000000022f2cc	stp	x20, x19, [sp, #0xc0]
000000000022f2d0	stp	x29, x30, [sp, #0xd0]
000000000022f2d4	add	x29, sp, #0xd0
000000000022f2d8	mov	x22, x2
000000000022f2dc	mov	x23, x1
000000000022f2e0	mov	x19, x0
000000000022f2e4	bl	__ZN23ccMaybeModifiedMoleculeC2ERK10ccMolecule
000000000022f2e8	movi.2d	v0, #0000000000000000
000000000022f2ec	mov	x24, x0
000000000022f2f0	str	q0, [x24, #0x20]!
000000000022f2f4	stp	q0, q0, [x24, #0x10]
000000000022f2f8	str	w22, [x24, #0x30]
000000000022f2fc	add	x20, x24, #0x38
000000000022f300	mov	x0, x20
000000000022f304	mov	w1, #-0x1
000000000022f308	bl	__ZN5ccSetC1Ei
000000000022f30c	ldr	x8, [x23]
000000000022f310	ldr	x8, [x8, #0x130]
000000000022f314	mov	x0, x23
000000000022f318	blr	x8
000000000022f31c	mov	x1, x0
000000000022f320	add	x21, x19, #0xb0
000000000022f324	mov	x0, x21
000000000022f328	bl	__ZN5ccSetC1Ei
000000000022f32c	add	x8, sp, #0x38
000000000022f330	mov	x0, x23
000000000022f334	mov	w1, #0x1
000000000022f338	mov	w2, #0x0
000000000022f33c	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
000000000022f340	add	x1, sp, #0x38
000000000022f344	mov	x0, x20
000000000022f348	bl	__ZN5ccSetaSERKS_
000000000022f34c	add	x0, sp, #0x38
000000000022f350	bl	__ZN5ccSetD1Ev
000000000022f354	ldr	w25, [x19, #0x50]
000000000022f358	mov	x1, x20
000000000022f35c	cbz	w25, 0x22f384
000000000022f360	add	x8, sp, #0x38
000000000022f364	mov	x0, x23
000000000022f368	mov	x1, x22
000000000022f36c	mov	x2, #0x0
000000000022f370	bl	__Z26ccFindFeaturelessHydrogensRK10ccMoleculejPK5ccSet
000000000022f374	add	x1, sp, #0x38
000000000022f378	mov	x0, x21
000000000022f37c	bl	__ZN5ccSetaSERKS_
000000000022f380	mov	x1, x0
000000000022f384	mov	x0, x21
000000000022f388	bl	__ZN5ccSetaSERKS_
000000000022f38c	cbz	w25, 0x22f398
000000000022f390	add	x0, sp, #0x38
000000000022f394	bl	__ZN5ccSetD1Ev
000000000022f398	ldr	w8, [x19, #0x100]
000000000022f39c	cmn	w8, #0x1
000000000022f3a0	b.eq	0x22f400
000000000022f3a4	mov	x0, x19
000000000022f3a8	bl	__ZN23ccMaybeModifiedMolecule19MakeEditableVersionEv
000000000022f3ac	ldr	x0, [x19, #0x10]
000000000022f3b0	stp	xzr, xzr, [sp, #0x20]
000000000022f3b4	str	xzr, [sp, #0x30]
000000000022f3b8	stp	xzr, xzr, [sp, #0x8]
000000000022f3bc	str	xzr, [sp, #0x18]
000000000022f3c0	add	x2, sp, #0x20
000000000022f3c4	add	x3, sp, #0x8
000000000022f3c8	mov	x1, x21
000000000022f3cc	bl	__Z28ccRemoveFeaturelessHydrogensR10ccMoleculeRK5ccSetPNSt3__16vectorIiNS4_9allocatorIiEEEES9_
000000000022f3d0	ldr	x0, [x19, #0x18]
000000000022f3d4	add	x1, sp, #0x20
000000000022f3d8	add	x2, sp, #0x8
000000000022f3dc	bl	__ZN16ccRenumberingMap13NoteDeletionsERKNSt3__16vectorIiNS0_9allocatorIiEEEES6_
000000000022f3e0	ldr	x0, [sp, #0x8]
000000000022f3e4	cbz	x0, 0x22f3f0
000000000022f3e8	str	x0, [sp, #0x10]
000000000022f3ec	bl	0x889280 ; symbol stub for: __ZdlPv
000000000022f3f0	ldr	x0, [sp, #0x20]
000000000022f3f4	cbz	x0, 0x22f400
000000000022f3f8	str	x0, [sp, #0x28]
000000000022f3fc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000022f400	mov	x0, x19
000000000022f404	ldp	x29, x30, [sp, #0xd0]
000000000022f408	ldp	x20, x19, [sp, #0xc0]
000000000022f40c	ldp	x22, x21, [sp, #0xb0]
000000000022f410	ldp	x24, x23, [sp, #0xa0]
000000000022f414	ldp	x26, x25, [sp, #0x90]
000000000022f418	add	sp, sp, #0xe0
000000000022f41c	ret
000000000022f420	b	0x22f448
000000000022f424	b	0x22f438
000000000022f428	b	0x22f448
000000000022f42c	mov	x22, x0
000000000022f430	cbnz	w25, 0x22f43c
000000000022f434	b	0x22f47c
000000000022f438	mov	x22, x0
000000000022f43c	add	x0, sp, #0x38
000000000022f440	bl	__ZN5ccSetD1Ev
000000000022f444	b	0x22f47c
000000000022f448	mov	x22, x0
000000000022f44c	b	0x22f47c
000000000022f450	mov	x22, x0
000000000022f454	b	0x22f494
000000000022f458	mov	x22, x0
000000000022f45c	ldr	x0, [sp, #0x8]
000000000022f460	cbz	x0, 0x22f46c
000000000022f464	str	x0, [sp, #0x10]
000000000022f468	bl	0x889280 ; symbol stub for: __ZdlPv
000000000022f46c	ldr	x0, [sp, #0x20]
000000000022f470	cbz	x0, 0x22f47c
000000000022f474	str	x0, [sp, #0x28]
000000000022f478	bl	0x889280 ; symbol stub for: __ZdlPv
000000000022f47c	mov	x0, x21
000000000022f480	bl	__ZN5ccSetD1Ev
000000000022f484	b	0x22f48c
000000000022f488	mov	x22, x0
000000000022f48c	mov	x0, x20
000000000022f490	bl	__ZN5ccSetD1Ev
000000000022f494	ldr	x0, [x19, #0x38]
000000000022f498	cbz	x0, 0x22f4a4
000000000022f49c	str	x0, [x19, #0x40]
000000000022f4a0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000022f4a4	ldr	x0, [x24]
000000000022f4a8	cbz	x0, 0x22f4b4
000000000022f4ac	str	x0, [x19, #0x28]
000000000022f4b0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000022f4b4	mov	x0, x19
000000000022f4b8	bl	__ZN23ccMaybeModifiedMoleculeD2Ev
000000000022f4bc	mov	x0, x22
000000000022f4c0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccMolecule_HydrogenSuppressed::~ccMolecule_HydrogenSuppressed()`

- **符号原名**：`__ZN29ccMolecule_HydrogenSuppressedD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
00000000000220a0	stp	x20, x19, [sp, #-0x20]!
00000000000220a4	stp	x29, x30, [sp, #0x10]
00000000000220a8	add	x29, sp, #0x10
00000000000220ac	mov	x19, x0
00000000000220b0	add	x0, x0, #0xb0
00000000000220b4	bl	__ZN5ccSetD1Ev
00000000000220b8	add	x0, x19, #0x58
00000000000220bc	bl	__ZN5ccSetD1Ev
00000000000220c0	ldr	x0, [x19, #0x38]
00000000000220c4	cbz	x0, 0x220d0
00000000000220c8	str	x0, [x19, #0x40]
00000000000220cc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000220d0	ldr	x0, [x19, #0x20]
00000000000220d4	cbz	x0, 0x220e0
00000000000220d8	str	x0, [x19, #0x28]
00000000000220dc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000220e0	mov	x0, x19
00000000000220e4	ldp	x29, x30, [sp, #0x10]
00000000000220e8	ldp	x20, x19, [sp], #0x20
00000000000220ec	b	__ZN23ccMaybeModifiedMoleculeD1Ev
```

### `ccMolecule_HydrogenSuppressed::AAMap_NonH_to_H() const`

- **符号原名**：`__ZNK29ccMolecule_HydrogenSuppressed15AAMap_NonH_to_HEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
000000000022f4d4	stp	x20, x19, [sp, #-0x20]!
000000000022f4d8	stp	x29, x30, [sp, #0x10]
000000000022f4dc	add	x29, sp, #0x10
000000000022f4e0	ldr	x19, [x0, #0x18]
000000000022f4e4	mov	x0, x19
000000000022f4e8	bl	__ZNK16ccRenumberingMap11ComputeLazyEv
000000000022f4ec	add	x0, x19, #0x38
000000000022f4f0	ldp	x29, x30, [sp, #0x10]
000000000022f4f4	ldp	x20, x19, [sp], #0x20
000000000022f4f8	ret
```


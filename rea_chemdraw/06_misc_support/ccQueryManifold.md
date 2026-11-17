# 类反汇编规范：`ccQueryManifold`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：16

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccQueryManifold::ccQueryManifold()` | 19 | Medium |
| `ccQueryManifold::ccQueryManifold()` | 1 | Trivial/Inline |
| `ccQueryManifold::ccQueryManifold(ccSearchOptions const&, ccMoleculeOrReaction const*, TransferOwnership)` | 31 | Medium |
| `ccQueryManifold::SetMol(ccSearchOptions const&, ccMoleculeOrReaction const*, TransferOwnership)` | 113 | Complex |
| `ccQueryManifold::ccQueryManifold(ccSearchOptions const&, ccMoleculeOrReaction const*, TransferOwnership)` | 1 | Trivial/Inline |
| `ccQueryManifold::~ccQueryManifold()` | 18 | Medium |
| `ccQueryManifold::~ccQueryManifold()` | 1 | Trivial/Inline |
| `ccQueryManifold::operator=(ccQueryManifold const&)` | 50 | Complex |
| `ccQueryManifold::Normalize(unsigned short, ccQueryManifold::QMPhase, ccErr**) const` | 6 | Medium |
| `ccQueryManifold::GetOriginalMol() const` | 6 | Medium |
| `ccQueryManifold::NumInManifold() const` | 6 | Medium |
| `ccQueryManifold::GetMember(int) const` | 8 | Medium |
| `ccQueryManifold::UseForScreening(int) const` | 6 | Medium |
| `ccQueryManifold::UseForSearching(int) const` | 6 | Medium |
| `ccQueryManifold::GetAtomMap(int, ccMolecule const*) const` | 6 | Medium |
| `ccQueryManifold::GetBondMap(int, ccMolecule const*) const` | 6 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccQueryManifold::SetMol(ccSearchOptions const&, ccMoleculeOrReaction const*, TransferOwnership)`

- **符号原名**：`__ZN15ccQueryManifold6SetMolERK15ccSearchOptionsPK20ccMoleculeOrReaction17TransferOwnership`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：113 行

```asm
00000000000efcb4	stp	x24, x23, [sp, #-0x40]!
00000000000efcb8	stp	x22, x21, [sp, #0x10]
00000000000efcbc	stp	x20, x19, [sp, #0x20]
00000000000efcc0	stp	x29, x30, [sp, #0x30]
00000000000efcc4	add	x29, sp, #0x30
00000000000efcc8	mov	x19, x3
00000000000efccc	mov	x22, x2
00000000000efcd0	mov	x23, x1
00000000000efcd4	mov	x20, x0
00000000000efcd8	ldr	x0, [x0, #0x8]
00000000000efcdc	cbz	x0, 0xefcec
00000000000efce0	ldr	x8, [x0]
00000000000efce4	ldr	x8, [x8, #0x8]
00000000000efce8	blr	x8
00000000000efcec	str	xzr, [x20, #0x8]
00000000000efcf0	ldr	x0, [x20]
00000000000efcf4	cbz	x0, 0xefcfc
00000000000efcf8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000efcfc	str	xzr, [x20]
00000000000efd00	mov	w0, #0x20
00000000000efd04	bl	0x889298 ; symbol stub for: __Znwm
00000000000efd08	mov	x21, x0
00000000000efd0c	mov	x1, x23
00000000000efd10	bl	__ZN15ccSearchOptionsC2ERKS_
00000000000efd14	str	x21, [x20]
00000000000efd18	cbz	x22, 0xefd9c
00000000000efd1c	adrp	x1, 2259 ; 0x9c2000
00000000000efd20	add	x1, x1, #0x98
00000000000efd24	adrp	x2, 2261 ; 0x9c4000
00000000000efd28	add	x2, x2, #0x78
00000000000efd2c	mov	x0, x22
00000000000efd30	mov	x3, #0x0
00000000000efd34	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000000efd38	cbz	x0, 0xefd9c
00000000000efd3c	mov	x24, x0
00000000000efd40	ldr	x23, [x20, #0x8]
00000000000efd44	cbz	x23, 0xefd78
00000000000efd48	adrp	x1, 2256 ; 0x9bf000
00000000000efd4c	add	x1, x1, #0x5f8
00000000000efd50	adrp	x2, 2256 ; 0x9bf000
00000000000efd54	add	x2, x2, #0x608
00000000000efd58	mov	x0, x23
00000000000efd5c	mov	x3, #0x0
00000000000efd60	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000000efd64	cbnz	x0, 0xefdc4
00000000000efd68	ldr	x8, [x23]
00000000000efd6c	ldr	x8, [x8, #0x8]
00000000000efd70	mov	x0, x23
00000000000efd74	blr	x8
00000000000efd78	str	xzr, [x20, #0x8]
00000000000efd7c	mov	w0, #0x98
00000000000efd80	bl	0x889298 ; symbol stub for: __Znwm
00000000000efd84	mov	x21, x0
00000000000efd88	ldr	x1, [x20]
00000000000efd8c	mov	x2, x24
00000000000efd90	mov	x3, x19
00000000000efd94	bl	__ZN28ccQueryManifold_ReactionImplC2EP15ccSearchOptionsPK10ccReaction17TransferOwnership
00000000000efd98	b	0xefe44
00000000000efd9c	ldr	x23, [x20, #0x8]
00000000000efda0	cbz	x23, 0xefe00
00000000000efda4	adrp	x1, 2256 ; 0x9bf000
00000000000efda8	add	x1, x1, #0x5f8
00000000000efdac	adrp	x2, 2256 ; 0x9bf000
00000000000efdb0	add	x2, x2, #0x620
00000000000efdb4	mov	x0, x23
00000000000efdb8	mov	x3, #0x0
00000000000efdbc	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000000efdc0	cbz	x0, 0xefdf0
00000000000efdc4	ldr	x8, [x23]
00000000000efdc8	ldr	x4, [x8, #0x18]
00000000000efdcc	mov	x0, x23
00000000000efdd0	mov	x1, x21
00000000000efdd4	mov	x2, x22
00000000000efdd8	mov	x3, x19
00000000000efddc	ldp	x29, x30, [sp, #0x30]
00000000000efde0	ldp	x20, x19, [sp, #0x20]
00000000000efde4	ldp	x22, x21, [sp, #0x10]
00000000000efde8	ldp	x24, x23, [sp], #0x40
00000000000efdec	br	x4
00000000000efdf0	ldr	x8, [x23]
00000000000efdf4	ldr	x8, [x8, #0x8]
00000000000efdf8	mov	x0, x23
00000000000efdfc	blr	x8
00000000000efe00	str	xzr, [x20, #0x8]
00000000000efe04	cbz	x22, 0xefe28
00000000000efe08	adrp	x1, 2259 ; 0x9c2000
00000000000efe0c	add	x1, x1, #0x98
00000000000efe10	adrp	x2, 2278 ; 0x9d5000
00000000000efe14	add	x2, x2, #0xc68
00000000000efe18	mov	x0, x22
00000000000efe1c	mov	x3, #0x0
00000000000efe20	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000000efe24	mov	x22, x0
00000000000efe28	mov	w0, #0x38
00000000000efe2c	bl	0x889298 ; symbol stub for: __Znwm
00000000000efe30	mov	x21, x0
00000000000efe34	ldr	x1, [x20]
00000000000efe38	mov	x2, x22
00000000000efe3c	mov	x3, x19
00000000000efe40	bl	__ZN28ccQueryManifold_MoleculeImplC2EP15ccSearchOptionsPK10ccMolecule17TransferOwnership
00000000000efe44	str	x21, [x20, #0x8]
00000000000efe48	ldp	x29, x30, [sp, #0x30]
00000000000efe4c	ldp	x20, x19, [sp, #0x20]
00000000000efe50	ldp	x22, x21, [sp, #0x10]
00000000000efe54	ldp	x24, x23, [sp], #0x40
00000000000efe58	ret
00000000000efe5c	b	0xefe64
00000000000efe60	b	0xefe64
00000000000efe64	mov	x19, x0
00000000000efe68	mov	x0, x21
00000000000efe6c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000efe70	mov	x0, x19
00000000000efe74	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccQueryManifold::operator=(ccQueryManifold const&)`

- **符号原名**：`__ZN15ccQueryManifoldaSERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：50 行

```asm
00000000000efec8	stp	x22, x21, [sp, #-0x30]!
00000000000efecc	stp	x20, x19, [sp, #0x10]
00000000000efed0	stp	x29, x30, [sp, #0x20]
00000000000efed4	add	x29, sp, #0x20
00000000000efed8	mov	x20, x1
00000000000efedc	mov	x19, x0
00000000000efee0	ldr	x0, [x0]
00000000000efee4	cbz	x0, 0xefeec
00000000000efee8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000efeec	str	xzr, [x19]
00000000000efef0	ldr	x22, [x20]
00000000000efef4	mov	w0, #0x20
00000000000efef8	bl	0x889298 ; symbol stub for: __Znwm
00000000000efefc	mov	x21, x0
00000000000eff00	cbz	x22, 0xeff14
00000000000eff04	mov	x0, x21
00000000000eff08	mov	x1, x22
00000000000eff0c	bl	__ZN15ccSearchOptionsC2ERKS_
00000000000eff10	b	0xeff20
00000000000eff14	mov	x0, x21
00000000000eff18	mov	w1, #0x0
00000000000eff1c	bl	__ZN15ccSearchOptionsC2Eb
00000000000eff20	str	x21, [x19]
00000000000eff24	ldr	x0, [x19, #0x8]
00000000000eff28	cbz	x0, 0xeff38
00000000000eff2c	ldr	x8, [x0]
00000000000eff30	ldr	x8, [x8, #0x8]
00000000000eff34	blr	x8
00000000000eff38	str	xzr, [x19, #0x8]
00000000000eff3c	ldr	x0, [x20, #0x8]
00000000000eff40	cbz	x0, 0xeff64
00000000000eff44	ldr	x8, [x0]
00000000000eff48	ldr	x8, [x8, #0x10]
00000000000eff4c	blr	x8
00000000000eff50	str	x0, [x19, #0x8]
00000000000eff54	ldr	x1, [x19]
00000000000eff58	ldr	x8, [x0]
00000000000eff5c	ldr	x8, [x8, #0x60]
00000000000eff60	blr	x8
00000000000eff64	mov	x0, x19
00000000000eff68	ldp	x29, x30, [sp, #0x20]
00000000000eff6c	ldp	x20, x19, [sp, #0x10]
00000000000eff70	ldp	x22, x21, [sp], #0x30
00000000000eff74	ret
00000000000eff78	b	0xeff7c
00000000000eff7c	mov	x19, x0
00000000000eff80	mov	x0, x21
00000000000eff84	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000eff88	mov	x0, x19
00000000000eff8c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccQueryManifold::ccQueryManifold(ccSearchOptions const&, ccMoleculeOrReaction const*, TransferOwnership)`

- **符号原名**：`__ZN15ccQueryManifoldC2ERK15ccSearchOptionsPK20ccMoleculeOrReaction17TransferOwnership`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：31 行

```asm
00000000000efc38	stp	x24, x23, [sp, #-0x40]!
00000000000efc3c	stp	x22, x21, [sp, #0x10]
00000000000efc40	stp	x20, x19, [sp, #0x20]
00000000000efc44	stp	x29, x30, [sp, #0x30]
00000000000efc48	add	x29, sp, #0x30
00000000000efc4c	mov	x20, x3
00000000000efc50	mov	x21, x2
00000000000efc54	mov	x22, x1
00000000000efc58	mov	x19, x0
00000000000efc5c	mov	w0, #0x20
00000000000efc60	bl	0x889298 ; symbol stub for: __Znwm
00000000000efc64	mov	x23, x0
00000000000efc68	mov	x1, x22
00000000000efc6c	bl	__ZN15ccSearchOptionsC2ERKS_
00000000000efc70	stp	x23, xzr, [x19]
00000000000efc74	mov	x0, x19
00000000000efc78	mov	x1, x22
00000000000efc7c	mov	x2, x21
00000000000efc80	mov	x3, x20
00000000000efc84	bl	__ZN15ccQueryManifold6SetMolERK15ccSearchOptionsPK20ccMoleculeOrReaction17TransferOwnership
00000000000efc88	mov	x0, x19
00000000000efc8c	ldp	x29, x30, [sp, #0x30]
00000000000efc90	ldp	x20, x19, [sp, #0x20]
00000000000efc94	ldp	x22, x21, [sp, #0x10]
00000000000efc98	ldp	x24, x23, [sp], #0x40
00000000000efc9c	ret
00000000000efca0	mov	x19, x0
00000000000efca4	mov	x0, x23
00000000000efca8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000efcac	mov	x0, x19
00000000000efcb0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccQueryManifold::ccQueryManifold()`

- **符号原名**：`__ZN15ccQueryManifoldC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
00000000000efbe8	stp	x20, x19, [sp, #-0x20]!
00000000000efbec	stp	x29, x30, [sp, #0x10]
00000000000efbf0	add	x29, sp, #0x10
00000000000efbf4	mov	x19, x0
00000000000efbf8	mov	w0, #0x20
00000000000efbfc	bl	0x889298 ; symbol stub for: __Znwm
00000000000efc00	mov	x20, x0
00000000000efc04	mov	w1, #0x0
00000000000efc08	bl	__ZN15ccSearchOptionsC2Eb
00000000000efc0c	stp	x20, xzr, [x19]
00000000000efc10	mov	x0, x19
00000000000efc14	ldp	x29, x30, [sp, #0x10]
00000000000efc18	ldp	x20, x19, [sp], #0x20
00000000000efc1c	ret
00000000000efc20	mov	x19, x0
00000000000efc24	mov	x0, x20
00000000000efc28	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000efc2c	mov	x0, x19
00000000000efc30	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccQueryManifold::~ccQueryManifold()`

- **符号原名**：`__ZN15ccQueryManifoldD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
00000000000efe7c	stp	x20, x19, [sp, #-0x20]!
00000000000efe80	stp	x29, x30, [sp, #0x10]
00000000000efe84	add	x29, sp, #0x10
00000000000efe88	mov	x19, x0
00000000000efe8c	ldr	x0, [x0, #0x8]
00000000000efe90	cbz	x0, 0xefea0
00000000000efe94	ldr	x8, [x0]
00000000000efe98	ldr	x8, [x8, #0x8]
00000000000efe9c	blr	x8
00000000000efea0	str	xzr, [x19, #0x8]
00000000000efea4	ldr	x0, [x19]
00000000000efea8	cbz	x0, 0xefeb0
00000000000efeac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000efeb0	str	xzr, [x19]
00000000000efeb4	mov	x0, x19
00000000000efeb8	ldp	x29, x30, [sp, #0x10]
00000000000efebc	ldp	x20, x19, [sp], #0x20
00000000000efec0	ret
```

### `ccQueryManifold::GetMember(int) const`

- **符号原名**：`__ZNK15ccQueryManifold9GetMemberEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
00000000000effd8	ldr	x0, [x0, #0x8]
00000000000effdc	cbz	x0, 0xeffec
00000000000effe0	ldr	x8, [x0]
00000000000effe4	ldr	x2, [x8, #0x38]
00000000000effe8	br	x2
00000000000effec	adrp	x0, 2310 ; 0x9f5000
00000000000efff0	add	x0, x0, #0xea8
00000000000efff4	ret
```

### `ccQueryManifold::Normalize(unsigned short, ccQueryManifold::QMPhase, ccErr**) const`

- **符号原名**：`__ZNK15ccQueryManifold9NormalizeEtNS_7QMPhaseEPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：6 行

```asm
00000000000eff90	ldr	x0, [x0, #0x8]
00000000000eff94	cbz	x0, 0xeffa4
00000000000eff98	ldr	x8, [x0]
00000000000eff9c	ldr	x4, [x8, #0x20]
00000000000effa0	br	x4
00000000000effa4	ret
```

### `ccQueryManifold::GetOriginalMol() const`

- **符号原名**：`__ZNK15ccQueryManifold14GetOriginalMolEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：6 行

```asm
00000000000effa8	ldr	x0, [x0, #0x8]
00000000000effac	cbz	x0, 0xeffbc
00000000000effb0	ldr	x8, [x0]
00000000000effb4	ldr	x1, [x8, #0x28]
00000000000effb8	br	x1
00000000000effbc	ret
```

### `ccQueryManifold::NumInManifold() const`

- **符号原名**：`__ZNK15ccQueryManifold13NumInManifoldEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：6 行

```asm
00000000000effc0	ldr	x0, [x0, #0x8]
00000000000effc4	cbz	x0, 0xeffd4
00000000000effc8	ldr	x8, [x0]
00000000000effcc	ldr	x1, [x8, #0x30]
00000000000effd0	br	x1
00000000000effd4	ret
```

### `ccQueryManifold::UseForScreening(int) const`

- **符号原名**：`__ZNK15ccQueryManifold15UseForScreeningEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：6 行

```asm
00000000000efff8	ldr	x0, [x0, #0x8]
00000000000efffc	cbz	x0, 0xf000c
00000000000f0000	ldr	x8, [x0]
00000000000f0004	ldr	x2, [x8, #0x40]
00000000000f0008	br	x2
00000000000f000c	ret
```

### `ccQueryManifold::UseForSearching(int) const`

- **符号原名**：`__ZNK15ccQueryManifold15UseForSearchingEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：6 行

```asm
00000000000f0010	ldr	x0, [x0, #0x8]
00000000000f0014	cbz	x0, 0xf0024
00000000000f0018	ldr	x8, [x0]
00000000000f001c	ldr	x2, [x8, #0x48]
00000000000f0020	br	x2
00000000000f0024	ret
```

### `ccQueryManifold::GetAtomMap(int, ccMolecule const*) const`

- **符号原名**：`__ZNK15ccQueryManifold10GetAtomMapEiPK10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：6 行

```asm
00000000000f0028	ldr	x0, [x0, #0x8]
00000000000f002c	cbz	x0, 0xf003c
00000000000f0030	ldr	x8, [x0]
00000000000f0034	ldr	x3, [x8, #0x50]
00000000000f0038	br	x3
00000000000f003c	ret
```

### `ccQueryManifold::GetBondMap(int, ccMolecule const*) const`

- **符号原名**：`__ZNK15ccQueryManifold10GetBondMapEiPK10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：6 行

```asm
00000000000f0040	ldr	x0, [x0, #0x8]
00000000000f0044	cbz	x0, 0xf0054
00000000000f0048	ldr	x8, [x0]
00000000000f004c	ldr	x3, [x8, #0x58]
00000000000f0050	br	x3
00000000000f0054	ret
```


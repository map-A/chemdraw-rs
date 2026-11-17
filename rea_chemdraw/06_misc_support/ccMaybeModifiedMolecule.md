# 类反汇编规范：`ccMaybeModifiedMolecule`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccMaybeModifiedMolecule::ccMaybeModifiedMolecule(ccMolecule const&)` | 37 | Complex |
| `ccMaybeModifiedMolecule::ccMaybeModifiedMolecule(ccMolecule const&)` | 1 | Trivial/Inline |
| `ccMaybeModifiedMolecule::MakeEditableVersion()` | 23 | Medium |
| `ccMaybeModifiedMolecule::~ccMaybeModifiedMolecule()` | 20 | Medium |
| `ccMaybeModifiedMolecule::~ccMaybeModifiedMolecule()` | 1 | Trivial/Inline |
| `ccMaybeModifiedMolecule::~ccMaybeModifiedMolecule()` | 5 | Medium |
| `ccMaybeModifiedMolecule::Release()` | 9 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccMaybeModifiedMolecule::ccMaybeModifiedMolecule(ccMolecule const&)`

- **符号原名**：`__ZN23ccMaybeModifiedMoleculeC2ERK10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：37 行

```asm
000000000022f10c	stp	x22, x21, [sp, #-0x30]!
000000000022f110	stp	x20, x19, [sp, #0x10]
000000000022f114	stp	x29, x30, [sp, #0x20]
000000000022f118	add	x29, sp, #0x20
000000000022f11c	mov	x21, x1
000000000022f120	mov	x19, x0
000000000022f124	adrp	x8, 1939 ; 0x9c2000
000000000022f128	add	x8, x8, #0xe30
000000000022f12c	stp	x8, x1, [x0]
000000000022f130	str	x1, [x0, #0x10]
000000000022f134	mov	w0, #0x1d0
000000000022f138	bl	0x889298 ; symbol stub for: __Znwm
000000000022f13c	mov	x20, x0
000000000022f140	ldr	x8, [x21]
000000000022f144	ldr	x8, [x8, #0x130]
000000000022f148	mov	x0, x21
000000000022f14c	blr	x8
000000000022f150	mov	x22, x0
000000000022f154	ldr	x8, [x21]
000000000022f158	ldr	x8, [x8, #0x138]
000000000022f15c	mov	x0, x21
000000000022f160	blr	x8
000000000022f164	mov	x2, x0
000000000022f168	mov	x0, x20
000000000022f16c	mov	x1, x22
000000000022f170	bl	__ZN16ccRenumberingMapC1Eii
000000000022f174	str	x20, [x19, #0x18]
000000000022f178	mov	x0, x19
000000000022f17c	ldp	x29, x30, [sp, #0x20]
000000000022f180	ldp	x20, x19, [sp, #0x10]
000000000022f184	ldp	x22, x21, [sp], #0x30
000000000022f188	ret
000000000022f18c	mov	x19, x0
000000000022f190	mov	x0, x20
000000000022f194	bl	0x889280 ; symbol stub for: __ZdlPv
000000000022f198	mov	x0, x19
000000000022f19c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccMaybeModifiedMolecule::MakeEditableVersion()`

- **符号原名**：`__ZN23ccMaybeModifiedMolecule19MakeEditableVersionEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
000000000022f1a4	stp	x22, x21, [sp, #-0x30]!
000000000022f1a8	stp	x20, x19, [sp, #0x10]
000000000022f1ac	stp	x29, x30, [sp, #0x20]
000000000022f1b0	add	x29, sp, #0x20
000000000022f1b4	ldp	x20, x8, [x0, #0x8]
000000000022f1b8	cmp	x20, x8
000000000022f1bc	b.ne	0x22f1dc
000000000022f1c0	mov	x19, x0
000000000022f1c4	mov	w0, #0x118
000000000022f1c8	bl	0x889298 ; symbol stub for: __Znwm
000000000022f1cc	mov	x21, x0
000000000022f1d0	mov	x1, x20
000000000022f1d4	bl	__ZN10ccMoleculeC1ERKS_
000000000022f1d8	str	x21, [x19, #0x10]
000000000022f1dc	ldp	x29, x30, [sp, #0x20]
000000000022f1e0	ldp	x20, x19, [sp, #0x10]
000000000022f1e4	ldp	x22, x21, [sp], #0x30
000000000022f1e8	ret
000000000022f1ec	mov	x19, x0
000000000022f1f0	mov	x0, x21
000000000022f1f4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000022f1f8	mov	x0, x19
000000000022f1fc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccMaybeModifiedMolecule::~ccMaybeModifiedMolecule()`

- **符号原名**：`__ZN23ccMaybeModifiedMoleculeD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
000000000022f200	stp	x20, x19, [sp, #-0x20]!
000000000022f204	stp	x29, x30, [sp, #0x10]
000000000022f208	add	x29, sp, #0x10
000000000022f20c	mov	x19, x0
000000000022f210	adrp	x8, 1939 ; 0x9c2000
000000000022f214	add	x8, x8, #0xe30
000000000022f218	str	x8, [x0]
000000000022f21c	ldp	x8, x0, [x0, #0x8]
000000000022f220	cmp	x8, x0
000000000022f224	ccmp	x0, #0x0, #0x4, ne
000000000022f228	b.eq	0x22f238
000000000022f22c	ldr	x8, [x0]
000000000022f230	ldr	x8, [x8, #0x8]
000000000022f234	blr	x8
000000000022f238	add	x0, x19, #0x18
000000000022f23c	bl	__Z13DeleteAndNullI16ccRenumberingMapEvRPT_
000000000022f240	mov	x0, x19
000000000022f244	ldp	x29, x30, [sp, #0x10]
000000000022f248	ldp	x20, x19, [sp], #0x20
000000000022f24c	ret
```

### `ccMaybeModifiedMolecule::Release()`

- **符号原名**：`__ZN23ccMaybeModifiedMolecule7ReleaseEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
000000000022f298	ldp	x8, x9, [x0, #0x8]
000000000022f29c	cmp	x8, x9
000000000022f2a0	b.eq	0x22f2b0
000000000022f2a4	str	xzr, [x0, #0x10]
000000000022f2a8	mov	x0, x9
000000000022f2ac	ret
000000000022f2b0	mov	x0, x8
000000000022f2b4	mov	w1, #0x0
000000000022f2b8	b	__ZNK10ccMolecule5CloneEj
```

### `ccMaybeModifiedMolecule::~ccMaybeModifiedMolecule()`

- **符号原名**：`__ZN23ccMaybeModifiedMoleculeD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000022f284	stp	x29, x30, [sp, #-0x10]!
000000000022f288	mov	x29, sp
000000000022f28c	bl	__ZN23ccMaybeModifiedMoleculeD2Ev
000000000022f290	ldp	x29, x30, [sp], #0x10
000000000022f294	b	0x889280 ; symbol stub for: __ZdlPv
```


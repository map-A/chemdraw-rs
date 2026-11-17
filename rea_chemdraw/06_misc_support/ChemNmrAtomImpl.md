# 类反汇编规范：`ChemNmrAtomImpl`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：12

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ChemNmrAtomImpl::ChemNmrAtomImpl(ChemNmrMoleculeImpl*, int)` | 44 | Complex |
| `ChemNmrAtomImpl::ChemNmrAtomImpl(ChemNmrMoleculeImpl*, int)` | 1 | Trivial/Inline |
| `ChemNmrAtomImpl::~ChemNmrAtomImpl()` | 1 | Trivial/Inline |
| `ChemNmrAtomImpl::~ChemNmrAtomImpl()` | 5 | Medium |
| `ChemNmrAtomImpl::GetId() const` | 2 | Trivial/Inline |
| `ChemNmrAtomImpl::GetXy() const` | 2 | Trivial/Inline |
| `ChemNmrAtomImpl::GetXyz() const` | 3 | Trivial/Inline |
| `ChemNmrAtomImpl::GetCharge() const` | 2 | Trivial/Inline |
| `ChemNmrAtomImpl::GetType() const` | 11 | Medium |
| `ChemNmrAtomImpl::GetNumBonds() const` | 2 | Trivial/Inline |
| `ChemNmrAtomImpl::GetBonds() const` | 2 | Trivial/Inline |
| `ChemNmrAtomImpl::~ChemNmrAtomImpl()` | 18 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ChemNmrAtomImpl::ChemNmrAtomImpl(ChemNmrMoleculeImpl*, int)`

- **符号原名**：`__ZN15ChemNmrAtomImplC2EP19ChemNmrMoleculeImpli`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：44 行

```asm
000000000014268c	stp	x22, x21, [sp, #-0x30]!
0000000000142690	stp	x20, x19, [sp, #0x10]
0000000000142694	stp	x29, x30, [sp, #0x20]
0000000000142698	add	x29, sp, #0x20
000000000014269c	mov	x19, x0
00000000001426a0	adrp	x8, 1347 ; 0x685000
00000000001426a4	add	x8, x8, #0xeb8
00000000001426a8	add	x8, x8, #0x10
00000000001426ac	str	x8, [x0]
00000000001426b0	mov	x8, x0
00000000001426b4	str	xzr, [x8, #0x60]!
00000000001426b8	mov	x20, x0
00000000001426bc	str	x8, [x20, #0x58]!
00000000001426c0	str	xzr, [x0, #0x68]
00000000001426c4	movi.2d	v0, #0000000000000000
00000000001426c8	stp	q0, q0, [x0, #0x10]
00000000001426cc	stp	q0, q0, [x0, #0x30]
00000000001426d0	str	xzr, [x0, #0x50]
00000000001426d4	tbnz	w2, #0x1f, 0x1426ec
00000000001426d8	str	w2, [x19, #0x8]
00000000001426dc	mov	x0, x1
00000000001426e0	mov	x1, x19
00000000001426e4	bl	__ZN19ChemNmrMoleculeImpl3AddEP15ChemNmrAtomImpli
00000000001426e8	b	0x142700
00000000001426ec	mov	x0, x1
00000000001426f0	mov	x1, x19
00000000001426f4	mov	w2, #-0x1
00000000001426f8	bl	__ZN19ChemNmrMoleculeImpl3AddEP15ChemNmrAtomImpli
00000000001426fc	str	w0, [x19, #0x8]
0000000000142700	mov	x0, x19
0000000000142704	ldp	x29, x30, [sp, #0x20]
0000000000142708	ldp	x20, x19, [sp, #0x10]
000000000014270c	ldp	x22, x21, [sp], #0x30
0000000000142710	ret
0000000000142714	mov	x21, x0
0000000000142718	ldr	x1, [x19, #0x60]
000000000014271c	mov	x0, x20
0000000000142720	bl	__ZNSt3__16__treeIPN7ChemNMR4BondENS1_9PtrIsLessENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000142724	ldrsb	w8, [x19, #0x57]
0000000000142728	tbz	w8, #0x1f, 0x142734
000000000014272c	ldr	x0, [x19, #0x40]
0000000000142730	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000142734	mov	x0, x21
0000000000142738	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ChemNmrAtomImpl::~ChemNmrAtomImpl()`

- **符号原名**：`__ZN15ChemNmrAtomImplD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
0000000000142fe0	stp	x20, x19, [sp, #-0x20]!
0000000000142fe4	stp	x29, x30, [sp, #0x10]
0000000000142fe8	add	x29, sp, #0x10
0000000000142fec	mov	x19, x0
0000000000142ff0	adrp	x8, 1347 ; 0x685000
0000000000142ff4	add	x8, x8, #0xeb8
0000000000142ff8	add	x8, x8, #0x10
0000000000142ffc	str	x8, [x0], #0x58
0000000000143000	ldr	x1, [x19, #0x60]
0000000000143004	bl	__ZNSt3__16__treeIPN7ChemNMR4BondENS1_9PtrIsLessENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000143008	ldrsb	w8, [x19, #0x57]
000000000014300c	tbz	w8, #0x1f, 0x143018
0000000000143010	ldr	x0, [x19, #0x40]
0000000000143014	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000143018	mov	x0, x19
000000000014301c	ldp	x29, x30, [sp, #0x10]
0000000000143020	ldp	x20, x19, [sp], #0x20
0000000000143024	ret
```

### `ChemNmrAtomImpl::GetType() const`

- **符号原名**：`__ZNK15ChemNmrAtomImpl7GetTypeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
0000000000142be0	ldrsb	w9, [x0, #0x57]
0000000000142be4	tbnz	w9, #0x1f, 0x142c00
0000000000142be8	add	x9, x0, #0x40
0000000000142bec	ldr	q0, [x9]
0000000000142bf0	str	q0, [x8]
0000000000142bf4	ldr	x9, [x9, #0x10]
0000000000142bf8	str	x9, [x8, #0x10]
0000000000142bfc	ret
0000000000142c00	ldp	x1, x2, [x0, #0x40]
0000000000142c04	mov	x0, x8
0000000000142c08	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
```

### `ChemNmrAtomImpl::~ChemNmrAtomImpl()`

- **符号原名**：`__ZN15ChemNmrAtomImplD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000142ba8	stp	x29, x30, [sp, #-0x10]!
0000000000142bac	mov	x29, sp
0000000000142bb0	bl	__ZN15ChemNmrAtomImplD2Ev
0000000000142bb4	ldp	x29, x30, [sp], #0x10
0000000000142bb8	b	0x5759a4 ; symbol stub for: __ZdlPv
```


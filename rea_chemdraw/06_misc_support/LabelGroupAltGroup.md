# 类反汇编规范：`LabelGroupAltGroup`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `LabelGroupAltGroup::LabelGroupAltGroup(CDAltGroup*)` | 71 | Complex |
| `LabelGroupAltGroup::LabelGroupAltGroup(CDAltGroup*)` | 1 | Trivial/Inline |
| `LabelGroupAltGroup::GetAvailableValences(int*, int*) const` | 4 | Trivial/Inline |
| `LabelGroupAltGroup::TestConnection(LabelGroupReal*, int, preferredConnection) const` | 1 | Trivial/Inline |
| `LabelGroupAltGroup::Clone() const` | 29 | Medium |
| `LabelGroupAltGroup::ConvertLGNode(AtomBondTable&)` | 22 | Medium |
| `LabelGroupAltGroup::~LabelGroupAltGroup()` | 1 | Trivial/Inline |
| `LabelGroupAltGroup::~LabelGroupAltGroup()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `LabelGroupAltGroup::LabelGroupAltGroup(CDAltGroup*)`

- **符号原名**：`__ZN18LabelGroupAltGroupC2EP10CDAltGroup`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：71 行

```asm
0000000000140eb4	sub	sp, sp, #0x140
0000000000140eb8	stp	x28, x27, [sp, #0x110]
0000000000140ebc	stp	x20, x19, [sp, #0x120]
0000000000140ec0	stp	x29, x30, [sp, #0x130]
0000000000140ec4	add	x29, sp, #0x130
0000000000140ec8	mov	x19, x0
0000000000140ecc	adrp	x8, 1338 ; 0x67a000
0000000000140ed0	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000140ed4	ldr	x8, [x8]
0000000000140ed8	stur	x8, [x29, #-0x28]
0000000000140edc	adrp	x8, 1487 ; 0x70f000
0000000000140ee0	add	x8, x8, #0xd20
0000000000140ee4	ldr	w9, [x8]
0000000000140ee8	str	w9, [x0, #0x10]
0000000000140eec	stp	xzr, xzr, [x0, #0x20]
0000000000140ef0	str	xzr, [x0, #0x18]
0000000000140ef4	strb	wzr, [x0, #0x30]
0000000000140ef8	mov	w10, #-0x1
0000000000140efc	str	w10, [x0, #0x34]
0000000000140f00	add	w9, w9, #0x1
0000000000140f04	str	w9, [x8]
0000000000140f08	adrp	x8, 1487 ; 0x70f000
0000000000140f0c	add	x8, x8, #0xd24
0000000000140f10	ldr	w9, [x8]
0000000000140f14	add	w9, w9, #0x1
0000000000140f18	adrp	x10, 1349 ; 0x685000
0000000000140f1c	add	x10, x10, #0xb40
0000000000140f20	str	w9, [x8]
0000000000140f24	stp	x10, x0, [x0]
0000000000140f28	stp	x1, xzr, [x0, #0x38]
0000000000140f2c	ldrsb	w9, [x1, #0x107]
0000000000140f30	tbnz	w9, #0x1f, 0x140f40
0000000000140f34	add	x8, x1, #0xf0
0000000000140f38	and	x20, x9, #0xff
0000000000140f3c	b	0x140f48
0000000000140f40	ldr	x8, [x1, #0xf0]
0000000000140f44	ldr	w20, [x1, #0xf8]
0000000000140f48	adrp	x9, 1349 ; 0x685000
0000000000140f4c	add	x9, x9, #0xc90
0000000000140f50	add	x9, x9, #0x10
0000000000140f54	str	x9, [sp]
0000000000140f58	mov	x9, sp
0000000000140f5c	add	x0, x9, #0x8
0000000000140f60	mov	x1, x8
0000000000140f64	mov	x2, x20
0000000000140f68	bl	0x5762e0 ; symbol stub for: _strncpy
0000000000140f6c	strb	wzr, [x0, x20]
0000000000140f70	adrp	x0, 1484 ; 0x70c000
0000000000140f74	add	x0, x0, #0x9b0
0000000000140f78	mov	x1, sp
0000000000140f7c	mov	x2, sp
0000000000140f80	bl	__ZNSt3__16__treeI15StringContainer14CompareStringsNS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
0000000000140f84	str	x0, [x19, #0x40]
0000000000140f88	ldur	x8, [x29, #-0x28]
0000000000140f8c	adrp	x9, 1338 ; 0x67a000
0000000000140f90	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000140f94	ldr	x9, [x9]
0000000000140f98	cmp	x9, x8
0000000000140f9c	b.ne	0x140fb8
0000000000140fa0	mov	x0, x19
0000000000140fa4	ldp	x29, x30, [sp, #0x130]
0000000000140fa8	ldp	x20, x19, [sp, #0x120]
0000000000140fac	ldp	x28, x27, [sp, #0x110]
0000000000140fb0	add	sp, sp, #0x140
0000000000140fb4	ret
0000000000140fb8	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
0000000000140fbc	mov	x20, x0
0000000000140fc0	mov	x0, x19
0000000000140fc4	bl	__ZN14LabelGroupRealD2Ev
0000000000140fc8	mov	x0, x20
0000000000140fcc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LabelGroupAltGroup::Clone() const`

- **符号原名**：`__ZNK18LabelGroupAltGroup5CloneEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
0000000000140fec	stp	x20, x19, [sp, #-0x20]!
0000000000140ff0	stp	x29, x30, [sp, #0x10]
0000000000140ff4	add	x29, sp, #0x10
0000000000140ff8	mov	x20, x0
0000000000140ffc	mov	w0, #0x48
0000000000141000	bl	0x5759bc ; symbol stub for: __Znwm
0000000000141004	mov	x19, x0
0000000000141008	ldr	x1, [x20, #0x38]
000000000014100c	bl	__ZN18LabelGroupAltGroupC2EP10CDAltGroup
0000000000141010	mov	x0, x19
0000000000141014	mov	x1, x20
0000000000141018	bl	__ZN14LabelGroupReal19CopyConnectionsFromEPKS_
000000000014101c	ldr	x8, [x20, #0x8]
0000000000141020	str	x8, [x19, #0x8]
0000000000141024	mov	x0, x19
0000000000141028	ldp	x29, x30, [sp, #0x10]
000000000014102c	ldp	x20, x19, [sp], #0x20
0000000000141030	ret
0000000000141034	mov	x20, x0
0000000000141038	ldr	x8, [x19]
000000000014103c	ldr	x8, [x8, #0x10]
0000000000141040	mov	x0, x19
0000000000141044	blr	x8
0000000000141048	b	0x141058
000000000014104c	mov	x20, x0
0000000000141050	mov	x0, x19
0000000000141054	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000141058	mov	x0, x20
000000000014105c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `LabelGroupAltGroup::ConvertLGNode(AtomBondTable&)`

- **符号原名**：`__ZN18LabelGroupAltGroup13ConvertLGNodeER13AtomBondTable`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
0000000000141060	stp	x22, x21, [sp, #-0x30]!
0000000000141064	stp	x20, x19, [sp, #0x10]
0000000000141068	stp	x29, x30, [sp, #0x20]
000000000014106c	add	x29, sp, #0x20
0000000000141070	mov	x19, x1
0000000000141074	mov	x20, x0
0000000000141078	ldrsw	x8, [x0, #0x10]
000000000014107c	ldr	x9, [x1]
0000000000141080	mov	w10, #0xd0
0000000000141084	smaddl	x21, w8, w10, x9
0000000000141088	ldr	x8, [x0, #0x40]
000000000014108c	add	x1, x8, #0x28
0000000000141090	mov	x0, x21
0000000000141094	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000141098	mov	w8, #0xc9
000000000014109c	strh	w8, [x21, #0x18]
00000000001410a0	mov	x0, x20
00000000001410a4	mov	x1, x19
00000000001410a8	ldp	x29, x30, [sp, #0x20]
00000000001410ac	ldp	x20, x19, [sp, #0x10]
00000000001410b0	ldp	x22, x21, [sp], #0x30
00000000001410b4	b	__ZN14LabelGroupReal21HookUpConnectionBondsER13AtomBondTable
```

### `LabelGroupAltGroup::~LabelGroupAltGroup()`

- **符号原名**：`__ZN18LabelGroupAltGroupD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000141380	stp	x29, x30, [sp, #-0x10]!
0000000000141384	mov	x29, sp
0000000000141388	bl	__ZN14LabelGroupRealD2Ev
000000000014138c	ldp	x29, x30, [sp], #0x10
0000000000141390	b	0x5759a4 ; symbol stub for: __ZdlPv
```


# 类反汇编规范：`Cluster`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：10

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `Cluster::Cluster()` | 21 | Medium |
| `Cluster::Cluster()` | 1 | Trivial/Inline |
| `Cluster::Cluster(Cluster const&)` | 22 | Medium |
| `Cluster::Cluster(Cluster const&)` | 1 | Trivial/Inline |
| `Cluster::AddMember(int, ccSet const&)` | 19 | Medium |
| `Cluster::RemoveMember(int, ccSet const&)` | 19 | Medium |
| `Cluster::~Cluster()` | 14 | Medium |
| `Cluster::TimeToReassess() const` | 22 | Medium |
| `Cluster::Comparison_Descending(Cluster const&, Cluster const&)` | 22 | Medium |
| `Cluster::operator=(Cluster const&)` | 17 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `Cluster::Cluster(Cluster const&)`

- **符号原名**：`__ZN7ClusterC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
0000000000268368	stp	x20, x19, [sp, #-0x20]!
000000000026836c	stp	x29, x30, [sp, #0x10]
0000000000268370	add	x29, sp, #0x10
0000000000268374	mov	x20, x1
0000000000268378	mov	x19, x0
000000000026837c	bl	__ZN5ccSetC1ERKS_
0000000000268380	ldr	d0, [x20, #0x58]
0000000000268384	str	d0, [x0, #0x58]
0000000000268388	add	x0, x0, #0x60
000000000026838c	add	x1, x20, #0x60
0000000000268390	bl	__ZN15FrequencyVectorC2ERKS_
0000000000268394	stp	xzr, xzr, [x19, #0xa8]
0000000000268398	str	xzr, [x19, #0xb8]
000000000026839c	mov	x0, x19
00000000002683a0	ldp	x29, x30, [sp, #0x10]
00000000002683a4	ldp	x20, x19, [sp], #0x20
00000000002683a8	ret
00000000002683ac	mov	x20, x0
00000000002683b0	mov	x0, x19
00000000002683b4	bl	__ZN5ccSetD1Ev
00000000002683b8	mov	x0, x20
00000000002683bc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Cluster::TimeToReassess() const`

- **符号原名**：`__ZNK7Cluster14TimeToReassessEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
0000000000269384	stp	x22, x21, [sp, #-0x30]!
0000000000269388	stp	x20, x19, [sp, #0x10]
000000000026938c	stp	x29, x30, [sp, #0x20]
0000000000269390	add	x29, sp, #0x20
0000000000269394	mov	x19, x0
0000000000269398	ldp	w21, w20, [x0, #0x58]
000000000026939c	ldr	w0, [x0, #0x54]
00000000002693a0	tbz	w0, #0x1f, 0x2693b0
00000000002693a4	mov	x0, x19
00000000002693a8	bl	__ZNK5ccSet14CountTotalBitsEv
00000000002693ac	str	w0, [x19, #0x54]
00000000002693b0	sub	w8, w21, w20
00000000002693b4	scvtf	d0, w8
00000000002693b8	scvtf	d1, w0
00000000002693bc	fmov	d2, #0.25000000
00000000002693c0	fmul	d1, d1, d2
00000000002693c4	fcmp	d1, d0
00000000002693c8	cset	w0, mi
00000000002693cc	ldp	x29, x30, [sp, #0x20]
00000000002693d0	ldp	x20, x19, [sp, #0x10]
00000000002693d4	ldp	x22, x21, [sp], #0x30
00000000002693d8	ret
```

### `Cluster::Comparison_Descending(Cluster const&, Cluster const&)`

- **符号原名**：`__ZN7Cluster21Comparison_DescendingERKS_S1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
000000000026996c	stp	x22, x21, [sp, #-0x30]!
0000000000269970	stp	x20, x19, [sp, #0x10]
0000000000269974	stp	x29, x30, [sp, #0x20]
0000000000269978	add	x29, sp, #0x20
000000000026997c	mov	x19, x1
0000000000269980	ldr	w20, [x0, #0x54]
0000000000269984	tbz	w20, #0x1f, 0x269998
0000000000269988	mov	x21, x0
000000000026998c	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000269990	mov	x20, x0
0000000000269994	str	w0, [x21, #0x54]
0000000000269998	ldr	w0, [x19, #0x54]
000000000026999c	tbz	w0, #0x1f, 0x2699ac
00000000002699a0	mov	x0, x19
00000000002699a4	bl	__ZNK5ccSet14CountTotalBitsEv
00000000002699a8	str	w0, [x19, #0x54]
00000000002699ac	cmp	w20, w0
00000000002699b0	cset	w0, gt
00000000002699b4	ldp	x29, x30, [sp, #0x20]
00000000002699b8	ldp	x20, x19, [sp, #0x10]
00000000002699bc	ldp	x22, x21, [sp], #0x30
00000000002699c0	ret
```

### `Cluster::Cluster()`

- **符号原名**：`__ZN7ClusterC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
0000000000268310	stp	x20, x19, [sp, #-0x20]!
0000000000268314	stp	x29, x30, [sp, #0x10]
0000000000268318	add	x29, sp, #0x10
000000000026831c	mov	x19, x0
0000000000268320	mov	w1, #-0x1
0000000000268324	bl	__ZN5ccSetC1Ei
0000000000268328	add	x0, x0, #0x60
000000000026832c	mov	w1, #0x0
0000000000268330	bl	__ZN15FrequencyVectorC2Ei
0000000000268334	stp	xzr, xzr, [x19, #0xa8]
0000000000268338	str	xzr, [x19, #0xb8]
000000000026833c	str	xzr, [x19, #0x58]
0000000000268340	mov	x0, x19
0000000000268344	ldp	x29, x30, [sp, #0x10]
0000000000268348	ldp	x20, x19, [sp], #0x20
000000000026834c	ret
0000000000268350	mov	x20, x0
0000000000268354	mov	x0, x19
0000000000268358	bl	__ZN5ccSetD1Ev
000000000026835c	mov	x0, x20
0000000000268360	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `Cluster::AddMember(int, ccSet const&)`

- **符号原名**：`__ZN7Cluster9AddMemberEiRK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
00000000002683c4	stp	x20, x19, [sp, #-0x20]!
00000000002683c8	stp	x29, x30, [sp, #0x10]
00000000002683cc	add	x29, sp, #0x10
00000000002683d0	mov	x19, x1
00000000002683d4	mov	x20, x0
00000000002683d8	add	x0, x0, #0x60
00000000002683dc	mov	x1, x2
00000000002683e0	mov	w2, #0x1
00000000002683e4	bl	__ZN15FrequencyVector12AddBitStringERK5ccSetb
00000000002683e8	mov	x0, x20
00000000002683ec	mov	x1, x19
00000000002683f0	mov	w2, #0x1
00000000002683f4	bl	__ZN5ccSet6SetMemEib
00000000002683f8	ldr	w8, [x20, #0x58]
00000000002683fc	add	w8, w8, #0x1
0000000000268400	str	w8, [x20, #0x58]
0000000000268404	ldp	x29, x30, [sp, #0x10]
0000000000268408	ldp	x20, x19, [sp], #0x20
000000000026840c	ret
```

### `Cluster::RemoveMember(int, ccSet const&)`

- **符号原名**：`__ZN7Cluster12RemoveMemberEiRK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
0000000000268410	stp	x20, x19, [sp, #-0x20]!
0000000000268414	stp	x29, x30, [sp, #0x10]
0000000000268418	add	x29, sp, #0x10
000000000026841c	mov	x19, x1
0000000000268420	mov	x20, x0
0000000000268424	add	x0, x0, #0x60
0000000000268428	mov	x1, x2
000000000026842c	mov	w2, #0x1
0000000000268430	bl	__ZN15FrequencyVector15RemoveBitStringERK5ccSetb
0000000000268434	mov	x0, x20
0000000000268438	mov	x1, x19
000000000026843c	mov	w2, #0x0
0000000000268440	bl	__ZN5ccSet6SetMemEib
0000000000268444	ldr	w8, [x20, #0x58]
0000000000268448	add	w8, w8, #0x1
000000000026844c	str	w8, [x20, #0x58]
0000000000268450	ldp	x29, x30, [sp, #0x10]
0000000000268454	ldp	x20, x19, [sp], #0x20
0000000000268458	ret
```

### `Cluster::operator=(Cluster const&)`

- **符号原名**：`__ZN7ClusteraSERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
000000000026c5ec	stp	x20, x19, [sp, #-0x20]!
000000000026c5f0	stp	x29, x30, [sp, #0x10]
000000000026c5f4	add	x29, sp, #0x10
000000000026c5f8	mov	x19, x1
000000000026c5fc	mov	x20, x0
000000000026c600	ldr	x0, [x0, #0xa8]
000000000026c604	cbz	x0, 0x26c610
000000000026c608	str	x0, [x20, #0xb0]
000000000026c60c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000026c610	add	x0, x20, #0x60
000000000026c614	bl	__ZN15FrequencyVectorD2Ev
000000000026c618	mov	x0, x20
000000000026c61c	bl	__ZN5ccSetD1Ev
000000000026c620	mov	x1, x19
000000000026c624	ldp	x29, x30, [sp, #0x10]
000000000026c628	ldp	x20, x19, [sp], #0x20
000000000026c62c	b	__ZN7ClusterC2ERKS_
```

### `Cluster::~Cluster()`

- **符号原名**：`__ZN7ClusterD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
000000000026934c	stp	x20, x19, [sp, #-0x20]!
0000000000269350	stp	x29, x30, [sp, #0x10]
0000000000269354	add	x29, sp, #0x10
0000000000269358	mov	x19, x0
000000000026935c	ldr	x0, [x0, #0xa8]
0000000000269360	cbz	x0, 0x26936c
0000000000269364	str	x0, [x19, #0xb0]
0000000000269368	bl	0x889280 ; symbol stub for: __ZdlPv
000000000026936c	add	x0, x19, #0x60
0000000000269370	bl	__ZN15FrequencyVectorD2Ev
0000000000269374	mov	x0, x19
0000000000269378	ldp	x29, x30, [sp, #0x10]
000000000026937c	ldp	x20, x19, [sp], #0x20
0000000000269380	b	__ZN5ccSetD1Ev
```


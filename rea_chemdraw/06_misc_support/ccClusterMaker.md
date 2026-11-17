# 类反汇编规范：`ccClusterMaker`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：22

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccClusterMaker::ccClusterMaker(ccClusterMaker::ClusterParameters)` | 31 | Medium |
| `ccClusterMaker::ccClusterMaker(ccClusterMaker::ClusterParameters)` | 1 | Trivial/Inline |
| `ccClusterMaker::~ccClusterMaker()` | 15 | Medium |
| `ccClusterMaker::~ccClusterMaker()` | 1 | Trivial/Inline |
| `ccClusterMaker::~ccClusterMaker()` | 5 | Medium |
| `ccClusterMaker::AddMolecule(int, ccSet const&)` | 2 | Trivial/Inline |
| `ccClusterMaker::IsSorted() const` | 5 | Medium |
| `ccClusterMaker::Sort()` | 2 | Trivial/Inline |
| `ccClusterMaker::NumClusters() const` | 8 | Medium |
| `ccClusterMaker::NumMembers() const` | 8 | Medium |
| `ccClusterMaker::GetNumMembersOfCluster(int) const` | 15 | Medium |
| `ccClusterMaker::MolIdsPresentInCluster(int) const` | 5 | Medium |
| `ccClusterMaker::GetClusterMolIds(std::__1::vector<ccSet, std::__1::allocator<ccSet>>&) const` | 2 | Trivial/Inline |
| `ccClusterMaker::FindClusterHousingMolId(int) const` | 20 | Medium |
| `ccClusterMaker::GetSortedMolId(int, int) const` | 12 | Medium |
| `ccClusterMaker::GetFirstSingletonCluster() const` | 3 | Trivial/Inline |
| `ccClusterMaker::GetSimMode() const` | 3 | Trivial/Inline |
| `ccClusterMaker::UsingWeighting() const` | 5 | Medium |
| `ccClusterMaker::SimilarityBetweenClusters(int, int, ccSimMode) const` | 2 | Trivial/Inline |
| `ccClusterMaker::GetInfoOnMolId(int, int&, int&, double&) const` | 2 | Trivial/Inline |
| `ccClusterMaker::DescribeOrigin(int) const` | 2 | Trivial/Inline |
| `ccClusterMaker::GetBitscreen(int) const` | 23 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccClusterMaker::ccClusterMaker(ccClusterMaker::ClusterParameters)`

- **符号原名**：`__ZN14ccClusterMakerC2ENS_17ClusterParametersE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：31 行

```asm
000000000026845c	sub	sp, sp, #0x50
0000000000268460	stp	x22, x21, [sp, #0x20]
0000000000268464	stp	x20, x19, [sp, #0x30]
0000000000268468	stp	x29, x30, [sp, #0x40]
000000000026846c	add	x29, sp, #0x40
0000000000268470	mov	x21, x1
0000000000268474	mov	x19, x0
0000000000268478	adrp	x8, 1883 ; 0x9c3000
000000000026847c	add	x8, x8, #0x1c8
0000000000268480	str	x8, [x0]
0000000000268484	mov	w0, #0xe8
0000000000268488	bl	0x889298 ; symbol stub for: __Znwm
000000000026848c	mov	x20, x0
0000000000268490	ldr	q0, [x21]
0000000000268494	str	q0, [sp]
0000000000268498	ldr	x8, [x21, #0x10]
000000000026849c	str	x8, [sp, #0x10]
00000000002684a0	mov	x1, sp
00000000002684a4	bl	__ZN16ClusterMaker_ImpC2EN14ccClusterMaker17ClusterParametersE
00000000002684a8	str	x20, [x19, #0x8]
00000000002684ac	mov	x0, x19
00000000002684b0	ldp	x29, x30, [sp, #0x40]
00000000002684b4	ldp	x20, x19, [sp, #0x30]
00000000002684b8	ldp	x22, x21, [sp, #0x20]
00000000002684bc	add	sp, sp, #0x50
00000000002684c0	ret
00000000002684c4	mov	x19, x0
00000000002684c8	mov	x0, x20
00000000002684cc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002684d0	mov	x0, x19
00000000002684d4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccClusterMaker::GetBitscreen(int) const`

- **符号原名**：`__ZNK14ccClusterMaker12GetBitscreenEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
0000000000268e54	ldr	x8, [x0, #0x8]
0000000000268e58	ldr	x10, [x8, #0xb8]!
0000000000268e5c	cbz	x10, 0x268ea4
0000000000268e60	mov	x9, x8
0000000000268e64	ldr	w11, [x10, #0x20]
0000000000268e68	add	x12, x10, #0x8
0000000000268e6c	cmp	w11, w1
0000000000268e70	csel	x11, x12, x10, lt
0000000000268e74	csel	x9, x9, x10, lt
0000000000268e78	ldr	x10, [x11]
0000000000268e7c	cbnz	x10, 0x268e64
0000000000268e80	adrp	x0, 1933 ; 0x9f5000
0000000000268e84	add	x0, x0, #0xca0
0000000000268e88	cmp	x9, x8
0000000000268e8c	b.eq	0x268ea0
0000000000268e90	ldr	w8, [x9, #0x20]
0000000000268e94	add	x9, x9, #0x28
0000000000268e98	cmp	w8, w1
0000000000268e9c	csel	x0, x0, x9, gt
0000000000268ea0	ret
0000000000268ea4	adrp	x0, 1933 ; 0x9f5000
0000000000268ea8	add	x0, x0, #0xca0
0000000000268eac	ret
```

### `ccClusterMaker::FindClusterHousingMolId(int) const`

- **符号原名**：`__ZNK14ccClusterMaker23FindClusterHousingMolIdEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
0000000000268954	ldr	x8, [x0, #0x8]
0000000000268958	ldr	x10, [x8, #0xd0]!
000000000026895c	cbz	x10, 0x268994
0000000000268960	mov	x9, x8
0000000000268964	ldr	w11, [x10, #0x1c]
0000000000268968	add	x12, x10, #0x8
000000000026896c	cmp	w11, w1
0000000000268970	csel	x11, x12, x10, lt
0000000000268974	csel	x9, x9, x10, lt
0000000000268978	ldr	x10, [x11]
000000000026897c	cbnz	x10, 0x268964
0000000000268980	cmp	x9, x8
0000000000268984	b.eq	0x268994
0000000000268988	ldr	w8, [x9, #0x1c]
000000000026898c	cmp	w8, w1
0000000000268990	b.le	0x26899c
0000000000268994	mov	w0, #-0x1
0000000000268998	ret
000000000026899c	ldr	w0, [x9, #0x20]
00000000002689a0	ret
```

### `ccClusterMaker::~ccClusterMaker()`

- **符号原名**：`__ZN14ccClusterMakerD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
00000000002684e0	stp	x20, x19, [sp, #-0x20]!
00000000002684e4	stp	x29, x30, [sp, #0x10]
00000000002684e8	add	x29, sp, #0x10
00000000002684ec	mov	x19, x0
00000000002684f0	adrp	x8, 1883 ; 0x9c3000
00000000002684f4	add	x8, x8, #0x1c8
00000000002684f8	str	x8, [x0]
00000000002684fc	ldr	x0, [x0, #0x8]
0000000000268500	cbz	x0, 0x26850c
0000000000268504	bl	__ZN16ClusterMaker_ImpD2Ev
0000000000268508	bl	0x889280 ; symbol stub for: __ZdlPv
000000000026850c	mov	x0, x19
0000000000268510	ldp	x29, x30, [sp, #0x10]
0000000000268514	ldp	x20, x19, [sp], #0x20
0000000000268518	ret
```

### `ccClusterMaker::GetNumMembersOfCluster(int) const`

- **符号原名**：`__ZNK14ccClusterMaker22GetNumMembersOfClusterEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
0000000000268834	stp	x20, x19, [sp, #-0x20]!
0000000000268838	stp	x29, x30, [sp, #0x10]
000000000026883c	add	x29, sp, #0x10
0000000000268840	ldr	x8, [x0, #0x8]
0000000000268844	ldr	x8, [x8, #0x10]
0000000000268848	mov	w9, #0xc0
000000000026884c	smaddl	x19, w1, w9, x8
0000000000268850	ldr	w0, [x19, #0x54]
0000000000268854	tbz	w0, #0x1f, 0x268864
0000000000268858	mov	x0, x19
000000000026885c	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000268860	str	w0, [x19, #0x54]
0000000000268864	ldp	x29, x30, [sp, #0x10]
0000000000268868	ldp	x20, x19, [sp], #0x20
000000000026886c	ret
```

### `ccClusterMaker::GetSortedMolId(int, int) const`

- **符号原名**：`__ZNK14ccClusterMaker14GetSortedMolIdEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
00000000002689f0	ldr	x8, [x0, #0x8]
00000000002689f4	ldr	x9, [x8, #0x10]
00000000002689f8	mov	w10, #0xc0
00000000002689fc	smaddl	x9, w1, w10, x9
0000000000268a00	ldr	x9, [x9, #0xa8]
0000000000268a04	sbfiz	x10, x2, #4, #32
0000000000268a08	ldrsw	x9, [x9, x10]
0000000000268a0c	ldr	x8, [x8, #0x28]
0000000000268a10	mov	w10, #0x78
0000000000268a14	smull	x9, w9, w10
0000000000268a18	ldr	w0, [x8, x9]
0000000000268a1c	ret
```

### `ccClusterMaker::NumClusters() const`

- **符号原名**：`__ZNK14ccClusterMaker11NumClustersEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
00000000002687f4	ldr	x8, [x0, #0x8]
00000000002687f8	ldp	x8, x9, [x8, #0x10]
00000000002687fc	sub	x8, x9, x8
0000000000268800	lsr	x8, x8, #6
0000000000268804	mov	w9, #0xaaab
0000000000268808	movk	w9, #0xaaaa, lsl #16
000000000026880c	mul	w0, w8, w9
0000000000268810	ret
```

### `ccClusterMaker::NumMembers() const`

- **符号原名**：`__ZNK14ccClusterMaker10NumMembersEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
0000000000268814	ldr	x8, [x0, #0x8]
0000000000268818	ldp	x8, x9, [x8, #0x28]
000000000026881c	sub	x8, x9, x8
0000000000268820	lsr	x8, x8, #3
0000000000268824	mov	w9, #0xeeef
0000000000268828	movk	w9, #0xeeee, lsl #16
000000000026882c	mul	w0, w8, w9
0000000000268830	ret
```

### `ccClusterMaker::~ccClusterMaker()`

- **符号原名**：`__ZN14ccClusterMakerD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000268520	stp	x29, x30, [sp, #-0x10]!
0000000000268524	mov	x29, sp
0000000000268528	bl	__ZN14ccClusterMakerD2Ev
000000000026852c	ldp	x29, x30, [sp], #0x10
0000000000268530	b	0x889280 ; symbol stub for: __ZdlPv
```

### `ccClusterMaker::IsSorted() const`

- **符号原名**：`__ZNK14ccClusterMaker8IsSortedEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000268684	ldr	x8, [x0, #0x8]
0000000000268688	ldr	x8, [x8, #0xd8]
000000000026868c	cmp	x8, #0x0
0000000000268690	cset	w0, ne
0000000000268694	ret
```

### `ccClusterMaker::MolIdsPresentInCluster(int) const`

- **符号原名**：`__ZNK14ccClusterMaker22MolIdsPresentInClusterEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000268870	ldr	x0, [x0, #0x8]
0000000000268874	ldr	x9, [x0, #0x10]
0000000000268878	mov	w10, #0xc0
000000000026887c	smaddl	x1, w1, w10, x9
0000000000268880	b	__ZNK16ClusterMaker_Imp15MembersToMolIdsERK5ccSet
```

### `ccClusterMaker::UsingWeighting() const`

- **符号原名**：`__ZNK14ccClusterMaker14UsingWeightingEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000268a64	ldr	x8, [x0, #0x8]
0000000000268a68	ldr	x8, [x8, #0xa0]
0000000000268a6c	cmp	x8, #0x0
0000000000268a70	cset	w0, ne
0000000000268a74	ret
```


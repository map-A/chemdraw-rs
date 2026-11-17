# 类反汇编规范：`CdSpecificObject`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：13

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CdSpecificObject::RefreshCachedPages() const` | 37 | Complex |
| `CdSpecificObject::RefreshCachedAtoms() const` | 32 | Medium |
| `CdSpecificObject::RefreshCachedBonds() const` | 32 | Medium |
| `CdSpecificObject::RefreshCachedObjects() const` | 22 | Medium |
| `CdSpecificObject::RefreshCachedObjectCount() const` | 3 | Trivial/Inline |
| `CdSpecificObject::CdSpecificObject(CDObject const*)` | 14 | Medium |
| `CdSpecificObject::CdSpecificObject(CDObject const*)` | 14 | Medium |
| `CdSpecificObject::GetActualObjectsLogicalBounds() const` | 4 | Trivial/Inline |
| `CdSpecificObject::GetActualObjectsInkBounds() const` | 4 | Trivial/Inline |
| `CdSpecificObject::~CdSpecificObject()` | 1 | Trivial/Inline |
| `CdSpecificObject::~CdSpecificObject()` | 5 | Medium |
| `CdSpecificObject::Contains(CDObject const*) const` | 7 | Medium |
| `CdSpecificObject::Count() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CdSpecificObject::RefreshCachedPages() const`

- **符号原名**：`__ZNK16CdSpecificObject18RefreshCachedPagesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
000000000007b4a4	stp	x20, x19, [sp, #-0x20]!
000000000007b4a8	stp	x29, x30, [sp, #0x10]
000000000007b4ac	add	x29, sp, #0x10
000000000007b4b0	ldr	x8, [x0, #0x18]
000000000007b4b4	cbz	x8, 0x7b4c4
000000000007b4b8	ldp	x29, x30, [sp, #0x10]
000000000007b4bc	ldp	x20, x19, [sp], #0x20
000000000007b4c0	ret
000000000007b4c4	mov	x20, x0
000000000007b4c8	mov	w0, #0x18
000000000007b4cc	bl	0x5759bc ; symbol stub for: __Znwm
000000000007b4d0	mov	x19, x0
000000000007b4d4	stp	xzr, xzr, [x0]
000000000007b4d8	str	xzr, [x0, #0x10]!
000000000007b4dc	str	x19, [x20, #0x18]
000000000007b4e0	ldr	x8, [x20, #0x238]
000000000007b4e4	ldr	x20, [x8, #0x70]
000000000007b4e8	mov	w1, #0x1
000000000007b4ec	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP4PageEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000007b4f0	add	x9, x0, x1, lsl #3
000000000007b4f4	mov	x10, x0
000000000007b4f8	str	x20, [x10], #0x8
000000000007b4fc	ldp	x11, x8, [x19]
000000000007b500	cmp	x8, x11
000000000007b504	b.eq	0x7b51c
000000000007b508	ldr	x12, [x8, #-0x8]!
000000000007b50c	str	x12, [x0, #-0x8]!
000000000007b510	cmp	x8, x11
000000000007b514	b.ne	0x7b508
000000000007b518	ldr	x8, [x19]
000000000007b51c	stp	x0, x10, [x19]
000000000007b520	str	x9, [x19, #0x10]
000000000007b524	cbz	x8, 0x7b4b8
000000000007b528	mov	x0, x8
000000000007b52c	ldp	x29, x30, [sp, #0x10]
000000000007b530	ldp	x20, x19, [sp], #0x20
000000000007b534	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `CdSpecificObject::RefreshCachedAtoms() const`

- **符号原名**：`__ZNK16CdSpecificObject18RefreshCachedAtomsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
000000000007b6c4	sub	sp, sp, #0x30
000000000007b6c8	stp	x20, x19, [sp, #0x10]
000000000007b6cc	stp	x29, x30, [sp, #0x20]
000000000007b6d0	add	x29, sp, #0x20
000000000007b6d4	mov	x19, x0
000000000007b6d8	ldr	x8, [x19, #0x20]!
000000000007b6dc	cbz	x8, 0x7b6f0
000000000007b6e0	ldp	x29, x30, [sp, #0x20]
000000000007b6e4	ldp	x20, x19, [sp, #0x10]
000000000007b6e8	add	sp, sp, #0x30
000000000007b6ec	ret
000000000007b6f0	mov	x20, x0
000000000007b6f4	mov	x0, x19
000000000007b6f8	bl	__Z14AllocateIfNullI11CDObjectSetI6CDAtomEEvRNSt3__110unique_ptrIT_NS3_14default_deleteIS5_EEEE
000000000007b6fc	ldr	x0, [x20, #0x238]
000000000007b700	cbz	x0, 0x7b6e0
000000000007b704	ldrb	w8, [x0, #0x38]
000000000007b708	cbnz	w8, 0x7b6e0
000000000007b70c	adrp	x1, 1560 ; 0x693000
000000000007b710	add	x1, x1, #0x818
000000000007b714	adrp	x2, 1562 ; 0x695000
000000000007b718	add	x2, x2, #0xa68
000000000007b71c	mov	x3, #0x0
000000000007b720	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000007b724	cbz	x0, 0x7b6e0
000000000007b728	ldr	x8, [x19]
000000000007b72c	str	x0, [sp, #0x8]
000000000007b730	add	x1, sp, #0x8
000000000007b734	add	x2, sp, #0x8
000000000007b738	mov	x0, x8
000000000007b73c	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000007b740	b	0x7b6e0
```

### `CdSpecificObject::RefreshCachedBonds() const`

- **符号原名**：`__ZNK16CdSpecificObject18RefreshCachedBondsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
000000000007bd5c	sub	sp, sp, #0x30
000000000007bd60	stp	x20, x19, [sp, #0x10]
000000000007bd64	stp	x29, x30, [sp, #0x20]
000000000007bd68	add	x29, sp, #0x20
000000000007bd6c	mov	x19, x0
000000000007bd70	ldr	x8, [x19, #0x28]!
000000000007bd74	cbz	x8, 0x7bd88
000000000007bd78	ldp	x29, x30, [sp, #0x20]
000000000007bd7c	ldp	x20, x19, [sp, #0x10]
000000000007bd80	add	sp, sp, #0x30
000000000007bd84	ret
000000000007bd88	mov	x20, x0
000000000007bd8c	mov	x0, x19
000000000007bd90	bl	__Z14AllocateIfNullI11CDObjectSetI6CDBondEEvRNSt3__110unique_ptrIT_NS3_14default_deleteIS5_EEEE
000000000007bd94	ldr	x0, [x20, #0x238]
000000000007bd98	cbz	x0, 0x7bd78
000000000007bd9c	ldrb	w8, [x0, #0x38]
000000000007bda0	cbnz	w8, 0x7bd78
000000000007bda4	adrp	x1, 1560 ; 0x693000
000000000007bda8	add	x1, x1, #0x818
000000000007bdac	adrp	x2, 1565 ; 0x698000
000000000007bdb0	add	x2, x2, #0x948
000000000007bdb4	mov	x3, #0x0
000000000007bdb8	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000007bdbc	cbz	x0, 0x7bd78
000000000007bdc0	ldr	x8, [x19]
000000000007bdc4	str	x0, [sp, #0x8]
000000000007bdc8	add	x1, sp, #0x8
000000000007bdcc	add	x2, sp, #0x8
000000000007bdd0	mov	x0, x8
000000000007bdd4	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000007bdd8	b	0x7bd78
```

### `CdSpecificObject::RefreshCachedObjects() const`

- **符号原名**：`__ZNK16CdSpecificObject20RefreshCachedObjectsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
000000000007cdb8	sub	sp, sp, #0x30
000000000007cdbc	stp	x20, x19, [sp, #0x10]
000000000007cdc0	stp	x29, x30, [sp, #0x20]
000000000007cdc4	add	x29, sp, #0x20
000000000007cdc8	mov	x19, x0
000000000007cdcc	ldr	x8, [x0, #0x58]!
000000000007cdd0	cbnz	x8, 0x7ce00
000000000007cdd4	bl	__Z14AllocateIfNullI11CDObjectSetI8CDObjectEEvRNSt3__110unique_ptrIT_NS3_14default_deleteIS5_EEEE
000000000007cdd8	ldr	x8, [x19]
000000000007cddc	ldr	x8, [x8, #0xe0]
000000000007cde0	mov	x0, x19
000000000007cde4	blr	x8
000000000007cde8	ldr	x0, [x19, #0x58]
000000000007cdec	ldr	x8, [x19, #0x238]
000000000007cdf0	str	x8, [sp, #0x8]
000000000007cdf4	add	x1, sp, #0x8
000000000007cdf8	add	x2, sp, #0x8
000000000007cdfc	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000007ce00	ldp	x29, x30, [sp, #0x20]
000000000007ce04	ldp	x20, x19, [sp, #0x10]
000000000007ce08	add	sp, sp, #0x30
000000000007ce0c	ret
```

### `CdSpecificObject::CdSpecificObject(CDObject const*)`

- **符号原名**：`__ZN16CdSpecificObjectC2EPK8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
0000000000084364	stp	x20, x19, [sp, #-0x20]!
0000000000084368	stp	x29, x30, [sp, #0x10]
000000000008436c	add	x29, sp, #0x10
0000000000084370	mov	x19, x1
0000000000084374	ldr	x1, [x1, #0x70]
0000000000084378	mov	w2, #0x1
000000000008437c	bl	__ZN11CdSelectionC2EPK4Pageb
0000000000084380	adrp	x8, 1531 ; 0x67f000
0000000000084384	add	x8, x8, #0x10
0000000000084388	str	x8, [x0]
000000000008438c	str	x19, [x0, #0x238]
0000000000084390	ldp	x29, x30, [sp, #0x10]
0000000000084394	ldp	x20, x19, [sp], #0x20
0000000000084398	ret
```

### `CdSpecificObject::CdSpecificObject(CDObject const*)`

- **符号原名**：`__ZN16CdSpecificObjectC1EPK8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
000000000008439c	stp	x20, x19, [sp, #-0x20]!
00000000000843a0	stp	x29, x30, [sp, #0x10]
00000000000843a4	add	x29, sp, #0x10
00000000000843a8	mov	x19, x1
00000000000843ac	ldr	x1, [x1, #0x70]
00000000000843b0	mov	w2, #0x1
00000000000843b4	bl	__ZN11CdSelectionC2EPK4Pageb
00000000000843b8	adrp	x8, 1531 ; 0x67f000
00000000000843bc	add	x8, x8, #0x10
00000000000843c0	str	x8, [x0]
00000000000843c4	str	x19, [x0, #0x238]
00000000000843c8	ldp	x29, x30, [sp, #0x10]
00000000000843cc	ldp	x20, x19, [sp], #0x20
00000000000843d0	ret
```

### `CdSpecificObject::Contains(CDObject const*) const`

- **符号原名**：`__ZNK16CdSpecificObject8ContainsEPK8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
00000000000857cc	cbz	x1, 0x857e0
00000000000857d0	ldr	x8, [x0, #0x238]
00000000000857d4	cmp	x8, x1
00000000000857d8	cset	w0, eq
00000000000857dc	ret
00000000000857e0	mov	w0, #0x0
00000000000857e4	ret
```

### `CdSpecificObject::~CdSpecificObject()`

- **符号原名**：`__ZN16CdSpecificObjectD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000000857b8	stp	x29, x30, [sp, #-0x10]!
00000000000857bc	mov	x29, sp
00000000000857c0	bl	__ZN11CdSelectionD2Ev
00000000000857c4	ldp	x29, x30, [sp], #0x10
00000000000857c8	b	0x5759a4 ; symbol stub for: __ZdlPv
```

